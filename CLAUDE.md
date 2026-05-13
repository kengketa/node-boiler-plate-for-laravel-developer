# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands run from the **project root** unless noted.

### Development

```bash
npm run dev                  # Start API + client concurrently
npm run dev:server           # AdonisJS only (hot reload)
npm run dev:client           # Vite only
```

### Database

```bash
npm run db:up                # Start MySQL + phpMyAdmin via Docker
npm run db:down              # Stop Docker containers
npm run migrate              # Run pending migrations
npm run migrate:rollback     # Rollback last batch
npm run migrate:fresh        # Drop all + re-run migrations
npm run migrate:fresh:seed   # Fresh + seed
npm run db:seed              # Run all seeders
```

### Server (from `server/`)

```bash
node ace make:controller Name    # Scaffold a controller
node ace make:model Name         # Scaffold a model + migration
node ace make:migration Name     # Scaffold a migration
node ace make:validator Name     # Scaffold a VineJS validator
node ace list                    # Show all available commands
```

## Architecture

### Monorepo layout

```
.env                  # Single source of truth — read by both Docker and AdonisJS
server/               # AdonisJS v6 API (port 3333)
client/               # Vue 3 SPA (port 5173)
docker/               # docker-compose.yml — MySQL 8 + phpMyAdmin (port 8888)
```

The root `.env` is the only env file. Docker reads it via `--env-file .env`. AdonisJS reads it because `server/start/env.ts` resolves the path with `new URL('../../', import.meta.url)` (two levels up from `server/`).

---

### Server — AdonisJS v6

**Response envelope.** Every API response is wrapped in `{ data: ... }`. This is done by `server/providers/api_provider.ts`, which adds a `serialize()` method to `HttpContext`. Controllers call `return serialize(payload)` instead of returning plain objects. Never use `serialize()` for error responses — those are handled by the exception handler.

**Controller pattern.** Controllers live in `server/app/controllers/`. They import models, validate input with VineJS validators (`server/app/validators/`), and return data through a transformer:

```ts
// Always validate first, then transform before serializing
const data = await request.validateUsing(myValidator)
const result = await Model.create(data)
return serialize(MyTransformer.transform(result))
```

**Transformers** (`server/app/transformers/`) extend `BaseTransformer` and use `this.pick()` to whitelist fields. This is the only place that controls what fields reach the client — add new fields here when exposing model data.

**Validators** (`server/app/validators/`) use VineJS (`@vinejs/vine`). The `signupValidator` uses `.unique()` for email deduplication at the DB level. Password rules (min 8, max 32) live in a shared `password()` helper in `user.ts` — reuse it for new password fields.

**Auth.** `User.accessTokens` uses `DbAccessTokensProvider` (tokens stored in `access_tokens` table). The `auth` middleware injects `auth.user` into the context. `user.currentAccessToken` holds the active token for revocation on logout.

**Routes** are all under `/api/v1` prefix. Public routes go in the `auth` group; protected routes go in the `account` group which applies `middleware.auth()`. Routes use auto-discovered controllers via `#generated/controllers` — run `node ace generate:manifest` if a new controller isn't found.

**CORS** allows all origins in development (`app.inDev ? true : []`). For production, explicitly set the `origin` array in `server/config/cors.ts`.

---

### Client — Vue 3 SPA

**Options API rule.** All composables (`useAuthStore`, `useRouter`, `useRoute`) **must** be called inside `setup()` and returned — never inside `methods`, `computed`, or lifecycle hooks. Access them as `this.auth`, `this.router`, etc. in the rest of the component.

**Axios response unwrapping.** `src/services/api.ts` unwraps the `{ data: ... }` envelope in a response interceptor, so store actions always receive the inner object directly (e.g., `data.token`, `data.user` — not `data.data.token`). On 401, the interceptor clears localStorage and redirects to `/login`.

**Auth store** (`src/stores/auth.ts`) holds `token` (persisted to `localStorage`) and `user`. Token is read from `localStorage` on store init, so sessions survive page refresh. The `isAuthenticated` getter is `!!token` — it does not verify the token with the server.

**Router layout.** Authenticated pages use nested routes under `DashboardLayout`:

```
/login              → LoginView (requiresGuest)
/                   → DashboardLayout → DashboardView
/profile            → DashboardLayout → ProfileView
/settings           → DashboardLayout → SettingsView
/api-keys           → DashboardLayout → ApiKeysView
```

`DashboardLayout` owns the topbar and sidebar state. The sidebar (`AppSidebar`) is `fixed` on mobile (slides in/out) and `relative shrink-0` on `lg:` desktop. New authenticated pages go under the existing layout children — no need to touch `DashboardLayout`.

**Shared components.** Always use these instead of writing raw markup. Never duplicate what they already do.
- `PageMain` — `<main>` wrapper + centered max-width column. Prop: `maxWidth` (default `max-w-4xl`).
- `AppCard` — card shell with optional `title`, `desc`, `danger` props.
- `FormField` — label + hint wrapper with a slot for the input.

**Alerts and confirmations.** Use `useAlert` from `src/composables/useAlert.ts` — never write inline alert divs or custom modals. Call it in `setup()` and return it as `alert`:

```ts
setup() {
  const alert = useAlert()
  return { alert }
}
```

| Method | When to use |
|--------|-------------|
| `this.alert.success(title, message?)` | After a successful action — shows a toast |
| `this.alert.error(title, message?)` | On caught errors — shows a toast |
| `this.alert.confirm(title, message)` | Before a reversible action — returns `Promise<boolean>` |
| `this.alert.deleteConfirm(title, message)` | Before destructive actions — red confirm button, returns `Promise<boolean>` |

**Design constraints.**
- Light theme only: `data-theme="light"` on `<html>`, `darkMode: false` in `tailwind.config.js`, `themes: ['light']` in daisyui config.
- Tailwind classes only — no `<style>` blocks except in layout files where a `<Transition>` needs scoped CSS.
- All pages must be responsive: mobile-first breakpoints (`sm:`, `md:`, `lg:`), stacked layouts on mobile, sidebar collapses.

**Adding a new authenticated page:**
1. Create `src/views/MyView.vue` — use `<PageMain>` as the root, no topbar.
2. Add a child route in `src/router/index.ts` under the `DashboardLayout` children array.
3. Add the route name → title mapping in the `TITLES` object in `DashboardLayout.vue`.
4. Add a `RouterLink` entry in `AppSidebar.vue`.
