# DEVELOPMENT PROGRESS

## Current state
- **Phase 0: approved 2026-12-17**, including the §2.3 notes and the §3 sequencing changes, with no modifications.
- **Phase 1 (project initialization): all automated checks passed (2026-12-18).** Waiting for your manual dev-server check (§1a) and your approval before Phase 2.

---

## 1. Phase 0 report (revision 2)

**Implemented:** documentation only (no application code, by design). Revision 2 adds your decisions: bilingual content, configurable tax (off), promo codes, configurable stock holds with automatic release, local Windows workflow.
**Files:** `docs/REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT-PROGRESS.md` (updated); placeholders for the other documents in spec §24.
**Tests run:** none applicable. Documents were cross-checked against the spec and your decision list; every condition in §2.2 maps to a requirement ID.
**Incomplete:** nothing is built. External accounts are in §5.

### Development workflow (your decision D1)
- Claude Code on **your Windows machine**, VS Code, local SQL Server for development and testing, Git/GitHub, Azure for backend and production database, Vercel for frontend.
- I will not assume access to your computer, SQL Server or Azure account. Any step needing your credentials or manual approval will be given as an exact step list, and I will wait for your result before continuing.
- Phase 1 begins by inspecting installed tools (Node.js, .NET SDK, SQL Server, Git, VS Code, Docker/WSL) and reporting gaps.
- Windows specifics to handle in Phase 1: `.gitattributes` line endings, long-path setting, Azurite and Redis via Docker Desktop/WSL (or in-memory fallback), user-secrets for connection strings.
- These Phase 0 documents were written in a cloud sandbox. They are saved in the Fruit Store project and are also provided as a zip to copy into the repo's `docs/` folder in Phase 1.

---

## 1a. Phase 1 report (2026-12-18)

**Project location:** `C:\dev\FruitStore` (Desktop is inside OneDrive, which breaks `node_modules` and build folders; a Desktop shortcut can point to it). First commit: `f764364`, 80 files.

**Requirements implemented**
| ID | Status | Note |
|---|---|---|
| DOC-02 | Done | Root README, `.env.example`, `.gitignore`, `.gitattributes`, no credentials anywhere |
| SEC-04 | Partly | Connection string in .NET user-secrets, `.env.local` git-ignored, commit blocked if secret-like files are staged. Key Vault comes in Phase 17 |
| API-01 | Started | `/api/v1/health` exists; versioned base route in place |
| (Phase 1 tasks) | Done | Next.js, ASP.NET Core solution (5 projects), TypeScript, Tailwind, env configuration, frontend-to-API proxy, Git repo, READMEs |

**Tests run**
| Check | Result |
|---|---|
| Backend build (5 projects) | Passed |
| Backend tests | 1 of 1 passed (health endpoint returns 503 "degraded" and leaks no details when the database is unreachable) |
| Frontend TypeScript, lint, production build | Passed |
| Real SQL Server connection through the API | Passed: `/api/v1/health` returned 200 "healthy", database "connected" (`.\SQLEXPRESS`, `FruitStoreDB`) |
| Secret-file check before commit | Passed |
| Frontend page and `/api/v1` proxy against a stub API | Passed (in the cloud sandbox) |
| **Both dev servers together in your browser** | **Pending, see below** |

**Installed versions:** .NET SDK 10.0.401, EF Core 10.0.16 (pinned), Next.js 16.5.3, React 19.3.1, Tailwind 4.3.3, Node 22.17.1, npm 10.9.2, SQL Server 2025 Express (17.0.1000.7).

**Problems found and fixed in this phase**
1. Desktop is inside OneDrive, so the project moved to `C:\dev\FruitStore`.
2. NuGet's newest EF Core (11.x) does not support .NET 10, so packages are pinned to 10.x.
3. `sqlcmd` on your machine is broken (not needed); SQL access was verified through .NET instead.
4. Windows long paths enabled.

**Open items**
- **Manual check pending:** run the API and the frontend together and open http://localhost:3000.
- **`FruitStoreDB` already existed** on your instance with unknown contents. Phase 3 will not create, drop or alter anything until we have inspected it and you decide.
- **GitHub:** the repository is local only. It still needs to be pushed to a private GitHub repository (needs your account).
- Docker and WSL are not installed, so Redis uses the in-memory fallback until Phase 4/16.
- Next.js 16 enables `cacheComponents` by default; I kept it.

---

## 2. Decisions

### 2.1 Approved decision log (2026-12-16)

| # | Topic | Decision |
|---|---|---|
| D1 | Development environment | Claude Code on your Windows machine; see above |
| D2 | Business name | `FruitStore` as a temporary placeholder, stored in settings/env, never hardcoded |
| D3 | Domain | Not purchased; configured only via environment variables. Auth default is the Next.js proxy until a domain exists |
| D4 | Hardcoding | No business name, domain, email, phone or address anywhere in code |
| D5 | Currency | PKR |
| D6 | Time zone | Display in Pakistan time (valid IANA id `Asia/Karachi`, see §2.3), UTC internally |
| D7 | Login | Email and password |
| D8 | Checkout | Registered accounts and guest checkout |
| D9 | Languages | English and Urdu UI, with proper RTL |
| D10 | Content | Product names and descriptions in separate English and Urdu fields (extended to other content, see §2.3) |
| D11 | Tax | No tax line initially; tax functionality configurable for later activation |
| D12 | Stock holds | Online payment 30 min, bank transfer 24 h, COD 4 h, all admin-configurable |
| D13 | Promo codes | Simple discount codes, validated on the backend |
| D14 | Inventory | Batch-based with FEFO |
| D15 | Delivery | Manual delivery and courier integration; one configurable city initially |
| D16 | Architecture | Modular monolith |
| D17 | Hosting | Vercel frontend, Azure backend, SQL Server database |
| D18 | Payments | Real merchant credentials only; no fake integrations |
| D19 | Project folder | `C:\dev\FruitStore` (outside OneDrive), Desktop shortcut optional |

### 2.2 Your implementation conditions and how they are met

| # | Condition | How it is met | Req. ID |
|---|---|---|---|
| C1 | Hold durations configurable in admin settings, not hardcoded | Settings keys per payment method, bounds validation, audit log, expiry stored per reservation (ARCHITECTURE §5.2) | INV-04, ADM-15 |
| C2 | Expired reservations auto-release stock | Recurring Hangfire job plus release-on-read safeguard in checkout; tested in Phase 6 | INV-04 |
| C3 | Separate English and Urdu name/description fields | Dedicated columns, English fallback, admin captures both (ARCHITECTURE §5.6) | I18N-01..03 |
| C4 | Proper RTL layout | Logical CSS properties, `dir` by locale, RTL checks in the Phase 2 gate | UI-04, I18N-04 |
| C5 | Tax available for future activation | `Tax.Enabled` setting, `TaxRates`, tax snapshots on orders, off by default | TAX-01 |
| C6 | Promo codes validated on the backend | Backend preview and atomic re-validation at checkout, rate-limited | PROMO-01/02 |
| C7 | Payment integrations use actual merchant credentials | Sandbox then production credentials; an integration is marked operational only after provider sandbox tests pass | PAY-10 |

### 2.3 Notes, corrections and proposed details (confirmed 2026-12-17)

1. **Time zone id:** `Asia/Rawalpindi` is not a valid IANA zone. Pakistan uses `Asia/Karachi` (UTC+5, no DST), which gives the same time for Rawalpindi. I'll use that id as the default setting value.
2. **Bilingual scope:** I extended the Urdu fields beyond products to categories, selling-option labels, FAQs, banners, announcements, policies and designations, because those are customer-visible text. **English required, Urdu optional with English fallback** is my default; say so if you want Urdu mandatory.
3. **Promo rules (defaults):** percentage or fixed, optional maximum discount, minimum order, start/end dates, total and per-customer usage limits (guests identified by phone), one code per order, no stacking. Usage is returned when an order is cancelled before dispatch.
4. **Tax design:** single global switch plus configurable rate(s); inclusive or exclusive pricing is decided when you activate it.
5. **Unconfirmed order when a hold expires:** the order is automatically cancelled with reason "hold expired", and the customer is notified (Phase 14). Orders already Confirmed are not auto-cancelled.
6. **Hangfire timing:** the automatic-release job (C2) is needed in Phase 6, so a minimal Hangfire setup moves from Phase 14 to Phase 6; Phase 14 extends it (see §3).

### 2.4 Still open (none blocks Phase 1)

| Topic | Needed by | Note |
|---|---|---|
| Azure region | Phase 17 | Choose by measured latency from Pakistan and cost |
| Domain purchase | Phase 17 | Environment-driven until then |
| Email provider (password-reset emails) | Phase 4 | Local SMTP catcher in development |
| SMS provider | Phase 14 | Optional |
| Card gateway choice | Phase 10 | I'll research and verify supported options then |
| Courier provider(s) | Phase 11 | Manual riders first |
| Employee permission matrix | Phase 4 | I'll propose for approval |
| Refund and return policy wording | Phase 13 | Needs your business approval |

---

## 3. Spec conflicts, gaps and sequencing changes (approved 2026-12-17)

1. **Delivery fees are needed before Phase 11.** Cart (Phase 8) and checkout (Phase 9) must calculate delivery fee and minimum order, but cities/zones/charges are built in Phase 11. *Proposal:* build the core city, zone and fee calculation (backend) at the start of Phase 9, keep riders, couriers and tracking in Phase 11.
2. **Content APIs have no early phase.** Phase 7 needs banners, announcements, FAQs, settings and contact details from the API, but Content/Support backends are in Phase 13. *Proposal:* build the read/write APIs for the Content schema (settings, contacts, banners, announcements, policies, FAQs) in Phase 7; Phase 13 keeps contact queries, reviews and the admin reply workflow.
3. **Backend per module, UI later.** Each backend phase also delivers its admin API, with admin screens in Phase 12. Until then, test through Swagger and automated tests. Reports and dashboard queries have no assigned backend phase, so they move into Phase 12 alongside the UI.
4. **Security is continuous.** Phase 15 stays as the formal audit, but authorization, ownership, injection and rate-limit tests are written in every phase.
5. **Redis timing.** Introduce the cache abstraction and the distributed rate limiter in Phase 4, with catalog caching in Phase 5. Redis is meaningful only when >1 instance runs; locally a Redis container or the in-memory fallback is used.
6. **Payment gateways are external dependencies.** PAY-03/04/05 cannot be called "working" without merchant accounts and sandbox credentials. Per the spec, Phase 10 delivers COD and bank transfer fully, and each online provider behind its adapter. Each is marked operational only after sandbox tests pass.
7. **"Expiry date where applicable"** (§13) vs "expired fruit cannot be allocated" (Scenario F): batches without expiry dates are allocated using the fallback ordering and are never treated as expired. I will not invent shelf-life defaults. A per-product optional "default shelf life (days)" can pre-fill expiry at receiving time, subject to your approval.
8. **"Load balancer" and "master/slave" in the diagram** are architecture illustrations; I implement multi-instance stateless hosting with platform load balancing, and no hand-built replication (as spec §4 itself says).
9. **Hangfire adds a tenth schema** (`HangFire`) beyond the nine listed. This is expected and harmless.
10. **Admin "Employee" role** is defined only as "assigned operational modules". Needs a module-permission matrix, which I'll propose in Phase 4 for your approval.
11. **Return/refund wording** (§6.5) needs business approval; I will draft neutral text but not publish promises.
12. **Automatic stock release needs a scheduler in Phase 6** (your condition C2), but Hangfire is Phase 14 in the spec. *Proposal:* install and configure Hangfire with the reservation-expiry job in Phase 6; Phase 14 adds notifications, outbox and the remaining jobs.
13. **Promo codes and tax need tables and checkout logic** that the spec does not list. They are added as supporting tables in Phase 3 and implemented in Phases 8–9, with admin screens in Phase 12.

---

## 4. Roadmap

| Phase | Scope | Exit gate | Depends on |
|---|---|---|---|
| 0 | Planning docs | Your approval | n/a |
| 1 | Tool inspection, repo, Next.js, .NET solution, env templates, API link, DB connectivity (run on your machine) | Frontend runs, API starts, SQL connection verified | Approval |
| 2 | Design system, components, layout, RTL | Responsive + contrast + Urdu checks | 1 |
| 3 | Schema (incl. bilingual columns, promo, tax tables), migrations, constraints, seed, ERD | Constraints/migration/sample-query tests | 1 |
| 4 | API foundation, Identity, RBAC, lockout, rate limiting, Redis abstraction | Auth/authorization test suite | 3 |
| 5 | Catalog, units, selling options, bilingual fields, images, search | Catalog API tests | 4 |
| 6 | Inventory, FEFO, reservations, configurable holds, auto-release job (minimal Hangfire), freshness | FEFO + concurrency + expiry + auto-release tests (A, E, F) | 5 |
| 7 | Customer website + Content APIs (see §3.2) | Pages work on desktop/mobile | 2, 5, 6 |
| 8 | Accounts, cart, guest cart | Registered and guest flows | 4, 7 |
| 9 | Delivery core (§3.1), checkout, promo codes, tax logic, orders, state machine, idempotency | Full order lifecycle (C, D, H) | 6, 8 |
| 10 | Payments, webhooks, refunds | Success/failed/duplicate/refund (B, J) | 9 |
| 11 | Delivery: riders, couriers, tracking | Manual flow, courier where accessible | 9 |
| 12 | Admin dashboard UI, reports, audit screens | Every module tested per role | 5–11 |
| 13 | Support, reviews, content workflows | Submissions and replies | 7, 12 |
| 14 | Hangfire, outbox, notifications, scheduled jobs | Retry/duplicate/failure tests | 6, 9, 10 |
| 15 | Security audit | No open critical/high issues | all |
| 16 | Performance and load tests | Measured report (T-I) | all |
| 17 | Azure/Vercel deployment, CI/CD, backups | Production verified | 15, 16 |
| 18 | End-to-end verification | Customer and admin workflows pass | all |

Each phase ends with the mandatory completion report (requirements implemented, files changed, tests run, DB/API checks, docs updated, honest gaps, decisions needed) and waits for your approval.

---

## 5. External accounts and integrations

| Item | Needed by | Who provides | Notes |
|---|---|---|---|
| GitHub repository | Phase 1 | You | CI/CD secrets later |
| Local SQL Server (+ SSMS) | Phase 1 | You (existing) | Connection string stays in git-ignored config |
| Domain name + DNS | Phase 17 (earlier for cookies) | You | Needed for HTTPS and same-site auth |
| Azure subscription | Phase 17 (storage earlier if not using Azurite) | You | App Service, Azure SQL, Blob, Key Vault, App Insights, Redis |
| Vercel account | Phase 17 | You | |
| Redis | Phase 4 (local), 17 (managed) | You / Azure | Check current Azure Redis offering at purchase time |
| Email provider (transactional) | Phase 14 (reset emails need it in Phase 4) | You choose | Dev can use a local SMTP catcher |
| SMS provider | Phase 14 (optional) | You choose | Pakistani provider selection needed |
| JazzCash merchant account + sandbox | Phase 10 | You | Registration is typically required; I will verify the official API docs before coding |
| Easypaisa merchant account + sandbox | Phase 10 | You | Same |
| Card gateway (supported in Pakistan) | Phase 10 | You choose | I will research and verify candidates then; I'm not assuming any |
| Courier provider(s) | Phase 11 | You | Manual riders ship first |
| Product/hero photography | Phase 7 | You (own or licensed) | I won't use images of unclear licence |
| Monitoring (App Insights; optional Sentry) | Phase 17 | You | |
| Azure Service Bus | Deferred | n/a | Only if measured need |

Hangfire core, Serilog, k6, Playwright etc. are open-source tools with no account requirement.

---

## 6. Initial risk register

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Merchant account approval for JazzCash/Easypaisa/card delays Phase 10 | High | High | Start applications now; COD and bank transfer ship first; adapters tested with sandbox only; no claim of operation before testing |
| R2 | Windows setup differences (SQL Server auth/ports, Docker/WSL for Redis and Azurite, line endings) cause Phase 1 friction | Medium | Medium | Tool inspection first; documented setup; CI on GitHub Actions with a SQL Server service container |
| R3 | Scope is very large; risk of shallow work | Medium | High | One phase at a time, hard gates, requirement-ID traceability |
| R4 | Cross-origin cookie auth breaks on Safari/Chrome | Medium | High | Same-site custom domain or BFF proxy; test early in Phase 4/8 |
| R5 | Overselling under concurrency or reservation-expiry races | Medium | Critical | Atomic conditional updates, ordered locks, DB check constraints, concurrency tests with real SQL Server |
| R6 | FEFO is weak when fruit has no expiry date | Medium | Medium | Deterministic fallback ordering; admin training; optional shelf-life prefill |
| R7 | Duplicate/forged payment webhooks | Medium | High | Signature verification, unique event keys, server-to-server confirmation, reconciliation job |
| R8 | Per-instance rate limiting is bypassed by scaling out | Medium | Medium | Redis-backed limits for sensitive endpoints, edge limits |
| R9 | Hangfire/outbox double-processing | Medium | Medium | Idempotent handlers, unique processed-message keys, retry limits and dead-letter |
| R10 | Azure running cost (≥2 instances + Redis + SQL) exceeds budget | Medium | Medium | Cost estimate in Phase 17 planning; start with the smallest viable tiers; scale on measured need |
| R11 | Unlicensed imagery | Medium | Medium | Only your photos or clearly licensed stock |
| R12 | Urdu/RTL layout regressions | Medium | Low | RTL tests in the component library from Phase 2; logical CSS properties |
| R13 | Production migration mishaps | Low | Critical | Reviewed SQL scripts, backward-compatible steps, pre-migration backup, rollback plan, staging rehearsal |
| R14 | Legal/tax/consumer-law requirements unknown | Medium | Medium | You confirm requirements; policies drafted neutrally |
| R15 | Webhook testing locally needs a public URL | Medium | Low | Use a tunnel for sandbox testing; staging environment in Phase 17 |
| R16 | Unsupported performance claims | Low | Medium | Only quote measured results from Phase 16 |
| R17 | Courier APIs unavailable or paid | Medium | Medium | Provider interface; manual delivery is the default workflow |
| R18 | Promo-code abuse (guessing, concurrent redemption beyond limits) | Medium | Medium | Rate limits, atomic usage counts, per-customer limits, redemption audit |

---

## 7. Phase log

| Phase | Status | Approved by you |
|---|---|---|
| 0 | Complete | ☑ 2026-12-17 |
| 1 | Automated checks passed; manual dev-server check pending | ☐ |
| 2–18 | Not started | n/a |
