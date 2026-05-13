# Client — Vue 3 SPA

Vue 3 single-page application for the Node-Vue Boilerplate. Built with Vite, TypeScript, Tailwind CSS, and DaisyUI.

## Tech

- Vue 3 Options API + TypeScript
- Vite
- Tailwind CSS v3 + DaisyUI v4 (light theme only)
- Pinia (state management)
- Vue Router v4
- Axios (with JWT header + response envelope interceptors)

## Commands

Run from the **project root** (`../`):

```bash
npm run dev:client      # Start Vite dev server → http://localhost:5173
```

Or from this directory:

```bash
npm run dev             # Vite dev server
npm run build           # Production build → dist/
npm run preview         # Preview production build locally
npm run type-check      # TypeScript type checking
```

## Structure

```
src/
├── components/
│   └── AppSidebar.vue       # Responsive collapsible sidebar
├── layouts/
│   └── DashboardLayout.vue  # Sidebar + topbar shell for authenticated pages
├── views/
│   ├── LoginView.vue        # Login / Register form
│   ├── DashboardView.vue    # Overview with stats and status cards
│   ├── ProfileView.vue      # Edit name, change password
│   ├── SettingsView.vue     # Notifications, security, danger zone
│   └── ApiKeysView.vue      # Create, copy, and revoke API keys
├── stores/
│   └── auth.ts              # Pinia store — token, user, login/logout actions
├── router/
│   └── index.ts             # Protected routes under DashboardLayout
└── services/
    └── api.ts               # Axios instance with interceptors
```

## Design conventions

- **Light theme only** — `data-theme="light"` on `<html>`, `darkMode: false` in Tailwind config
- **Responsive first** — mobile-first breakpoints (`sm:`, `md:`, `lg:`), sidebar collapses on mobile
- **Tailwind classes only** — no `<style>` blocks; use DaisyUI component classes where possible
- **Options API** — composables (`useAuthStore`, `useRouter`, `useRoute`) called in `setup()`, returned for use in `computed`/`methods`
