# Contributing

## Setup

Run `pnpm test` to install the dependencies for every template and verify
that each dev server starts on port 5173. You can also run a single template
on its own, for example:

```bash
node dev-test.js --filter=base
# or, inside directory of your choose:
pnpm install && pnpm dev
```

## Update dependencies

Run `pnpm up-deps` to update the root package and every template to the
latest published versions.
