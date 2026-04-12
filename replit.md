# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## WorldID Developer Portal

The portal is a dark-themed React SPA built with Vite/Tailwind, served at the root path `/`.

### Architecture Decision: Static-via-Express

The portal (in `artifacts/developer-portal/`) is built as a static Vite SPA and served by the Express api-server (port 8080).

**Artifact ownership:**
- `artifacts/developer-portal/` artifact claims path `/` (localPort 3000 for its own preview server)
- `artifacts/api-server/` artifact claims path `/api` only (localPort 8080)
- In practice, port 8080 serves BOTH: the API at `/api/*` and the portal static files at all other paths

**API routing:**
- `app.use("/api", router)` handles all registered API routes
- `app.use("/api", ...)` returns JSON 404 for unknown API paths
- `express.static(portalDistPath)` serves portal assets
- SPA fallback `app.get(/(.*)/...)` returns `index.html` for non-API paths

**How to update portal content:**
1. Edit files in `artifacts/developer-portal/src/`
2. Run `PORT=3000 BASE_PATH="/" pnpm --filter @workspace/developer-portal run build`
3. Restart the api-server workflow

The portal dist is at `artifacts/developer-portal/dist/public/`

### Portal Pages (13 pages)

1. **Home** (`/`) — Hero, ecosystem overview cards
2. **Getting Started** (`/getting-started`) — IDKit/MiniKit tabs with code examples
3. **Core Concepts** (`/concepts`) — ZK-proofs, anchors, signals
4. **Auth & Identity** (`/auth-identity`) — Session model, credential storage
5. **Verification Lifecycle** (`/verification`) — End-to-end ZK-proof flow
6. **Wallet & Transactions** (`/wallet`) — WLD token, payment primitives
7. **Mini-apps & Grants** (`/mini-apps`) — World App mini-app platform
8. **Partner Integrations** (`/partner-integrations`) — Web2/DeFi/KYC partner integrations
9. **API Reference** (`/api-reference`) — REST endpoint documentation
10. **SDKs & Examples** (`/sdks`) — IDKit, MiniKit, WalletKit SDKs
11. **Changelog & Roadmap** (`/changelog`) — Version history and planned features
12. **Architecture Decisions** (`/architecture`) — ADR records
13. **Contact & Support** (`/support`) — Support channels

### Theme

- Background: `220 14% 7%` (dark charcoal)
- Primary/accent: `180 100% 35%` (electric teal)
- Font: Inter (Google Fonts)
- Icons: lucide-react + react-icons/si
- Routing: React Router (react-router-dom v7)
- Animations: framer-motion
