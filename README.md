# ows-dual-editor-smoke-test

Smoke test for installing [`@openworkflowspec/dual-editor`](https://www.npmjs.com/package/@openworkflowspec/dual-editor) in a minimal Vite + React app.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173: the text editor (JSON) and the diagram are shown side by side and kept in sync.

## Other commands

```bash
npm run build   # production build in dist/
```

## Structure

- `index.html`, `main.jsx`: app that mounts `DualEditor` and configures the Monaco workers
- `vite.config.js`: React plugin only

## Notes

`npm audit` reports transitive vulnerabilities (`monaco-editor` → `dompurify`) with no fix available.
