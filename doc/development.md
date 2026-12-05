# Development Guide

## Table of Contents

- [Development Server](#development-server)
- [Linting and Formatting](#linting-and-formatting)
- [Build and Preview](#build-and-preview)
- [Notes on Node 20 and ESLint](#notes-on-node-20-and-eslint)

## Development Server

Start the local Vite server on `http://localhost:3000` with the `/api` proxy enabled:

```bash
npm run dev
```

## Linting and Formatting

Check for syntax and code style issues across the project:

```bash
npm run lint
```

Automatically fix formattable issues and re-run the linter:

```bash
npx eslint --fix . && npm run lint
```

## Build and Preview

Create the production build inside the `dist/` folder:

```bash
npm run build
```

Start a local server to preview the production build:

```bash
npm run preview
```

## Notes on Node 20 and ESLint

When running on Node 20, `eslint.config.js` includes a polyfill for `Object.groupBy` required by recent versions of `eslint-config-vuetify`. Keep this polyfill as long as the project runs on Node 20.
