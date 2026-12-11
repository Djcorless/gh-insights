# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```
## Performance

- **Code splitting:** the dashboard route and Recharts are lazy-loaded with
  `React.lazy`. Initial JavaScript dropped from 243.66 kB to 91.96 kB gzipped
  (~62% smaller), so the search page loads without downloading chart code.
- Charts load in a separate 134 kB (gzipped) chunk, with a skeleton
  placeholder sized to match so the layout doesn't shift.
- TanStack Query caches responses for 5 minutes, which avoids repeat requests
  and respects GitHub's 60-requests-per-hour unauthenticated limit.
- Pagination caps rendered table rows at 10. For very large datasets I'd move
  to server-side pagination or virtualization (TanStack Virtual).

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
