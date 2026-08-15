# muntry.au

**One page for small Australian businesses to capture leads, send invoices and get paid.**

Small service businesses lose jobs in the gap between an Instagram DM and a paid invoice. muntry
closes that gap: every enquiry from every platform lands in one inbox, becomes a GST-compliant
quote, and gets paid — without leaving the tab.

The reference customer is **Little Juniper Catering**, a boutique caterer in Subiaco, Perth WA.

---

## Links

| What | Where |
|---|---|
| Repository | https://github.com/HudaHaleem16/Catering-Board |
| Working branch | `Seeker_catering_demo` |
| Landing page (local) | http://localhost:23737/ |
| Product demo (local) | http://localhost:23737/app |
| API health (local) | http://localhost:8080/api/healthz |
| Production site | Not deployed yet — `muntry.au` is unregistered/unpointed as far as this repo knows |
| Contact / pricing / registration | huda@muntry.au |

### Artifacts

| Artifact | Purpose |
|---|---|
| [Design artifact](docs/design-artifact.md) | Brand, colour tokens, type scale, components, dark/light rules |
| [Customer artifact](docs/customer-artifact.md) | Maya's journey — the person who sends the enquiry |
| [Business artifact](docs/business-artifact.md) | Alex's job to be done, positioning, how muntry makes money |

---

## Run it

Requires **pnpm** and Node 24+.

```bash
pnpm install

# Landing page + product demo (Vite, port 23737)
PORT=23737 BASE_PATH=/ pnpm --filter @workspace/muntry-catering-inbox run dev

# API server (Express, port 8080) — needs DATABASE_URL and ANTHROPIC_API_KEY
pnpm --filter @workspace/api-server run dev

pnpm run typecheck        # whole workspace
pnpm run build            # typecheck + build all packages
pnpm --filter @workspace/db run push   # push DB schema (dev only)
```

> **Local dev on macOS/Windows does not work out of the box.** This workspace pins native binaries
> to Linux x64 for its Replit target — `pnpm-workspace.yaml` excludes every darwin/win variant of
> `rollup`, `esbuild`, `lightningcss` and `@tailwindcss/oxide` via `'-'` overrides. On another
> platform Vite fails with `Cannot find module @rollup/rollup-darwin-arm64`. Fix by adding
> `supportedArchitectures` to `pnpm-workspace.yaml` and refreshing the lockfile. See
> [Known issues](#known-issues).

---

## Routes

| Path | Renders | Source |
|---|---|---|
| `/` | Marketing landing page | [landing.tsx](artifacts/muntry-catering-inbox/src/pages/landing.tsx) |
| `/app` | Catering inbox demo (kanban board) | `Home` in [App.tsx](artifacts/muntry-catering-inbox/src/App.tsx) |
| `*` | Not found | [not-found.tsx](artifacts/muntry-catering-inbox/src/pages/not-found.tsx) |

Routing is [wouter](https://github.com/molefrog/wouter), configured in
[App.tsx](artifacts/muntry-catering-inbox/src/App.tsx). Production rewrites `/*` → `/index.html`
(see [artifact.toml](artifacts/muntry-catering-inbox/.replit-artifact/artifact.toml)), so deep links
resolve.

---

## The three features

The product is one flow, not three tools:

1. **Lead capture** — Instagram, WhatsApp, Facebook, email and the website form all land in one
   tray, tagged by source, with event date / headcount / budget pulled out of the message.
2. **Generate invoice** — saved menu, per-head pricing, minimum spend and travel fee produce a tax
   invoice with ABN, sequential numbering and a GST breakdown.
3. **Get paid** — every invoice carries a Pay now button (card, Apple Pay, Google Pay, PayID);
   payment settles to the business's own account and moves the job to Paid.

### Pipeline stages

Defined in [App.tsx](artifacts/muntry-catering-inbox/src/App.tsx):

`New` → `Contacted` → `Quote sent` → `Paid` → `Done`

---

## Repo map

```
artifacts/
  muntry-catering-inbox/   Vite + React 19 app — landing page AND product demo
    src/pages/landing.tsx  Marketing page
    src/landing.css        Landing theme (dark) — all colour lives in tokens here
    src/App.tsx            Inbox board, conversation panel, settings
    src/index.css          App theme (light/cream) + brand tokens
  api-server/              Express 5 API
    src/routes/anthropic.ts  POST /api/draft-reply — AI reply drafting
  mockup-sandbox/          Component preview canvas
lib/
  db/                      Drizzle schema (conversations, messages)
  api-spec/ api-zod/ api-client-react/   OpenAPI → Zod + React Query codegen
  integrations-anthropic-ai/             Anthropic client wrapper
docs/                      Design / customer / business artifacts
```

## Stack

pnpm workspaces · Node 24 · TypeScript 5.9 · React 19 · Vite 7 · Tailwind v4 · wouter ·
Express 5 · PostgreSQL + Drizzle · Zod (`zod/v4`) · Orval codegen · Anthropic API

## Environment

| Var | Used by | Purpose |
|---|---|---|
| `DATABASE_URL` | api-server, db | Postgres connection string |
| `ANTHROPIC_API_KEY` | api-server | AI reply drafting |
| `PORT` | both | Required — Vite config throws without it |
| `BASE_PATH` | web artifact | Required — Vite `base` |

---

## Known issues

- **Cross-platform dev is broken by design** (see the run note above). Linux x64 only until
  `supportedArchitectures` is added.
- **Outdated model ID.** [anthropic.ts](artifacts/api-server/src/routes/anthropic.ts) requests
  `claude-sonnet-4-6`. The current generation is Claude 5 — `claude-sonnet-5` is the direct
  successor and should be a drop-in swap.
- **No signup flow.** The landing page's "Register now" buttons are `mailto:` links driven by the
  `REGISTER_HREF` constant in
  [landing.tsx](artifacts/muntry-catering-inbox/src/pages/landing.tsx). Point it at a real
  `/register` route once one exists.
- **Dead nav links.** "Sign in" targets `#top`; footer Privacy and Terms are placeholders.
- **Demo data is hardcoded.** The board reads `starterEnquiries` in `App.tsx`; it is not wired to
  the `conversations` / `messages` tables in `lib/db` yet.
- **No testimonials on the landing page.** Deliberate — inventing customer quotes would be
  misleading. Add them once there are real customers to quote.

## Pricing

There is no free tier and no free trial. Pricing is quoted per business over email —
**huda@muntry.au**. See the [business artifact](docs/business-artifact.md).
