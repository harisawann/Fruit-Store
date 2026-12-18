# ARCHITECTURE: Fruit E-Commerce Platform

Status: revision 2 (2026-12-16), approved 2026-12-17; updated with Phase 1 findings on 2026-12-18. Remaining open items are listed in DEVELOPMENT-PROGRESS.md §2.

## 1. Style and principles

- **Modular monolith** (one deployable API, strict internal module boundaries), no microservices.
- Stateless API instances so any instance can serve any request. All shared state lives in SQL Server or Redis.
- SQL Server is the single source of truth for **price, stock, payment and order state**. Caches are never authoritative for these.
- Clean layering: `Domain` (entities, rules) ← `Application` (use cases, DTOs, validation) ← `Infrastructure` (EF Core, providers, storage, jobs) ← `API` (controllers, middleware). Controllers stay thin.
- Business modules map one-to-one to database schemas: Identity, Catalog, Inventory, Sales, Payments, Delivery, Support, Content, Audit. A module talks to another through application-level interfaces, not by reaching into its tables.

## 2. Technology stack (per spec §3)

| Layer | Choice | Notes |
|---|---|---|
| Frontend | Next.js (App Router), React, TypeScript, Tailwind, Framer Motion, React Hook Form + Zod, TanStack Query | Hosted on Vercel. Admin is a separate route group with its own layout |
| Backend | C#, ASP.NET Core Web API, EF Core, ASP.NET Core Identity, Swagger, Hangfire | .NET 10 (LTS), EF Core 10.0.x. Do not upgrade to EF Core 11 until the project moves to .NET 11 |
| Database | SQL Server, database `FruitStoreDB`, EF Core migrations | Local dev: SQL Server 2025 Express (`.\SQLEXPRESS`). Production: Azure SQL (proposed). Avoid features not available in Azure SQL |
| Cache/coordination | Redis | Output caches for catalog reads, distributed rate limiting, short-lived locks |
| Files | Azure Blob Storage (proposed) behind a storage interface; Azurite emulator for dev | Images served through a CDN, with Next.js image optimisation |
| CI/CD | GitHub + GitHub Actions | Separate dev/staging/prod configs |
| Observability | Serilog structured logs, Application Insights (proposed), health endpoints | |

## 3. Runtime topology

```
Customers/Admins → Vercel (Next.js)
                 → HTTPS → Azure entry (App Service built-in load balancing, optional Front Door/WAF)
                         → API instance 1..N (stateless)
                              ├── Azure SQL (FruitStoreDB; Hangfire storage in its own schema)
                              ├── Redis
                              ├── Blob Storage
                              └── Hangfire workers (same app or separate worker deployment) → email / SMS / courier / payment APIs
```

Notes:
- A separate "master/slave" replica is not built just to match the diagram (spec §4). Use platform HA (Azure SQL built-in HA, geo-backup) and add read replicas only if measured load justifies it.
- The built-in ASP.NET Core rate limiter is **per instance**. For limits that must hold across instances, use a Redis-backed limiter for sensitive endpoints (login, checkout, webhooks) and edge limits at Front Door/WAF.

## 4. Authentication topology (default chosen; domain not yet purchased)

Frontend (Vercel) and API (Azure) are separate origins, which makes cookie auth tricky (third-party cookie blocking, SameSite). Proposal:
- Serve both under one registrable domain (`www.example.com` and `api.example.com`) and use **HttpOnly, Secure, SameSite=Lax** Identity cookies, with antiforgery (CSRF) tokens on state-changing requests and a strict CORS allow-list.
- Admin and customer use separate cookie schemes and policies. Admin supports optional TOTP 2FA.
- **Default until a domain exists (and in local development):** Next.js route handlers proxy to the API (backend-for-frontend), keeping cookies first-party. The API base URL, frontend origin and cookie domain all come from environment variables, so moving to `www.`/`api.` subdomains later is a configuration change. Raw JWTs in localStorage are rejected (XSS exposure).
- Identity user keys: `Guid` (non-enumerable). Other tables use BIGINT identity, with public-facing identifiers separate from internal ids.

## 5. Key design decisions

### 5.1 Units and conversion
- Each product has one **base inventory unit** (kg or piece). `ProductSellingOptions` define what customers buy (e.g. "12 pieces", "2 kg", "1 dozen") plus `BaseQuantity` (e.g. 12 pieces, 2.000 kg, 12 pieces). Batches, reservations and movements are always in the base unit. Orders snapshot both the selling option label and the base quantity.
- Variable-weight items sold by weight but picked by piece (e.g. watermelon) are out of scope unless you ask for them. Default: sold as "1 piece" with base unit piece.

### 5.2 Batch inventory, FEFO and reservations
- Allocation order: `ExpiryDate` ascending (NULLs last), then `ReceivedDate`, then `BatchId`. Eligible = Active status, not blocked, not expired, `OnHand − Reserved > 0`.
- Reservation is created inside the checkout transaction: lock candidate batch rows in the deterministic order (`UPDLOCK, ROWLOCK`) to avoid deadlocks, apply conditional updates (`UPDATE … SET Reserved = Reserved + @q WHERE OnHand − Reserved >= @q`), write `StockReservations` and `OrderItemBatchAllocations` rows, and check rows-affected. A `rowversion` column on batches guards non-checkout writers. Check constraints (`OnHand >= 0`, `Reserved >= 0`, `Reserved <= OnHand`) are the last line of defence.
- Lifecycle (proposed): **Active** (hold at checkout) → **Committed** (order confirmed/paid; still counted as reserved) → on dispatch, a `Sale` movement reduces both OnHand and Reserved. **Released** on cancel/failure; **Expired** by a Hangfire job when the hold time ends. Hold durations come from admin settings (`Inventory.HoldMinutes.Online` / `.BankTransfer` / `.Cod`, defaults 30 / 1440 / 240), validated within sane bounds and audit-logged on change. The expiry time is **stored on each reservation when it is created**, so a later settings change never alters existing holds.
- **Automatic release:** a recurring Hangfire job (every minute) marks overdue Active reservations Expired, decrements `Reserved`, writes a `Release` movement and cancels the still-unconfirmed order (reason "hold expired") in one transaction; it is idempotent and safe to run on several instances. As a safeguard the checkout path also releases overdue holds on the candidate batches before allocating, so stock is correct even if the job is delayed. Committing a reservation (admin confirms COD, payment verified) clears its expiry.
- `InventoryMovements` is an append-only ledger (receive, reserve, release, sale, damage, adjustment, expiry write-off). Totals change only through services that write a movement in the same transaction. A reconciliation job compares batch totals to `Inventory` product summaries and reports drift.
- Freshness: computed from `HarvestDate` of the batch(es) that would actually be allocated. No harvest date → "Freshness Date Unavailable". Never derived from received date.

### 5.3 Orders and payments
- Order status and payment status are separate columns with explicit transition tables enforced in the domain layer; every change writes `OrderStatusHistory` (and payment equivalents) in the same transaction.
- **Idempotent checkout:** client sends an `Idempotency-Key` (UUID). A unique index on (scope, key) plus stored request hash and response. A same-key, same-payload retry returns the original result; same key with a different payload is rejected.
- **Server-side recalculation** of lines, prices, delivery fee, discounts and total on every checkout; client-supplied amounts are ignored.
- **Promo codes:** `Sales.PromoCodes` (unique case-insensitive code, type percentage/fixed, value, optional cap, minimum order, start/end UTC, total and per-customer limits, active) and `Sales.PromoRedemptions` (one per order, unique). The cart calls a backend preview; checkout re-validates and records the redemption inside the same transaction with an atomic usage-count check, so limits hold under concurrency. Code-guessing is throttled by rate limits. The frontend only displays what the backend returns.
- **Tax (disabled by default):** `Catalog.TaxRates` plus an optional product tax rate and global settings (`Tax.Enabled`, `Tax.PricesIncludeTax`). When disabled, tax is zero and no tax line is shown. Orders and items always store the tax rate and amount actually applied, so enabling it later never rewrites history. The inclusive/exclusive choice is confirmed when tax is activated.
- **Snapshots:** customer, address, product name, selling label and unit price are copied into the order, so later edits never alter history.
- **Public identifiers:** human-friendly order number (configurable prefix + DB sequence, unique index). Guest tracking uses a 256-bit random token shown once; only its SHA-256 hash is stored. Customers access orders by id only after an ownership check.
- **Payments:** provider adapter interface (`IPaymentProvider`). Webhooks verified by signature/server-to-server confirmation, stored first in `PaymentWebhookEvents` with a unique (provider, event id) key, then processed idempotently. Success is only ever set from verified provider evidence or an admin's verified bank-transfer action. No card data touches our servers (hosted fields/redirect).
- Refunds are separate records linked to payment and order; gateway refunds call the provider API, COD/bank refunds are manual and recorded.

### 5.4 Background work
- Hangfire (SQL Server storage, own `HangFire` schema, in addition to the nine business schemas). Dashboard restricted to Super Admin.
- **Transactional outbox:** domain events are written to `Audit.OutboxMessages` in the same transaction as the change; a job publishes them (email/SMS/etc.) with retries and a dead-letter state; consumers are idempotent.
- Jobs: reservation expiry, low-stock and expiry alerts, reconciliation, notification sending. Service Bus is deferred until measured need.

### 5.5 Caching rules
- Cacheable: category lists, published content (banners, FAQs, policies, settings), product list pages for short TTLs, with explicit invalidation on admin edit.
- Never cached as authoritative: price at checkout, stock availability at checkout, order/payment state. Display-only stock labels can be cached for a few seconds but are re-verified at add-to-cart and checkout.

### 5.6 Internationalisation (decided: bilingual UI and bilingual content)
- UI strings in English and Urdu with locale-based `dir` (LTR/RTL), logical CSS properties, and the Urdu web font.
- Content uses **separate columns**, not a translation table: `NameEn`/`NameUr`, `DescriptionEn`/`DescriptionUr` on products, categories, selling options, and the equivalent title/body fields on FAQs, banners, announcements, policies and designations. English is required; Urdu is optional and the API falls back to English when it is empty (the admin sees which records lack Urdu). Slugs derive from the English name.
- API returns the requested locale (`Accept-Language` or `?lang=`) in DTOs, with both languages available to admin endpoints. Search covers both languages. Order items snapshot both names. All columns are NVARCHAR.

### 5.7 Time
- All timestamps stored as UTC (`DATETIME2`). A configurable business time zone is used only for display and for "harvested today/yesterday" day boundaries.
- You asked for Asia/Rawalpindi. That is not a valid IANA zone id; Pakistan's id is **`Asia/Karachi`** (UTC+5, no daylight saving; Windows id "Pakistan Standard Time"). It gives identical times for Rawalpindi, so it is the default setting value, and the UI can label it "Pakistan Time".

## 6. Environments

| Env | Frontend | API | DB | Secrets |
|---|---|---|---|---|
| Development | localhost | localhost | your local SQL Server `FruitStoreDB` (+ Azurite, local Redis) | .NET user-secrets / local `.env` (git-ignored) |
| Staging | Vercel preview/staging | Azure staging slot | separate Azure SQL | Key Vault + env vars |
| Production | Vercel prod | Azure prod (≥2 instances) | Azure SQL with PITR backups | Key Vault + env vars |

Development runs on your Windows machine (VS Code + Claude Code). Redis and Azurite run via Docker Desktop/WSL, or the in-memory cache fallback is used locally. Production never depends on your PC. Local SQL Server is never exposed to the internet. Migrations are generated as reviewed SQL scripts for production and are backward compatible (expand → migrate → contract); nothing destructive runs automatically.

## 7. Conventions

**General**
- English identifiers; one concept per file; no business logic in controllers; async all the way; `CancellationToken` passed through.
- Conventional commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`), small commits, one branch per phase (`phase/N-name`), PR to `main`, CI must be green.

**Backend (C#)**
- Projects: `FruitStore.Domain`, `.Application`, `.Infrastructure`, `.API`, `.Tests` (as in spec §19). PascalCase types/members, `_camelCase` private fields, `I` prefix interfaces, `Async` suffix, nullable reference types on, warnings as errors in CI.
- DB: schema-qualified, singular entity classes, plural table names, `PK = Id`, FKs `<Entity>Id`, money `decimal(18,2)`, quantity `decimal(18,3)`, `Utc` suffix on timestamps (e.g. `CreatedAtUtc`), explicit index and constraint names (`IX_`, `UX_`, `CK_`, `FK_`).
- API: kebab-case lowercase routes, plural nouns, DTOs suffixed `Request`/`Response`, problem-details (RFC 7807) errors with a correlation id.

**Frontend (TypeScript)**
- Strict TS; components PascalCase, hooks `useX`, files kebab-case in routes; server state with TanStack Query; forms with RHF + Zod (schemas mirrored server-side, server is authoritative); no secrets in `NEXT_PUBLIC_*`.
- Tailwind theme tokens for all brand colours (no raw hex in components); RTL-safe logical properties (`ms-`, `me-`, `ps-`, `pe-`).

**Testing:** xUnit + WebApplicationFactory (+ real SQL Server for concurrency and constraint tests), Vitest/RTL, Playwright; k6 for load tests (Phase 16). Security regression tests are written alongside each phase rather than deferred to Phase 15.

## 8. Module boundaries (backend)

| Module | Owns schema | Key use cases |
|---|---|---|
| Identity | Identity | register, login, roles, addresses, 2FA |
| Catalog | Catalog | products, categories, units, selling options, search |
| Inventory | Inventory | batches, FEFO, reservations, movements, reconciliation, freshness |
| Sales | Sales | cart, checkout, orders, state machine, tracking |
| Payments | Payments | methods, providers, webhooks, refunds, reconciliation |
| Delivery | Delivery | cities, zones, fees, riders, couriers, tracking |
| Support | Support | queries, FAQ, reviews, complaints |
| Content | Content | settings, contacts, banners, policies, announcements |
| Audit | Audit | admin activity log, outbox |
