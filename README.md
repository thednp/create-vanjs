## create-vanjs

Scaffolding your first VanJS project in seconds!

> **Compatibility Note:** Vite requires [Node.js](https://nodejs.org/en/)
> version 20 or 22+. However, some templates require a higher Node.js
> version to work, please upgrade if your package manager warns about it.

### Usage

```bash
# NPM:
npm create vanjs@latest
```

```bash
# PNPM:
pnpm create vanjs@latest
```

```bash
# Bun:
bun create vanjs@latest
```

```bash
# Vite+:
vp create-vanjs@latest
```

Then follow the prompts!

**Note**: if you execute the _create_ command with other package manager than
_npm_, your project's `package.json` scripts will be updated to use that package
manager. (EG: `bun create vanjs` will rename scripts to `bun run build`).

#### Current Directory

You can use `.` for the project name to scaffold in the current directory.

```bash
# npm
npm create vanjs@latest .
```

#### Specify Template

You can also directly specify the project name and the template you want to use
via additional command line options. For example, to scaffold a basic Vite +
VanJS project, run:

```bash
# npm
npm create vanjs@latest my-vanjs-app -- --template base
```

### Templates

Currently supported template presets include:

| Template             | Try online                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------ |
| `base`          | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-base)          |
| `base-ts`       | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-base-ts)       |
| `routing`       | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-routing)       |
| `routing-ts`    | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-routing-ts)    |
| `fs-routing`    | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-fs-routing)    |
| `fs-routing-ts` | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-fs-routing-ts) |
| `jsx`           | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-jsx)           |
| `jsx-ts`        | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-jsx-ts)        |
| `ssr`           | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-ssr)           |
| `ssr-ts`        | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-ssr-ts)        |
| `ssr-jsx`       | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-ssr-jsx)       |
| `ssr-jsx-ts`    | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-ssr-jsx-ts)    |
| `vike`               | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-vike)               |
| `vike-ts`            | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-vike-ts)            |
| `vike-jsx`           | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-vike-jsx)           |
| `vike-jsx-ts`        | [StackBlitz](https://stackblitz.com/fork/github/thednp/create-vanjs/tree/master/template-vike-jsx-ts)        |

### Community Templates

**create-vanjs** is a tool to quickly start a project from a basic template for
VanJS. Check out Awesome Vite for
[community maintained templates](https://github.com/vitejs/awesome-vite#templates)
that include other tools or target different frameworks. You can use a tool like
[degit](https://github.com/Rich-Harris/degit) to scaffold your project with one
of the templates.

### About

This project is crafted by developers, for developers! Now you can really
develop applications of any kind or size with VanJS.

### Attribution

This project is originally a fork of
[create-vite](https://github.com/vitejs/vite/tree/main/packages/create-vite).
Credit goes to all of its contributors.
