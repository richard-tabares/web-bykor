# web-bykor

**Single-package** Vite + React 19 SPA (client-only, no SSR/SSG). ESM throughout (`"type": "module"`).

## Commands

| Action | Command |
|---|---|
| Dev server (HMR) | `npm run dev` |
| Build → `dist/` | `npm run build` |
| Preview build | `npm run preview` |
| Lint | `npm run lint` (ESLint flat config, **no Prettier/TypeScript**) |

No test framework is configured.

## Quirks

- **React Compiler** is enabled via `@rolldown/plugin-babel` + `babel-plugin-react-compiler`. Slows down dev/build — consider disabling via `?reactCompiler=false` query param if iterating on perf-sensitive code.
- **Plain CSS only** — no Tailwind, CSS Modules, or CSS-in-JS.
- **No TypeScript** — pure `.jsx`/`.js`.
- **Supabase** CLI was initialized (`supabase/` dir exists) but has no migrations or config yet.
