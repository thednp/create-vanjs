import { resolve } from "node:path";
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: ["dist/**", "template-*/dist/**", "coverage/**", "experiments/**", "docs/**"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    ignorePatterns: [
      "dist/**",
      "template-*/dist/**",
      "coverage/**",
      "experiments/**",
      "docs/**",
      "test/**",
    ],
    options: { typeAware: true, typeCheck: true },
  },
  base: "./",
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
    },
  },
});
