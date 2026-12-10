/**
 * @fileoverview Development test runner for all VanJS templates.
 * @description This script automates testing of all template variants by:
 *   1. Installing dependencies (pnpm)
 *   2. Starting the dev server for each template
 *   3. Verifying the server responds on port 5173
 *   4. Killing the server and reporting results
 *
 * @usage
 *   # Run all templates
 *   node dev-test.js
 *
 *   # Run specific template(s) using filter regex
 *   node dev-test.js --filter=base
 *   node dev-test.js --filter=vike-jsx
 *   node dev-test.js --filter="base|vike"
 *
 * @requires Node.js 20+
 */

import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import net from "node:net";
import path from "node:path";

const cwd = process.cwd();
// How long to keep the dev server alive after it first responds,
// to catch servers that crash immediately after binding the port.
const WAIT_MS = 1000;
const PORT = 5173;

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

const results = [];

async function run(cmd, args, options = {}, timeoutMs = 60_000) {
  const { cwd: cwdPath, env: envVars, ...rest } = options;
  return new Promise((resolve, reject) => {
    const proc = spawn(cmd, args, {
      cwd: cwdPath,
      stdio: "pipe",
      env: { ...process.env, ...envVars },
      ...rest,
    });
    let stdout = "";
    let stderr = "";
    proc.stdout.on("data", (d) => (stdout += d.toString()));
    proc.stderr.on("data", (d) => (stderr += d.toString()));

    const timer = setTimeout(() => {
      proc.kill("SIGTERM");
      reject(
        new Error(
          `Command timed out after ${timeoutMs}ms: ${cmd} ${args.join(" ")}`,
        ),
      );
    }, timeoutMs);

    proc.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(stdout);
      else {
        reject(
          new Error(
            `Command failed with code ${code}: ${cmd} ${
              args.join(" ")
            }\n${stderr}`,
          ),
        );
      }
    });
    proc.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

async function waitForPort(port, timeoutMs = 15_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://localhost:${port}`);
      if (
        res.ok ||
        res.status === 301 ||
        res.status === 302 ||
        res.status === 404
      ) {
        return true;
      }
    } catch {
      // port not ready
    }
    await delay(200);
  }
  throw new Error(`Port ${port} did not respond within ${timeoutMs}ms`);
}

async function killProcessTree(proc, exited) {
  if (!proc.pid || proc.exitCode !== null) return;
  const killGroup = (signal) => {
    try {
      process.kill(-proc.pid, signal);
    } catch {
      try {
        proc.kill(signal);
      } catch {
        // already dead
      }
    }
  };
  killGroup("SIGTERM");
  if (exited) {
    // Return as soon as the process actually exits; only wait out the
    // grace period when SIGTERM is ignored, then escalate to SIGKILL.
    const done = await Promise.race([
      exited.then(() => true),
      delay(1500).then(() => false),
    ]);
    if (done) return;
  } else {
    await delay(1500);
    if (proc.exitCode !== null) return;
  }
  killGroup("SIGKILL");
  if (exited) {
    await Promise.race([exited, delay(1000)]);
  } else {
    await delay(500);
  }
}

function isPortListening(port) {
  return new Promise((resolve) => {
    const socket = net.connect({ port, host: "localhost" });
    socket.setTimeout(500);
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("timeout", () => {
      socket.destroy();
      resolve(false);
    });
    socket.once("error", () => resolve(false));
  });
}

// Spawn the template's dev script directly (node_modules/.bin/<bin> or
// `node <entry>`) instead of via `pnpm run dev`: the pnpm/vite-plus shim
// reparents the server into its own process group, which defeats
// group-kill cleanup and leaks servers between templates. Direct spawn
// makes the spawned PID the server itself (bin shims exec), so killing
// its process group is reliable, and skips the `pnpm run` deps check.
// Dependencies are already installed by the explicit install step above.
async function spawnDevServer(templatePath) {
  const pkg = JSON.parse(
    await fs.readFile(path.join(templatePath, "package.json"), "utf-8"),
  );
  const devScript = pkg.scripts?.dev ?? "";
  const [bin, ...args] = devScript.trim().split(/\s+/).filter(Boolean);
  if (!bin) throw new Error("Template has no dev script");
  const options = {
    cwd: templatePath,
    stdio: "pipe",
    detached: true,
    env: { ...process.env, CI: "true" },
  };
  if (bin === "node") {
    let entry = args[0];
    if (entry && !/\.[a-z]+$/i.test(entry)) {
      for (const ext of [".js", ".mjs"]) {
        const candidate = path.join(templatePath, entry + ext);
        if (await fs.stat(candidate).then(() => true).catch(() => false)) {
          entry += ext;
          break;
        }
      }
    }
    return spawn(process.execPath, [entry, ...args.slice(1)], options);
  }
  return spawn(path.join(templatePath, "node_modules", ".bin", bin), args, options);
}

const args = process.argv.slice(2);
const filterArg = args.find((a) => a.startsWith("--filter="));
const filterRe = filterArg ? new RegExp(filterArg.split("=")[1]) : null;

const directories = await fs.readdir(cwd);
let templates = directories.filter((d) => d.startsWith("template-"));
if (filterRe) templates = templates.filter((d) => filterRe.test(d));

for (const template of templates) {
  const templatePath = path.join(cwd, template);
  const start = Date.now();

  let devProc;
  let exited;
  try {
    // pnpm 12 needs build approval for esbuild (used by vike templates);
    // a per-template workspace file (gitignored) provides it.
    const localWorkspaceFile = path.join(templatePath, "pnpm-workspace.yaml");
    await fs.writeFile(localWorkspaceFile, "allowBuilds:\n  esbuild: true\n");

    console.log(`[${template}] Installing dependencies...`);
    await run(
      "pnpm",
      ["install", "--no-frozen-lockfile", "--trust-lockfile"],
      {
        cwd: templatePath,
        env: { ...process.env, CI: "true" },
      },
      120_000,
    );

    if (await isPortListening(PORT)) {
      throw new Error(
        `Port ${PORT} is already in use before starting ${template} ` +
          `(leftover dev server?)`,
      );
    }

    console.log(`[${template}] Starting dev server...`);
    devProc = await spawnDevServer(templatePath);

    let stderr = "";
    devProc.stderr?.on("data", (d) => (stderr += d.toString()));

    exited = new Promise((resolve) => {
      devProc.on("close", resolve);
    });

    await Promise.race([
      waitForPort(PORT, 15_000),
      exited.then((code) => {
        throw new Error(
          `Dev server exited early with code ${code}\n${stderr}`,
        );
      }),
    ]);

    await delay(WAIT_MS);

    // check if still alive
    if (devProc.exitCode !== null) {
      throw new Error(
        `Dev server exited early with code ${devProc.exitCode}\n${stderr}`,
      );
    }

    await killProcessTree(devProc, exited);

    const duration = `${Date.now() - start}ms`;
    console.log(`[${template}] Passed (${duration})`);
    results.push({
      template,
      type: "node",
      status: "pass",
      duration,
      error: "",
    });
  } catch (err) {
    if (devProc) await killProcessTree(devProc, exited).catch(() => {});
    const duration = `${Date.now() - start}ms`;
    console.error(`[${template}] Failed (${duration}): ${err.message}`);
    results.push({
      template,
      type: "node",
      status: "fail",
      duration,
      error: err.message.split("\n")[0],
    });
  }
}

console.log("\n");
console.table(results);

const failed = results.filter((r) => r.status === "fail");
process.exit(failed.length > 0 ? 1 : 0);
