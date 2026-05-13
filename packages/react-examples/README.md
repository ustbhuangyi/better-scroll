# react-examples

BetterScroll example in different React scenarios.

## Usage

```bash
yarn install
yarn react:dev
```

Build the React examples with:

```bash
yarn react:build
```

The webpack config resolves local `@better-scroll/*` packages to the monorepo
source files, so the React examples can run from a fresh checkout without first
building every BetterScroll package into `dist/`.
