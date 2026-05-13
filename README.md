# Node-Vue Boilerplate

A full-stack monorepo boilerplate combining an AdonisJS v6 REST API with a Vue 3 SPA. Designed as a starting point for projects that need a decoupled backend and frontend with JWT-style authentication out of the box.

## Stack

| Layer | Technology |
|-------|-----------|
| Server | AdonisJS v6 + TypeScript |
| ORM | Lucid (built into AdonisJS) |
| Auth | API access tokens (JWT-style) |
| Client | Vue 3 (Options API) + Vite + TypeScript |
| UI | Tailwind CSS v3 + DaisyUI v4 (light theme) |
| State | Pinia |
| Routing | Vue Router v4 |
| HTTP | Axios (JWT interceptor + response envelope unwrap) |
| Database | MySQL 8 via Docker |
| DB GUI | phpMyAdmin on localhost:8888 |

## Project Structure

```
node-vue-boilerplate/
├── server/                  # AdonisJS v6 API
│   ├── app/
│   │   └── controllers/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── start/
│   │   └── routes.ts
│   └── .env                 # Symlinked / copied from root .env
├── client/                  # Vue 3 SPA
│   ├── src/
│   │   ├── components/      # AppSidebar.vue
│   │   ├── layouts/         # DashboardLayout.vue
│   │   ├── views/           # LoginView, DashboardView, ProfileView, SettingsView, ApiKeysView
│   │   ├── stores/          # Pinia auth store
│   │   ├── router/          # Vue Router (protected routes)
│   │   └── services/        # Axios instance
│   └── tailwind.config.js
├── docker/
│   └── docker-compose.yml   # MySQL 8 + phpMyAdmin
├── .env                     # Single source of truth for all env vars
└── package.json             # Root scripts
```

## Prerequisites

- Node.js 20+
- Docker + Docker Compose

## Setup

### 1. Install dependencies

```bash
# Install root dev tools
npm install

# Install server dependencies
cd server && npm install && cd ..

# Install client dependencies
cd client && npm install && cd ..
```

### 2. Configure environment

The root `.env` drives both Docker and the AdonisJS server. Copy the example and edit as needed:

```bash
cp .env.example .env
```

Key variables:

```env
APP_KEY=          # Generate with: cd server && node ace generate:key
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password
DB_DATABASE=boilerplate
```

### 3. Start the database

```bash
npm run db:up
```

Verify phpMyAdmin is available at http://localhost:8888 (server: `mysql`, user: `root`).

### 4. Run migrations

```bash
npm run migrate
```

### 5. (Optional) Seed the database

```bash
npm run db:seed
```

Creates two default users:

| Email | Password |
|-------|----------|
| admin@example.com | password |
| test@example.com | password |

### 6. Start development servers

```bash
npm run dev
```

Starts both the API and the client concurrently with colored output.

| Service | URL |
|---------|-----|
| API | http://localhost:3333 |
| Client | http://localhost:5173 |
| phpMyAdmin | http://localhost:8888 |

---

## All Commands

### Development

| Command | Description |
|---------|-------------|
| `npm run dev` | Start API + client together |
| `npm run dev:server` | Start AdonisJS API only (with file watch) |
| `npm run dev:client` | Start Vite client only |

### Database

| Command | Description |
|---------|-------------|
| `npm run db:up` | Start MySQL + phpMyAdmin via Docker |
| `npm run db:down` | Stop Docker containers |
| `npm run migrate` | Run pending migrations |
| `npm run migrate:rollback` | Rollback last migration batch |
| `npm run migrate:fresh` | Drop all tables and re-run migrations |
| `npm run migrate:fresh:seed` | Fresh migration + seed |
| `npm run db:seed` | Run all seeders |

---

## API Routes

All routes are prefixed with `/api/v1`.

| Method | Route | Auth required | Description |
|--------|-------|:---:|-------------|
| POST | `/api/v1/auth/signup` | No | Register a new account |
| POST | `/api/v1/auth/login` | No | Login — returns `{ token, user }` |
| POST | `/api/v1/account/logout` | Yes | Revoke current token |
| GET | `/api/v1/account/profile` | Yes | Get current user profile |

### Authentication

Pass the token as a Bearer header on every authenticated request:

```
Authorization: Bearer <token>
```

### Example — login

```bash
curl -X POST http://localhost:3333/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}'
```

Response:

```json
{
  "data": {
    "token": "oat_...",
    "user": { "id": 1, "fullName": "Admin User", "email": "admin@example.com" }
  }
}
```

> The Vue client's Axios interceptor automatically unwraps the `data` envelope, so store actions receive the inner object directly.

---

## Client Pages

| Route | Page | Auth |
|-------|------|:----:|
| `/login` | Login / Register | Public |
| `/` | Dashboard | Yes |
| `/profile` | Profile — edit name, change password | Yes |
| `/settings` | Settings — notifications, security | Yes |
| `/api-keys` | API Keys — create, copy, revoke | Yes |

The sidebar collapses on mobile with a hamburger toggle. All pages are responsive (mobile-first Tailwind breakpoints).
