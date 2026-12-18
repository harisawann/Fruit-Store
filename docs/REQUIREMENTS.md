# REQUIREMENTS CHECKLIST: Fruit E-Commerce Platform

Source of truth: the Master AI Coding Prompt (referred to as "the spec"). Section numbers (§) refer to the spec.
Status legend: ☐ not started, ◐ in progress, ☑ done and tested. Every item is ☐ at the end of Phase 0.
"Phase" is the phase in which the item is built and tested. Phase numbers follow the spec (§23), subject to the sequencing adjustments proposed in DEVELOPMENT-PROGRESS.md §3.

---

## 1. Brand, design system (§5)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| UI-01 | Exact brand colours: yellow #F2B705, white, black, dark green #123B32, background #FAFAF7, border #E5E7EB, secondary text #6B7280 | 2 | ☐ |
| UI-02 | Yellow used sparingly (key buttons, highlights, labels, selected states); WCAG AA contrast verified | 2 | ☐ |
| UI-03 | Typography system with English and Urdu support (Noto Nastaliq Urdu or equivalent), responsive scale | 2 | ☐ |
| UI-04 | RTL/LTR switching works correctly on Urdu pages | 2 | ☐ |
| I18N-01 | Product, category and selling-option names and descriptions stored in **separate English and Urdu fields** (English required, Urdu optional with English fallback) | 3, 5 | ☐ |
| I18N-02 | Same bilingual fields for FAQs, banners, announcements, policies, contact designations and business details | 3, 7, 13 | ☐ |
| I18N-03 | Admin forms capture both languages (Urdu inputs render RTL); search matches either language; orders snapshot both names | 5, 9, 12 | ☐ |
| I18N-04 | English/Urdu locale switch with correct RTL layout across the whole customer site | 2, 7 | ☐ |
| UI-05 | Buttons, cards, forms, navigation, footer as reusable components | 2 | ☐ |
| UI-06 | Loading skeletons, toasts, empty states, error states | 2 | ☐ |
| UI-07 | Animations (Framer Motion) that respect `prefers-reduced-motion` | 2 | ☐ |
| UI-08 | Responsive layouts checked at desktop, tablet and mobile | 2, 7 | ☐ |

## 2. Customer website (§6)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| HOME-01 | Header: logo, Home/Shop/About/Help/Contact, search, account, cart, mobile nav | 2, 7 | ☐ |
| HOME-02 | Hero slider: multiple slides, optimized images, headings, CTAs, auto and manual navigation, mobile responsive | 7 | ☐ |
| HOME-03 | Full-width strip with the exact text "We Believe in Quality" below the hero | 7 | ☐ |
| HOME-04 | Sections: featured, best-selling, seasonal, fresh arrivals, promotional offers, quality assurance, why choose us, reviews, delivery info, newsletter (if enabled), footer | 7, 13 | ☐ |
| HOME-05 | Homepage content (banners, announcements, offers) manageable from admin | 12, 13 | ☐ |
| SHOP-01 | Product grid with image, name, short description, price, selling unit, freshness label, availability | 7 | ☐ |
| SHOP-02 | Add to Cart and Buy Now on cards | 7, 8 | ☐ |
| SHOP-03 | Search, category filter, price sort, availability filter, seasonal filter, pagination (server-side) | 5, 7 | ☐ |
| PDP-01 | Product page: name, multiple images, description, price, selling options, quantity, freshness, availability, seasonal info, related products | 7 | ☐ |
| PDP-02 | Per-product configurable selling options (12/24 pieces, 1/2/5 kg, dozen, piece); not everything is kg | 5 | ☐ |
| PDP-03 | Backend converts selling quantity to the product's base inventory unit | 5, 6 | ☐ |
| FRESH-01 | Freshness label computed from actual batch harvest dates (Harvested Today / Yesterday / N Days Ago / Fresh Stock / Freshness Date Unavailable) | 6, 7 | ☐ |
| FRESH-02 | Receiving date is never treated as harvest date | 6 | ☐ |
| FRESH-03 | Admin can block damaged, spoiled or unsuitable batches; blocked batches never sell or influence the label | 6 | ☐ |
| ABOUT-01 | About page: intro, mission, quality commitment, freshness standards, sourcing, satisfaction, return/refund and delivery policy | 7, 13 | ☐ |
| ABOUT-02 | Perishable-goods policy (complaint, then replacement, refund, partial refund or other); no unconditional-return promise. Policy wording needs your approval | 13 | ☐ |
| HELP-01 | FAQ/Help centre covering the 13 listed topics, admin-managed | 7, 13 | ☐ |
| CONTACT-01 | Contact page: phone, email, address, form, hours, contact person and designation, all editable in admin, nothing hardcoded | 7, 13 | ☐ |
| FOOT-01 | Footer: brand info, quick links, categories, About/Contact/Help/Policies, social links, contact details, copyright | 2, 7 | ☐ |

## 3. Accounts and guests (§7)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| ACC-01 | Registration: full name, email, phone, password, confirmation | 4, 8 | ☐ |
| ACC-02 | Login, logout, forgot/reset password | 4, 8 | ☐ |
| ACC-03 | Account dashboard: profile, saved addresses, order history and details, tracking, payment info, refund requests, settings | 8, 9, 10 | ☐ |
| ACC-04 | Guest checkout (name, phone, optional email, city, area, address) | 8, 9 | ☐ |
| ACC-05 | Secure random guest tracking token; no guest order exposed via sequential IDs alone | 9 | ☐ |

## 4. Cart and checkout (§8)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| CART-01 | Add/remove/change quantity/change selling option; subtotal, delivery fee, discounts, total | 8 | ☐ |
| CART-02 | Guest cart and registered cart, persisted; merge on login | 8 | ☐ |
| CART-03 | Server recalculates price, stock, delivery, discounts and tax; frontend values never trusted | 8, 9 | ☐ |
| PROMO-01 | Simple discount codes: percentage or fixed amount, optional cap, minimum order, validity window, total and per-customer usage limits, active flag; managed in admin | 9, 12 | ☐ |
| PROMO-02 | Codes validated only on the backend (preview in cart, re-validated and redeemed atomically at checkout); redemption recorded; attempts rate-limited | 8, 9 | ☐ |
| TAX-01 | Tax built but **disabled by default**: global enable flag, configurable rate(s), inclusive/exclusive mode; no tax line while disabled; tax snapshot on orders | 3, 9 | ☐ |
| CHK-01 | Checkout form (name, phone, email, city, area, address, instructions, payment method) and order summary | 9 | ☐ |
| CHK-02 | Order confirmation screen | 9 | ☐ |
| CHK-03 | Idempotent checkout (duplicate click/request creates one order) | 9 | ☐ |
| CHK-04 | Address and customer snapshot per order; item snapshots (name, unit, price) | 9 | ☐ |

## 5. Payments (§9)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| PAY-01 | Cash on Delivery workflow (pending, then recorded on collection) | 10 | ☐ |
| PAY-02 | Bank transfer: configurable details, reference and proof upload, admin verification, verification history | 10 | ☐ |
| PAY-03 | JazzCash via official merchant API (needs merchant account and sandbox); no simulated success | 10 | ☐ |
| PAY-04 | Easypaisa via official merchant API (same constraints) | 10 | ☐ |
| PAY-05 | Card payments via a supported gateway; never store PAN/CVV | 10 | ☐ |
| PAY-06 | Server-verified webhooks/callbacks; a browser redirect never marks a payment paid | 10 | ☐ |
| PAY-07 | Idempotent processing and duplicate-callback protection | 10 | ☐ |
| PAY-08 | Transaction history, failed-payment handling, refund records, reconciliation | 10 | ☐ |
| PAY-09 | Payment status separate from order status | 9, 10 | ☐ |
| PAY-10 | Online gateways use real merchant credentials (official sandbox, then production); no simulated or fake integrations; test doubles exist only in automated tests and are never selectable | 10 | ☐ |

## 6. Admin dashboard (§10)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| ADM-01 | Separate admin layout and navigation | 12 | ☐ |
| ADM-02 | Admin login, password reset, lockout, optional 2FA | 4, 12 | ☐ |
| ADM-03 | Roles Super Admin / Manager / Employee with backend-enforced, module-level permissions | 4, 12 | ☐ |
| ADM-04 | Overview: orders (total/today/pending/completed), sales, revenue, low stock, expiring batches, damaged stock, pending payments, pending deliveries, queries; charts and filters | 12 | ☐ |
| ADM-05 | Product management: add, edit, deactivate, categories, images, description, price, selling options, seasonal, visibility | 5, 12 | ☐ |
| ADM-06 | Inventory: receive batches, harvest/receiving/expiry dates, supplier and cost, available vs reserved, damage, block, adjustments, history, freshness | 6, 12 | ☐ |
| ADM-07 | Orders: list, search (number, customer), filters (date, status), full details, confirm, cancel, process, pack, dispatch, deliver, refund; every status change logged | 9, 12 | ☐ |
| ADM-08 | Customer management: profile, history, contact, status, activity | 12 | ☐ |
| ADM-09 | Payment management: history, verification, failed, refunds, references, status | 10, 12 | ☐ |
| ADM-10 | Delivery management: assignment, rider, courier, tracking number, status, history | 11, 12 | ☐ |
| ADM-11 | Customer support: view/reply/status, FAQ, refund complaints, resolutions | 13, 12 | ☐ |
| ADM-12 | Business settings: name, logo, address, phone, email, contacts, designations, hours, delivery charges and zones, policies, banners, social links, announcements | 11, 12, 13 | ☐ |
| ADM-13 | Reports: daily/weekly/monthly sales, product performance, inventory, batch expiry, payments, delivery, refunds, with CSV export | 12 | ☐ |
| ADM-14 | Audit log screens | 12 | ☐ |
| ADM-15 | Admin settings for stock-hold durations (per payment method), tax settings and promo codes; changes audit-logged | 12 | ☐ |

## 7. Database (§11–12)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| DB-01 | Database `FruitStoreDB` with 9 schemas: Identity, Catalog, Inventory, Sales, Payments, Delivery, Support, Content, Audit | 3 | ☐ |
| DB-02 | All required tables (spec §11) plus justified supporting tables (PromoCodes, PromoRedemptions, TaxRates, IdempotencyKeys, bilingual columns) | 3 | ☐ |
| DB-03 | Types: money DECIMAL(18,2), quantities DECIMAL(18,3), DATETIME2 in UTC, DATE, BIT, NVARCHAR | 3 | ☐ |
| DB-04 | PKs, FKs, unique constraints (order number, product slug), check constraints (no negative stock, valid quantities), indexes | 3 | ☐ |
| DB-05 | EF Core migrations, seed lookup data, dev sample data, ERD, DB documentation | 3 | ☐ |
| DB-06 | Soft or restricted deletion for history; payments and inventory movements are never deleted | 3+ | ☐ |
| DB-07 | Historical snapshots preserved (names, units, prices) | 3, 9 | ☐ |
| DB-08 | No customer data mixed between orders | 3, 9 | ☐ |
| TZ-01 | UTC storage; display in the business time zone (default IANA `Asia/Karachi`, Pakistan Standard Time), configurable | 3, 7 | ☐ |

## 8. Inventory (§13)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| INV-01 | Every receipt is a batch (batch no., product, supplier, receiving/harvest/expiry dates, quantity, unit, cost, status) | 6 | ☐ |
| INV-02 | FEFO allocation; deterministic tie-break (receiving date, then batch id); allocations recorded per order item | 6 | ☐ |
| INV-03 | Available = OnHand − Reserved | 6 | ☐ |
| INV-04 | Reservation lifecycle Active, Committed, Released, Expired. Hold durations are **admin-configurable per payment method** (defaults: online 30 min, bank transfer 24 h, COD 4 h), never hardcoded. **Expired reservations release stock automatically** (scheduled job plus release-on-read safeguard); never indefinite | 6, 12, 14 | ☐ |
| INV-05 | Concurrency-safe reservation (transactions, atomic conditional updates or row versioning); no overselling | 6 | ☐ |
| INV-06 | Expired/blocked batches excluded from allocation | 6 | ☐ |
| INV-07 | Inventory movements ledger (immutable); no direct edits of totals | 6 | ☐ |
| INV-08 | Damaged/expired stock handling; reconciliation between batch and product totals | 6 | ☐ |

## 9. Orders and delivery (§14–15)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| ORD-01 | Explicit state machine with 10 statuses; invalid transitions rejected | 9 | ☐ |
| ORD-02 | Status history (previous, new, by, time, notes) | 9 | ☐ |
| ORD-03 | Stock released or committed per lifecycle | 6, 9 | ☐ |
| ORD-04 | Cancellation rules; unique order numbers | 9 | ☐ |
| DEL-01 | Configurable city (not hardcoded), zones, charges, minimum order, ETA, active flag; multi-city ready | 11 (core pulled into 9) | ☐ |
| DEL-02 | Manual rider assignment and courier providers (only claimed working once tested against real API) | 11 | ☐ |
| DEL-03 | Tracking numbers, delivery status history, customer tracking page | 11 | ☐ |

## 10. API, security, performance, DevOps (§16, 17, 20, 21)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| API-01 | Versioned REST `/api/v1`, DTOs only (no raw entities), pagination, sorting, filtering, consistent errors, Swagger | 4+ | ☐ |
| API-02 | Centralised exception handling, structured logging, rate limiting, authorization policies | 4 | ☐ |
| SEC-01 | Identity, password policy, lockout, secure cookies or tokens, email verification, optional admin 2FA | 4 | ☐ |
| SEC-02 | Protection against SQLi, XSS, CSRF, broken access control, brute force, tampering, replay, malicious uploads, DoS abuse | 4–15 | ☐ |
| SEC-03 | Secure headers, HTTPS, restricted CORS, request size limits, upload validation | 4, 15 | ☐ |
| SEC-04 | No secrets in code, git or docs; env vars and Key Vault | 1+ | ☐ |
| SEC-05 | No unresolved critical/high vulnerabilities before launch | 15 | ☐ |
| PERF-01 | Stateless instances, Redis caching (never for price/stock authority), pooling, indexes, pagination, lazy images | 4, 16 | ☐ |
| PERF-02 | Hangfire jobs, transactional outbox, no long jobs in HTTP requests | 14 | ☐ |
| PERF-03 | Health checks, centralised logging, monitoring | 4, 17 | ☐ |
| OPS-01 | Dev/Staging/Production with separate secrets; GitHub Actions CI/CD; non-destructive migrations; rollback; backups verified | 17 | ☐ |
| OPS-02 | Concurrent-user claims only with measured load-test evidence | 16 | ☐ |

## 11. Mandatory test scenarios (§22)

| ID | Scenario | Phase | Status |
|---|---|---|---|
| T-A | Overselling: 5 kg left, two simultaneous 4 kg orders → only one succeeds | 6, 9, 16 | ☐ |
| T-B | Duplicate payment webhook → recorded once | 10 | ☐ |
| T-C | Customer A cannot see customer B's data | 9 | ☐ |
| T-D | Price change after order → historical order keeps price | 9 | ☐ |
| T-E | 15 kg across batches → correct FEFO split, all allocations recorded | 6 | ☐ |
| T-F | Expired batch not allocatable | 6 | ☐ |
| T-G | Customer calling admin API → denied by backend | 4, 15 | ☐ |
| T-H | Repeated checkout clicks → one order | 9 | ☐ |
| T-I | Unhealthy backend instance → traffic routed to healthy ones | 16, 17 | ☐ |
| T-J | Refund recorded and linked to original payment and order | 10 | ☐ |

## 12. Documentation (§24)

| ID | Requirement | Phase | Status |
|---|---|---|---|
| DOC-01 | docs/ set: REQUIREMENTS, ARCHITECTURE, DATABASE-DESIGN, ERD, API-DOCUMENTATION, SECURITY, DEPLOYMENT, TESTING, BUSINESS-RULES, INVENTORY-WORKFLOW, PAYMENT-WORKFLOW, ORDER-WORKFLOW, DEVELOPMENT-PROGRESS | 0 (structure), updated every phase | ◐ |
| DOC-02 | Root README.md, .env.example, .gitignore, with no credentials anywhere | 1 | ☑ |

---

## Feature breakdown by module (what "complete" means)

| Module | Customer side | Admin side | Backend rules |
|---|---|---|---|
| Catalog | Browse, search, filter, product pages | CRUD products, categories, images, selling options, seasonal flag | Unit conversion, slug uniqueness, soft deactivation, price history preserved on orders |
| Inventory | Availability and freshness display | Receive batch, block, damage, adjust, history, reports | FEFO, reservations, ledger, reconciliation, concurrency |
| Cart/Checkout | Cart, checkout, confirmation | n/a | Server-side pricing, idempotency, snapshots |
| Orders | History, details, tracking, cancel | Full lifecycle, search, refund | State machine, audit trail, ownership checks |
| Payments | Choose method, proof upload, pay online | Verify, reconcile, refund | Webhooks, idempotency, no card data stored |
| Delivery | Tracking page | Zones, charges, riders, couriers | Zone/fee/minimum rules, status history |
| Support/Content | Contact form, FAQ, reviews, policies | Reply, manage FAQ/banners/policies/settings | Verified-purchase reviews, moderation |
| Platform | Auth, accounts | Roles, audit log, reports, settings | RBAC, rate limits, outbox, background jobs |
