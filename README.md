# Nexus

Nexus is the LK Congo Nexus International public website and multi-service platform prototype. It includes a Next.js public and bilingual frontend, a NestJS API foundation, shared Zod types and schemas, design documentation, and local prototype flows.

The public prototype is mobile-first and uses browser-local mock data for its client and staff demonstrations. Backend persistence and real authentication are not yet implemented.

## Layout

```
apps/
  web/        Next.js (App Router) + TypeScript, port 3000
  api/        NestJS modular monolith, port 4000
              src/config      environment validation (Zod)
              src/health      GET /health
              src/db          Drizzle schema (empty until sub-task 4)
              drizzle/        generated SQL migrations (committed)
              test/           end-to-end tests
packages/
  shared/     @msp/shared: shared types and Zod schemas, built to dist/
docs/         decisions and, later, data-model documentation
docker-compose.yml   local Postgres 17 and Redis 7
.env.example         environment variable template
```

## Stack choices

| Concern                | Choice                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------- |
| Workspace manager      | pnpm workspaces                                                                        |
| ORM and migrations     | Drizzle ORM + drizzle-kit (see [`docs/decisions.md`](docs/decisions.md), section 12)   |
| Validation library     | Zod (shared schemas in `@msp/shared`; API and web environment validation)              |
| Unit tests             | Jest + ts-jest (API), Vitest (web, shared)                                             |
| End-to-end tests (API) | Jest + supertest against the Nest app (`apps/api/test`)                                |
| Lint / format          | ESLint 9 (flat config, typescript-eslint, Next.js rules for `apps/web`) and Prettier   |
| Commit hooks           | Husky: `pre-commit` runs lint-staged (ESLint + Prettier); `commit-msg` runs commitlint |

Browser end-to-end tests (register, login, submit request) belong to sub-tasks 10 and 11, when there are screens to test.

## Requirements

- Node.js 22 or newer (`.nvmrc` pins 24)
- pnpm 10 (`corepack enable` picks the version from `package.json`)
- Docker with Compose, for local Postgres and Redis

## Setup

```bash
pnpm install               # also installs the git hooks (husky)
cp .env.example .env       # then adjust if a port is already taken
pnpm infra:up              # starts Postgres and Redis and waits until healthy
pnpm db:migrate            # applies migrations (none yet; creates the drizzle bookkeeping schema)
pnpm dev                   # builds @msp/shared, then runs the API and the web app
```

- Web: <http://localhost:3000>, health at <http://localhost:3000/api/health>
- API: <http://localhost:4000>, health at <http://localhost:4000/health>

If port 5432 or 6379 is already in use on your machine, change `POSTGRES_PORT` / `REDIS_PORT` in `.env` and update `DATABASE_URL` / `REDIS_URL` to match. Stop the services with `pnpm infra:down` (add `-v` to `docker compose down` to also delete the data volumes).

## Commands

Run from the repository root.

| Command                        | What it does                                              |
| ------------------------------ | --------------------------------------------------------- |
| `pnpm dev`                     | Run API and web in watch mode                             |
| `pnpm build`                   | Build `shared`, `api` and `web`                           |
| `pnpm lint`                    | ESLint for the whole repo                                 |
| `pnpm format` / `format:check` | Prettier write / check                                    |
| `pnpm typecheck`               | Build `shared`, then type-check every package             |
| `pnpm test`                    | Unit tests in every package                               |
| `pnpm test:e2e`                | API end-to-end tests (no database needed yet)             |
| `pnpm db:generate`             | Generate a SQL migration from `apps/api/src/db/schema.ts` |
| `pnpm db:migrate`              | Apply pending migrations to `DATABASE_URL`                |
| `pnpm infra:up` / `infra:down` | Start / stop local Postgres and Redis                     |

`@msp/shared` is consumed from its built output (`dist/`), so the root `dev`, `typecheck` and `test` scripts build it first. If you change `packages/shared` while running a single app on its own, run `pnpm --filter @msp/shared build`.

## Configuration

All configuration comes from environment variables; nothing secret is committed. `.env.example` is the template, `.env` (git-ignored) holds your local values, and one root `.env` is shared by both apps.

- API: validated with Zod at startup in `apps/api/src/config/env.ts`. The process stops with a readable error if a variable is missing or malformed.
- Web: validated in `apps/web/src/env.ts` at build time and at server start. Only `NEXT_PUBLIC_*` variables reach the browser; never put secrets there.
- Add every new variable to `.env.example` and to the matching Zod schema in the same change.

## Conventions

### Branching

- `main` is always releasable; no direct pushes once the GitHub repository exists (sub-task 3).
- Work on short-lived branches named `<type>/<short-description>`, for example `feat/service-catalog-api`, `fix/otp-resend-limit`, `chore/update-deps`.
- Open a pull request into `main`; squash-merge after CI passes and a review.

### Commits

[Conventional Commits](https://www.conventionalcommits.org/), enforced by commitlint: `type(scope): summary`.

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Scopes (optional): `web`, `api`, `shared`, `db`, `infra`, `docs`.
- Example: `feat(api): add service category endpoints`.

### Code

- TypeScript strict mode everywhere; avoid `any`.
- Types and Zod schemas used by both apps live in `packages/shared`; do not duplicate them.
- API code is organized by module (one folder per domain area under `apps/api/src`, each with its own Nest module) so modules can be extracted later. Modules talk through their public services, not each other's tables.
- Tests sit next to the code (`*.spec.ts` in the API, `*.test.ts` in web and shared); API end-to-end tests go in `apps/api/test` as `*.e2e-spec.ts`.
- Database changes go through migrations only: edit `apps/api/src/db/schema.ts`, run `pnpm db:generate`, review and commit the SQL in `apps/api/drizzle/`. Never edit the database by hand.
- Run `pnpm lint && pnpm typecheck && pnpm test && pnpm build` before opening a pull request.
