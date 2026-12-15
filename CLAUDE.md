# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Tezcatlipoca is a Vue 3 single-page frontend for small-business management (storage/inventory, finance, sales). It has no backend of its own: it talks to several separate REST microservices of the same "huasteka" project, whose base URLs are set in `src/config.js`: Heroku by default, overridden at build time by `VITE_<SERVICE>_URL` (`.env.development` points `npm run dev` at localhost).

Stack: Vue 3 (`<script setup>` SFCs, plain JavaScript — no TypeScript), Vite 8, Pinia 4, Vue Router 5 (hash history), Vitest 5, ESLint 10, Element Plus for all UI and form validation, Axios.

## Commands

Requires Node 24 or newer (`engines` in package.json; the Docker image uses `node:24-slim`).

```sh
npm install
npm run dev          # Vite dev server with hot reload
npm run build        # production build to dist/
npm run preview      # serve the built dist/ on port 5050
npm run lint         # ESLint with --fix (modifies files)
npm run test:unit    # Vitest, watch mode (jsdom is set in vite.config.js)
npx vitest run path/to/file.spec.js   # single test file, no watch
```

Tests live in `__tests__/` folders next to the code (`*.spec.js`). Store tests use `setActivePinia(createPinia())`; component tests mount with `global: { plugins: [pinia, ElementPlus] }`. `vite.config.js` sets `test.server.deps.inline: ['element-plus']` — without it, imports from Element Plus's dependencies fail to resolve under Vitest.

`@vueuse/core` and `@element-plus/icons-vue` match the versions `element-plus` itself depends on (check `npm view element-plus@<version> dependencies`); keep them in step when upgrading Element Plus, so only one copy of each is installed. `jsdom` is held at `~29` because 30+ needs Node ≥24.15.

Deployment: `deploy.sh` / `deploy.bat` build and force-push `dist/` to the `gh-pages` branch. The `Dockerfile` builds the app and serves `dist/` with `http-server` on port 8080.

## Claude Code setup

- `.claude/settings.json` denies running `deploy.sh`/`deploy.bat` and `git push --force` — deploys are done by the user, never by Claude.
- A PostToolUse hook (`.claude/hooks/lint-file.cjs`) runs `eslint --fix` (flat config, `eslint.config.mjs`) on every edited `.js`/`.vue` file and reports remaining errors back; fix them rather than ignoring them.
- `/new-resource <domain> <ResourceName>` (`.claude/skills/new-resource/`) scaffolds a CRUD resource following the pattern below.

## Architecture

### Backend services
Each backend has its own folder under `src/services/` and an entry in `src/config.js`:

| Service | Domain | Client code |
|---|---|---|
| zacatzontli | auth (sign-up/sign-in, user profile) | `src/services/authentication.js` |
| tepoztecatl | storage: storages, items, measure units, stock operations | `src/services/tepoztecatl/` |
| yacatecuhtli | finance: accounts, budget groups/categories, payment types, entries | `src/services/yacatecuhtli/` |
| huitzilopochtli | sales: clients, suppliers, products, merchandise, delivery addresses, purchases, sales | `src/services/huitzilopochtli/` |

Each service folder has an `index.js` that creates one Axios connector, exposes `createXxxService(token)` factories (each resource file is a `createService(connector, headers)` function returning API methods), a `setLogoutInterceptor(cb)` hooking `src/services/interceptor.js` (401 → logout and redirect to `/`; 403 → notification. Menus and the history view hide what `useAuthStore().can(permission)` refuses; `/dashboard/users` lets an admin assign roles), and a `responseToMapReducer` that normalizes list responses into an `{ [id]: record }` map. **Response shapes differ per backend**: huitzilopochtli is JSON:API (`data`/`attributes`/`relationships`/`included`, with `extractRelationships` and `formatIncludedData` helpers), tepoztecatl uses `{ id, attributes }`, and yacatecuhtli returns flat objects.

### Stores (Pinia)
- `stores/authentication.js` keeps the bearer token and profile in localStorage (via `useLocalStorage`); `isAuthenticated` is just `token !== null`.
- Domain stores (`stores/storage.js`, `stores/finance.js`, `stores/sales/*.js`) build their service instances once, at import. The token they pass is overridden on every request by `setTokenInterceptor` (`services/interceptor.js`), so a new connector must register it.
- List requests go through `services/pages.js`, which loads every page unless a `pagination` argument is given.
- Stores keep entities as id-keyed maps (`xxxList`) with getters returning `Object.values(...)`, and update state with `this.$patch(fn)`.

### Routing
`src/router/index.js` defines `/` (redirects to the dashboard or the login page depending on auth), `/welcome` (login/register) and `/dashboard` (protected, `MainView.vue` layout). All feature routes are children of `/dashboard`, defined in one file per resource (`src/router/<resource>Routes.js`) and spread into the dashboard children. Conventions: paths like `storage-management/...`, `finance-management/...`, `sales-management/...`; names like `dashboard.sales-management.clients.edit`; views lazy-imported; `:id` params converted to integer props. The `beforeEach` guard sends unauthenticated users away from `meta.protected` routes.

### Feature pattern (views / components / validators)
Each CRUD resource follows the same layout:
- `src/views/<Domain><Resource>/` — `XxxListView.vue`, `XxxCreateView.vue`, `XxxUpdateView.vue` (operation flows instead have Deposit/Withdraw/Transfer/History views). Views own loading state, call store actions, show results through `services/notify.js` (Element Plus notifications) and navigate with `router.push`.
- `src/components/<Domain><Resource>Form.vue` — a shared form used by both create and update views; receives the existing record as a prop and emits `submit`.
- `src/validators/createXxxValidator.js` — Element Plus `el-form` rule objects.

Adding a resource usually means touching all of: a service file + factory in the service `index.js`, the store, a routes file registered in `router/index.js`, the three views, the form component, a validator, and the matching `NavigationHeader<Domain>.vue` menu.

`@` is aliased to `src/` (vite.config.js). ESLint uses `js.configs.recommended` + `eslint-plugin-vue`'s `flat/essential`.

### Element Plus gotchas
- An `el-form` ref exposes only methods (`validate`, `resetFields`, ...), not `model`: emit the local reactive model.
- `el-select` only gets a size class (`el-select--default`) when a size is set, so style `.el-select`.
- The horizontal `el-menu` counts item margins when deciding what to move into the "..." menu; don't use `margin-left: auto` on items (see `NavigationHeader.vue`).
