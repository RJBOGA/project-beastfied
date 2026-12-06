# project-beastified — GetBeastfied

Food & protein wing of [Beastified Gym](https://beastifiedgym.com/). Built with TanStack Start, Tailwind and Supabase.

## Status

- [x] Phase 1a: monochrome design system + landing page — **locked December 6, 2026** (static hero photo, scroll/idle motion, signature-meals rotary dial, light mode, site-wide cursor glow)
- [x] Menu foundation: 40 imported items retained; 10 curated demo items across five public categories
- [x] Public menu: search, category/dietary/allergen filters, sorting, macro ratios and accessible meal details
- [x] Approved store defaults: daily 8 AM–9 PM hours, 30-minute single-meal notice, 24/48-hour plan notice and 8% tax
- [~] Kitchen sign-in and meal editor: admin assignment/sign-in checked; save/read-back remains to be rechecked
- [ ] Phase 2: exact customization, day/week builder, cart, guest checkout and Stripe test payments — needs verified ingredient nutrition
- [ ] Remaining admin: category/modifier/photo management, orders, kitchen prep, settings, staff
- [ ] Phase 4: in-store TV screen (live board, celebrations, ready call-out, idle stats & milestones)
- [ ] Phase 5: reports, polish, owned food photography, publish

See [NEXT_STEPS.md](NEXT_STEPS.md) for verified checklist progress and [the workbook review](docs/reference/menu-review.md) for source-data gaps and admin setup.

### Latest verified milestone — December 6, 2026 (evening): landing page locked

The owner reviewed the landing page and approved it as it stands. Further landing-page changes need a new owner request.

- **Look:** Beastified black/white/gray with "Get" in signature red everywhere (`BrandName`), Anton headlines over Inter body, food kept naturally colored.
- **Hero:** static grilled chicken & steak bowl photo (own CDN asset with a local fallback). The 3D bowl scene was removed at the owner's request.
- **Motion:** once-per-visit lion launch intro, Lenis smooth scrolling scoped to the landing route, headline rise-in, red scroll-progress line, kinetic word band, plan-card spotlight, scroll reveals, idle float/zoom, photo parallax and the "Our philosophy" inline-photo sentence.
- **Signature meals:** sticky scroll-driven rotary plate dial (01–04) where the active bowl turns larger and brighter; phones get a stacked layout with the active bowl facing up.
- **Light mode:** floating toggle inverts black↔white while "Get" stays red, remembered in `localStorage` (`gb-theme`).
- **Cursor glow:** red pointer glow site-wide for mouse users; on touch devices it lights where the finger lands and follows the drag, fading after release. Off for reduced motion.
- **Data safety:** store-settings read access is now limited to the single official settings row instead of two all-readable rules.
- **Still open on the landing page:** light-mode contrast review on menu/auth/admin, a real-phone check of the dial, and owned food photography to replace demo images.
- **Repository:** every step is committed on `main` and reaches Lovable's project repository through the platform sync. The owner's GitHub repo `RJBOGA/project-beastfied` still has only its "Initial commit" on `main` plus a `talk` branch; pushing this code there is pending the owner's answer in `talk.md`.
- Ordering, payments, prep queue, reports and the TV board remain unimplemented.

Each completed milestone is committed for the platform’s repository sync. This does not publish the app or confirm external sync delivery.

---

## GetBeastfied — Product Document & Build Plan

### 1. Product summary
GetBeastfied is the food and protein wing of Beastified Gym. Nutrition professionals offer macro-focused meals for pickup at 8500 W. 151st Street, Overland Park, KS 66223. Customers can order a single meal, a full day of meals or a full week of meal prep, online or at the walk-in, Chipotle-style build-your-own counter.

Goal: make eating for your fitness goals as easy as getting to the gym.

### 2. Users
- Customer (guest or account holder): browses, customizes, orders and pays, then picks up.
- Staff: update order status and see kitchen prep totals.
- Admin (owner): everything staff can do, plus the menu, staff logins and sales reports.
- In-store TV: a screen that shows only order progress and fun stats.

### 3. Decisions so far
- Fulfillment: pickup only, from one location.
- Order types: single meal, day plan and week plan. All are one-time orders; subscriptions come later.
- Timing: single meals need 30 minutes' notice, day plans 24 hours and week plans 48 hours. Customers will specify one pickup or daily pickups in order instructions.
- Accounts: guest checkout is allowed, but name and phone are required. An optional account saves order history.
- Payments: card checkout through Lovable's built-in Stripe, starting in test mode.
- Goal-based meal suggestions: in a later phase.
- Look: Beastified Gym black, white and gray, bold and athletic, using the gym lion logo as-is and keeping food naturally colored.
- Starting menu: owner-approved ProteinHouse workbook retained for admin; ten curated showcase items are public. Approved BYO/protein prices are set; remaining modifier pricing and ingredient nutrition still need review.

### 4. Pages

### 4.1 Landing page (public, works on phone and desktop) — locked December 6, 2026
- Opening section: the lion logo, the headline "Eat like a beast", and buttons for "Order now" and "Build your bowl in store", over a static grilled chicken & steak bowl photo.
- Signature meals: a sticky scroll-driven rotary plate dial (01–04) fed by the live menu, with the active bowl larger and brighter; phones stack the meal text above the plate with the active bowl facing up.
- The fuel lineup: a horizontal marquee of menu categories linking to `/menu`.
- Motion: once-per-visit lion launch intro, smooth scrolling on this page only, headline rise-in, red scroll-progress line, kinetic word band, plan-card spotlight, scroll reveals, idle float/zoom, photo parallax and an "Our philosophy" sentence with photos inside the words.
- Light mode: a floating toggle inverts black↔white and keeps "Get" red; the choice is remembered.
- Cursor glow: a red glow follows the mouse site-wide and lights up under a finger on touch devices.
- Why GetBeastfied: macro-focused meals designed by nutrition professionals, linked to the gym.
- How it works: choose a meal, day or week, then customize, pay and pick up.
- Plans: single meal, day plan and week plan, with truthful per-meal/per-day labels and dashes until verified nutrition can be calculated.
- Featured meals with calories, protein, carbs and fat.
- The walk-in build-your-own counter.
- Our story and the Beastified Gym connection, including nutrition planning.
- Location, hours, map and contact.
- Frequently asked questions and a footer.

### 4.2 Ordering (works on phone and desktop)
- Choose the order type (meal, day or week) and a pickup date and time, respecting the cutoff rules.
- Menu: category tabs, search, and a card for each meal showing photo, price and macros.
- Meal details: customization options with live macro and price totals.
- Day and week builder: fill meal slots for each day, with a running total of macros per day.
- Cart: edit, remove and see subtotal and tax.
- Checkout: name and phone (required), optional email or sign-in, then Stripe payment.
- Confirmation: a celebration animation, an order number and an order tracking page.
- Account (optional): past orders and reordering.

### 4.3 Admin dashboard (staff sign-in)
- Orders: a live list with statuses Received → Preparing → Ready → Picked up.
- Kitchen prep: the number of each meal and component to cook, by date.
- Menu manager: categories, meals, prices, photos, macros and customization groups, with available/sold-out toggles.
- Settings: hours, cutoff rules and pickup time slots.
- Staff: invite staff and assign the admin or staff role.
- Reports: sales by day, week and item, plus total protein sold.

### 4.4 In-store TV screen (full screen, no sign-in, shows no private data)
- Order board in columns, Preparing and Ready, showing the first name and order number only.
- A full-screen celebration when a new order arrives, with a "Get fit, {name}!" cheer.
- An animated "Ready for pickup" call-out.
- A screensaver loop with today's orders, protein sold (lbs), meals served and the top meal.
- Idle mode: after a few minutes with no new orders, the screen rotates through fun slides:
  - Daily and weekly stats: orders, protein sold, meals served, top meals of the week, and the busiest hour.
  - Store milestones: a full-screen celebration each time total orders hit a multiple of 100 (for example "1,000th order!") or protein sold passes a round number.
  - Customer milestones: shoutouts by first name for a 10th, 25th or 50th order (account holders only, and only with their consent).
  - Fun facts and challenges: "Today we served X lbs of chicken", "That's as heavy as Y", and gym-style motivation quotes.
- A new order or a "Ready for pickup" update always interrupts idle mode right away.

### 5. Build phases
1. Foundation: design system, landing page, database, menu loaded from the spreadsheet.
2. Ordering: menu, customization, day and week builder, cart, guest checkout and Stripe test payments.
3. Admin: sign-in and roles, menu manager, orders, kitchen prep and settings.
4. TV screen: live order board, animations and screensaver stats.
5. Reports and polish, then publish.
6. Later: subscriptions, goal-based suggestions, loyalty and links to gym membership.

### Technical details
- Stack: TanStack Start (React and TypeScript), Tailwind design tokens, shadcn UI, and React Three Fiber v9 + Drei v10 for the single landing-page food scene.
- Backend: the connected Supabase project. It provides Postgres, Supabase Auth for staff and customer accounts, Storage for meal photos and Realtime for live orders and the TV screen.
- Payments: Lovable built-in Stripe, with a checkout session and a webhook that marks the order as paid.
- Implemented tables: categories, menu_items, per-meal modifier_groups, modifier_options, store_settings, and user_roles (app_role: admin or staff). Orders, order_items, order_item_modifiers and customer profiles remain planned.
- Security: menu is public to read; orders are private to the customer or to staff. The TV reads from a limited view that shows only first name, order number and status. Every public table gets GRANTs and row-level security, and roles are checked through has_role().
- Server functions: pricing and macro totals are recalculated on the server at checkout, and cutoff rules are checked there too.
- TV milestones are counted on the server from orders (store totals, plus each customer's order count) and are shown once per milestone.
- Tests: pricing and macro totals, the 30-minute single-meal and 24/48-hour plan cutoffs, allergen filtering, and required name/phone for guest orders.

### Open items
- Exact remaining modifier prices and verified ingredient nutrition: needed for checkout; source notes and price ranges are retained.
- Owned GetBeastfied food photography to replace every temporary demo image.
- Signed-in admin save/read-back verification.
- Checkout order instructions, one-time/daily plan pickup selection and Stripe test setup.

## Development

```sh
bun install
bun run dev
```
