---
name: new-resource
description: Scaffold a new CRUD resource (service, store, routes, list/create/update views, form, validator, nav menu entry) in the storage, finance or sales domain, following the existing conventions of this Vue app.
argument-hint: <storage|finance|sales> <ResourceName>
---

# Scaffold a CRUD resource

Arguments: `$ARGUMENTS` — a domain (`storage`, `finance` or `sales`) and the resource name. If either is missing, or the backend endpoint/fields are unknown, ask before writing code.

## 1. Pick the template to copy

Read the template resource end-to-end before writing anything, and mirror it.

| Domain | Backend (`src/services/…`) | Response shape | Template resource | Store |
|---|---|---|---|---|
| sales | `huitzilopochtli/` | JSON:API (`data`/`attributes`/`relationships`/`included`) | `supplier` (has nested contacts) or `product` (simple) | one store per resource: `src/stores/sales/<resource>.js` |
| storage | `tepoztecatl/` | `{ id, attributes }` | `measureUnit` | shared `src/stores/storage.js` |
| finance | `yacatecuhtli/` | flat objects | `paymentType` | shared `src/stores/finance.js` |

## 2. Files to create or edit

1. **Service** — `src/services/<backend>/<resource>.js` exporting `createService(connector, headers)` with the CRUD calls; add a `create<Resource>Service(token)` factory to that backend's `index.js`.
2. **Store** — keep entities in an id-keyed `<resource>List` map normalized with the backend's `responseToMapReducer`, declare it as `defineStore('<id>', { ... })`, expose `Object.values(...)` getters, mutate with `this.$patch(fn)`. Sales stores set up `useAuthStore()`, `setLogoutInterceptor` and the service at module top level (the token is captured on first import) — copy that block.
3. **Routes** — `src/router/<resource>Routes.js` with list, `new` and `:<resource>Id/edit` routes; paths `<domain>-management/<resources>` (`<resources>` is kebab-case plural, e.g. `storage-management/measure-units`, `finance-management/payment-types`), names `dashboard.<domain>-management.<resources>[.new|.edit]`, lazy `() => import(...)` views, and the `props` function that `Number.parseInt`s the id. Import and spread it into the `/dashboard` children in `src/router/index.js`.
4. **Views** — `src/views/<Domain><Resource>/<Resource>{List,Create,Update}View.vue`. Follow `src/views/SalesSupplier/`: `vm.isLoading` + `v-loading`, `NotificationService.notifySuccess/notifyError` from `@/services/notify`, `ElMessageBox.confirm` before deletes, `router.push` back to the list on success. Directory prefixes in use: `Storage`, `Financial`, `Sales`.
5. **Form** — `src/components/<Domain><Resource>Form.vue`, shared by create and update: takes the record as a prop, uses `el-form` with the validator rules, emits `submit`. Validate with `await form.validate().catch(() => false)` and emit the local reactive model (the form ref does not expose `model`).
6. **Validator** — `src/validators/create<Resource>Validator.js` exporting Element Plus rule objects (`required`/`min` with `message` and `trigger: 'blur'`).
7. **Menu** — add an `el-menu-item` (index = the route path segment) to `src/components/NavigationHeader<Finance|Sales|Storage>.vue`.

## 3. Verify

- `npm run lint` and `npm run build` must pass.
- If the store has non-trivial logic, add a spec in `src/stores/__tests__/` (set up Pinia like `alerts.spec.js` does with `setActivePinia(createPinia())`; mock the backend service module with `vi.mock` so no HTTP calls are made) and run `npx vitest run`.
- Report which files were created and anything assumed about the backend API.
