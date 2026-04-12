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

The portal (in `artifacts/developer-portal/`) is built as a static Vite SPA and served by the Express api-server (port 8080). This was necessary because the Replit artifact workflow system could not detect ports from artifact-managed workflows with path-based artifact IDs (as opposed to UUID-based IDs). The api-server has a proper UUID artifact ID and reliable port detection.

**How it works:**
- `artifacts/developer-portal/` — React + Vite SPA source code (12 pages, electric-teal dark theme)
- `artifacts/api-server/` — Express server that serves both the API at `/api/*` AND the portal static files at `/`
- To update portal content: edit files in `artifacts/developer-portal/src/`, run `PORT=3000 BASE_PATH="/" pnpm --filter @workspace/developer-portal run build`, restart the api-server workflow
- The portal dist is at `artifacts/developer-portal/dist/public/`

### Portal Pages

1. **Home** (`/`) — Hero, ecosystem overview cards
2. **Getting Started** (`/getting-started`) — IDKit/MiniKit tabs with code examples
3. **Core Concepts** (`/core-concepts`) — ZK-proofs, anchors, signals
4. **Auth & Identity** (`/auth`) — Session model, credential storage
5. **Verification Lifecycle** (`/verification`) — End-to-end ZK-proof flow
6. **Wallet & Transactions** (`/wallet`) — WLD token, payment primitives
7. **Mini-apps & Grants** (`/mini-apps`) — World App mini-app platform
8. **API Reference** (`/api-reference`) — REST endpoint documentation
9. **SDKs & Examples** (`/sdks`) — IDKit, MiniKit, WalletKit SDKs
10. **Changelog & Roadmap** (`/changelog`) — Version history and planned features
11. **Architecture Decisions** (`/architecture`) — ADR records
12. **Contact & Support** (`/contact`) — Support channels

### Theme

- Background: `220 14% 7%` (dark charcoal)
- Primary/accent: `180 100% 35%` (electric teal)
- Font: Inter (Google Fonts)
- Icons: lucide-react + react-icons/si
- Routing: wouter
- Animations: framer-motion

### Accidental Artifact

`artifacts/worldid-portal/` was created during debugging and contains only the default scaffold. It is not functional or used.
