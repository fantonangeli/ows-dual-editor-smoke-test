# ows-dual-editor-smoke-test

Smoke test for installing [`@openworkflowspec/dual-editor`](https://www.npmjs.com/package/@openworkflowspec/dual-editor) in a minimal Vite + React app.

## Run locally

```bash
npm install
npm run start
```

Open http://localhost:5173: the text editor (YAML) and the diagram are shown side by side and kept in sync.

## Other commands

```bash
npm run build       # production build in dist/
npm run typecheck   # TypeScript check
```

## CI

The `Build` GitHub Actions workflow runs `npm ci`, upgrades to the latest published `@openworkflowspec/dual-editor` (`npm install @openworkflowspec/dual-editor@latest`), prints the installed version, then runs `npm run typecheck` and `npm run build`. Trigger it manually from the Actions tab (`workflow_dispatch`).

## Structure

- `src/index.html`, `src/main.tsx`: app that mounts `DualEditor` and configures the Monaco workers
- `vite.config.ts`: Vite config (root `src/`, React plugin)
- `tsconfig.json`: TypeScript config

## Notes

`npm audit` reports transitive vulnerabilities (`monaco-editor` → `dompurify`) with no fix available.
