# GetBeastfied Kitchen — Next Steps

Living implementation checklist. Keep it updated as features are implemented and verified. Mark an item complete only after it works in the target environment and its acceptance checks pass.

Status: [ ] not started · [x] implemented and verified · [~] in progress / not fully verified

## 0. Product and brand alignment

- [x] Confirm the official Beastified Gym logo asset and approved usage; use the supplied logo as-is.
- [x] Apply the finalized Beastified Gym black, white and gray palette while preserving natural food colors.
- [x] Define semantic tokens for primary, secondary, accent, background, surface, text, muted text, border, and focus states.
- [x] Align typography, button shapes, heading treatment, photography, icon style, and motion with the approved bold athletic identity.
- [ ] Keep GetBeastfied recognizable as the gym's nutrition/food extension while making food photography and menu content the visual focus.
- [ ] Check contrast for body text, buttons, badges, form controls, and focus indicators in both dark and light modes (WCAG AA target).
- [x] Verify desktop, tablet, and mobile layouts after brand changes.
- [x] Ship the approved landing-page motion set: launch intro once per visit, smooth scrolling scoped to the landing route, headline rise-in, scroll-progress line, kinetic word band, plan-card spotlight, scroll reveals, idle float/zoom, photo parallax, and the inline-photo philosophy sentence.
- [x] Add the signature-meals rotary plate dial with a dedicated phone layout (meal text on top, active bowl facing up).
- [x] Add light mode with a persistent toggle while "Get" keeps its accent color.
- [x] Add a site-wide pointer glow with touch support and a reduced-motion opt-out.
- [x] Lock the landing page after owner review on December 6, 2026; further changes need a new owner request.
- [ ] Capture before/after screenshots and obtain owner approval.
- [ ] Replace demo food photography with owned GetBeastfied photos before public launch.

### Brand acceptance criteria
- [x] GetBeastfied palette values are approved: Beastified black, white and gray.
- [ ] Semantic color tokens are consistent across landing, ordering, admin, and TV views.
- [ ] Logo remains legible and correctly proportioned on light/dark surfaces.
- [ ] Interactive states and text meet contrast requirements.

## 1. Architecture and technical foundation

### Recommended architecture
Customer browser (TanStack Start / React)
→ Public landing page, menu, ordering flow, cart, checkout UI
→ Server-side application layer:
- Menu and availability reads
- Server-side price and macro calculation
- Pickup slot and cutoff validation
- Order creation and status transitions
- Stripe Checkout session creation
- Verified Stripe webhook handling
→ Supabase:
- Postgres and migrations
- Auth (staff; optional customer accounts)
- Row Level Security and role checks
- Storage (meal images)
- Realtime (staff board / kitchen TV)
→ Staff/admin UI and kitchen TV display

### Architecture checklist
- [x] Keep privileged Supabase credentials on the server; current menu code does not use the service-role client.
- [x] Create versioned SQL migrations for menu schema, indexes, constraints, grants, and RLS policies.
- [~] Add server-side validation for every write and business-critical operation; meal mutations validate input, roles and concurrent edits. Checkout remains unimplemented.
- [ ] Recalculate prices, modifiers, taxes, and macro totals on the server; never trust client-submitted totals.
- [ ] Validate pickup date/time, store hours, lead times, order capacity, and cutoff rules on the server.
- [ ] Verify Stripe webhook signatures and make webhook processing idempotent.
- [ ] Define explicit order states and permitted transitions.
- [ ] Restrict kitchen TV data to minimum public-safe fields (e.g. first name, order number, status).
- [ ] Add structured error handling, logging, and operational monitoring.

### Suggested data model
- [x] categories
- [x] menu_items (price, macros, photo, publication/sold-out state)
- [x] modifier_groups and modifier_options, with a per-meal group association; option rows await exact source data
- [ ] orders (guest/customer details, pickup slot, status, payment state, totals)
- [ ] order_items and order_item_modifiers (snapshot names/prices/macros at purchase time)
- [~] user_roles (admin/staff) implemented; customer profiles not implemented
- [x] store_settings (daily 8 AM–9 PM hours, 30-minute single-meal lead, 24/48-hour plan leads, capacity 10 and 8% tax); ordering remains disabled
- [ ] Add constraints and indexes for order lookup, availability, and reporting.

## 2. Implementation order

### Phase 1 — Foundation and real menu
- [x] Confirm menu and customization spreadsheet with the owner; approved as starting menu on December 6, 2026.
- [x] Confirm store hours, 30-minute pickup windows, capacity 10, 8% tax and 30-minute/24-hour/48-hour cutoff policies.
- [x] Apply the approved monochrome GetBeastfied brand tokens and shared UI components.
- [x] Implement the menu/settings/roles Supabase schema through migrations.
- [~] Configure and test RLS policies and role-based access; anonymous reads/blocked writes checked, signed-in role cases still need verification.
- [~] Retain all 40 imported items for admin; ten curated demo meals are published across five categories. Exact remaining modifiers and nutrition verification stay open.
- [x] Add founder-approved temporary demo imagery and local fallbacks; owned food photography remains open.
- [~] Add automated tests for menu filtering and missing nutrition; live anonymous access checks passed, signed-in availability changes await verification.

Exit criteria: menu data is loaded, publicly readable as intended, and unauthorized writes are blocked.

### Phase 2 — Customer ordering and payments
- [x] Build menu browsing, categories, search, dietary filtering, price/protein sorting and item details.
- [ ] Build modifier selection with live price/macro previews.
- [ ] Build single-meal cart.
- [ ] Build day-plan and week-plan builders.
- [~] Guest name/phone validation implemented and tested; checkout itself not implemented.
- [~] Single-meal 30-minute and day/week 24/48-hour lead-time helpers implemented and boundary-tested; pickup selection/hours/capacity and order integration remain open.
- [ ] Create orders server-side using authoritative menu prices and macro values.
- [ ] Integrate Stripe Checkout in test mode.
- [ ] Implement verified, idempotent payment webhooks.
- [ ] Add order confirmation, order number, and customer-safe order status page.
- [ ] Add optional customer account and order history after guest checkout works.

Exit criteria: a customer can place a valid test order, pay in Stripe test mode, receive confirmation, and see accurate order status.

### Phase 3 — Staff and admin operations
- [~] Implement staff sign-in; signed-out gate verified, actual signed-in journey awaits external Supabase session.
- [~] Implement admin/staff role checks on server and in database policies; first admin role assignment and live signed-in verification remain open.
- [ ] Build order queue with filters by pickup date/time and status.
- [ ] Implement allowed order status transitions: Received → Preparing → Ready → Picked up.
- [~] Meal management implemented (create/edit, category assignment, prices, macros, tags, notes, publication, sold-out); signed-in save/read-back, category/modifier/photo managers remain open.
- [ ] Build store settings for hours, lead times, pickup slots, and capacity.
- [ ] Add staff management with least-privilege roles.
- [ ] Build kitchen prep summaries by item and pickup window.
- [ ] Add audit trail for sensitive admin actions.

Exit criteria: staff can reliably process orders and admins can manage menu/settings without direct database access.

### Phase 4 — Kitchen TV display
- [ ] Build a dedicated full-screen TV route.
- [ ] Show only approved customer/order fields.
- [ ] Subscribe to order changes through Supabase Realtime with reconnect handling.
- [ ] Display Preparing and Ready orders clearly from a distance.
- [ ] Add new-order and ready-for-pickup announcements.
- [ ] Add idle slides and operational stats only after the core board is reliable.
- [ ] Test long-running display behavior, reconnects, stale data, and screen sizes.

Exit criteria: the TV stays current through order updates and never exposes private customer/payment information.

### Phase 5 — Reporting, quality, and launch
- [ ] Add sales reports by day, week, and menu item.
- [ ] Add operational metrics (orders, meals, protein sold) with defined calculations.
- [ ] Add tests for pricing, modifiers, macros, cutoff rules, pickup capacity, guest checkout, permissions, and webhook retries.
- [ ] Add end-to-end tests for customer order and staff fulfillment journeys.
- [ ] Test keyboard navigation, screen-reader labels, focus states, and color contrast.
- [ ] Test mobile, tablet, desktop, and TV layouts.
- [ ] Verify legal pages, refund/cancellation policy, contact details, and tax settings with the owner.
- [ ] Run production build and deployment smoke tests.
- [ ] Configure production environment variables and Stripe live-mode only after test acceptance.
- [ ] Complete owner acceptance testing and launch checklist.

Exit criteria: critical customer, payment, staff, security, and accessibility flows pass in the production-like environment.

## 3. Definition of done for every feature

- [ ] Requirements and acceptance criteria are documented.
- [ ] Loading, empty, success, and error states are handled.
- [ ] Authorization and server-side validation are tested where applicable.
- [ ] Automated tests are added or updated.
- [ ] Responsive and accessibility checks are completed.
- [ ] Documentation and this checklist are updated.
- [ ] Feature is verified in the target environment before its checkbox is marked complete.

## 4. Decisions and blockers

- Starting menu approved and loaded: [workbook](docs/reference/proteinhouse_overland_park_menu.xlsx). See [review](docs/reference/menu-review.md).
- Exact remaining modifier prices and ingredient-level nutrition: missing from workbook; do not infer from price ranges or base meal macros. Approved BYO and 6 oz extra-protein prices are applied.
- Store settings: daily 8 AM–9 PM, 30-minute pickup windows, capacity 10, 8% tax and 30-minute/24-hour/48-hour lead times are configured.
- Admin access: the owner admin account is assigned and sign-in was checked previously; signed-in save/read-back still needs verification.
- Brand palette: finalized Beastified black, white and gray is applied; food photography remains naturally colored.
- Food photography: replace every temporary third-party demo image with owned GetBeastfied photos before launch.
- Pre-existing security findings: two warnings on the elevated `rls_auto_enable` event-trigger function, outside this change; separate review remains open.

## 5. Progress log

| Date | Feature / phase | Status | Notes |
|---|---|---|---|
| 2026-12-06 | Initial landing page and design system | Initial MVP | Ordering flow remains future work. |
| 2026-12-06 | Workbook archive and menu foundation | Verified | Original preserved; 40 meals/8 categories loaded; live public read and blocked anonymous writes checked. |
| 2026-12-06 | Public menu | Verified | Categories, search, details, empty/reset, mobile/desktop; no browser errors. |
| 2026-12-06 | Kitchen meal editor | Implemented, not fully verified | Protected sign-in + server-side admin checks; no automatic external Supabase session or admin assignment available. |
| 2026-12-06 | Rules tests | Verified | 15 tests passed; name/phone, 48-hour boundary, filters, missing nutrition, permissions and prices. |
| 2026-12-06 | Merged-spec landing and menu | Verified | Monochrome theme, CC0 3D bowl with fallbacks, mobile navigation, ten-item demo, allergen/details accessibility and store defaults; 16 tests passed. |
