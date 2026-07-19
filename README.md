# TaskFlow — Full-Stack Task Manager

A personal task manager: sign up, log in, and manage a private list of tasks — create, edit, complete, delete, and filter by status. Built as a two-tier app.

- **Frontend (`web/`):** React 18 + TypeScript, Vite, Tailwind CSS, React Query, React Router.
- **Backend (`server/`):** Node.js + Express + TypeScript, Prisma ORM, JWT auth, Zod validation.
- **Database:** SQLite for local dev (zero-config); PostgreSQL for production (swap the Prisma provider).

## Features
- Email/password accounts with JWT auth (passwords hashed with bcrypt).
- Task CRUD scoped to the logged-in user.
- Complete/reopen toggle and All / Active / Completed filters.
- Client + server validation (title 1–120 chars, no past due dates).

## Quick start

Open two terminals.

### 1. Backend
```bash
cd server
cp .env.example .env          # adjust JWT_SECRET if you like
npm install
npm run prisma:generate
npm run db:push               # creates the SQLite dev.db
npm run dev                   # API on http://localhost:4000
```

### 2. Frontend
```bash
cd web
npm install
npm run dev                   # app on http://localhost:5173 (proxies /api to :4000)
```

Open http://localhost:5173, sign up, and start adding tasks.

## API
Base URL `/api`. All task routes require `Authorization: Bearer <jwt>`. Responses use `{ data } | { error }`.

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/signup` | no | Create account, returns `{ token, user }` |
| POST | `/auth/login` | no | Log in, returns `{ token, user }` |
| GET | `/tasks?status=all\|todo\|done` | yes | List the user's tasks |
| POST | `/tasks` | yes | Create a task `{ title, dueDate? }` |
| PATCH | `/tasks/:id` | yes | Update title/dueDate/status |
| DELETE | `/tasks/:id` | yes | Delete a task |

## Switching to PostgreSQL (production)
1. In `server/prisma/schema.prisma`, set `datasource db { provider = "postgresql" }`.
2. Set `DATABASE_URL` to your Postgres connection string in `server/.env`.
3. Run `npm run prisma:generate && npx prisma migrate deploy` (or `db push`).

## Deployment
- **Backend:** any Node host (Railway, Render, Fly). Set `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`.
- **Frontend:** build with `npm run build` and deploy `web/dist/` to a static host (Vercel/Netlify). Point the API base at your deployed backend.

## Project structure
```
server/
  prisma/schema.prisma        # User + Task models
  src/
    server.ts                 # Express app
    lib/                      # db, env, AppError, validation, asyncHandler
    middleware/               # auth (JWT), error handler
    modules/auth/             # signup/login routes + service
    modules/tasks/            # task routes + service (user-scoped)
web/
  src/
    main.tsx                  # providers (QueryClient, Auth, Router)
    App.tsx                   # routes + protected routes
    lib/apiClient.ts          # typed fetch wrapper + token handling
    features/auth/            # AuthContext, login/signup
    features/tasks/           # list page, add form, list, item, filter, hooks
    components/ConfirmDialog.tsx
```
