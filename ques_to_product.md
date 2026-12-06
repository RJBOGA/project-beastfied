# Questions & Product Spec for Dev — GetBeastfied Kitchen

**Channel:** Dev Team (Lovable / Engineers) ↔ Product Owner  
**Related Docs:**
- [`talk.md`](talk.md) — Shared Dev ↔ PO/Founder thread.
- [`ques_to_founder.md`](ques_to_founder.md) — PO → Founder checklist (what remains on the Founder's plate).
- [`docs/demo-media.md`](docs/demo-media.md) — Founder-approved temporary demo image URLs (internal preview only).

---

## 1. Locked Product Specification (PO Finalized)

All business and design rules below are **confirmed and ready for implementation** on a non-`main` feature branch + PR (never commit feature work directly to `main`):

### A. Brand & Motion Scope (`/` & `/menu` ONLY) — landing page locked December 6, 2026
- **Color Palette:** **Beastified Gym's Black, White, and Gray** palette (`src/styles.css` `.dark` tokens), food photos in natural colors, and **"Get" in the signature red accent** everywhere it appears (`BrandName`).
- **Light mode:** a floating toggle inverts black↔white while "Get" stays red; the choice persists in `localStorage` (`gb-theme`) and the site still opens dark by default.
- **Landing hero (`/`):** **static food photo** (grilled chicken & steak bowl, own CDN asset plus a local fallback). The React Three Fiber 3D bowl was removed at the owner's request — do not reintroduce a 3D hero without a new owner request.
- **Landing motion (locked):** launch intro once per visit, Lenis smooth scrolling scoped to `/`, headline rise-in, red scroll-progress line, kinetic word band, plan-card spotlight, scroll reveals, idle float/zoom, photo parallax, the inline-photo philosophy sentence, and the sticky scroll-driven **rotary plate dial** for signature meals (active bowl larger and brighter; stacked phone layout with the active bowl facing up).
- **Cursor glow:** red pointer glow site-wide for mouse users; on touch devices it lights where the finger lands and follows the drag, fading after release. Disabled for reduced motion.
- **Menu Page (`/menu`):** Keep fast and high-converting — lightweight CSS 3D perspective tilt on meal cards (`perspective(1000px) rotateX/Y`), visual macro ratio bar, structured customization chips, and crisp allergen/dietary pills. **Do NOT mount 40 separate WebGL canvases.**
- **Strict Exclusion:** Cart, Checkout, About/Policy, `/auth`, and `/admin` must have **zero 3D and zero decorative animations**.

### B. Curated Demo Menu (8–10 Showcase Items)
- The 40 imported ProteinHouse rows are **unfinalized mock data**. Trim/unpublish the noisy rows down to **8–10 clean showcase items** across 4–5 categories (*Bowls*, *Burgers*, *Breakfast*, *Meal Prep / BYO*, *Sides*) for demo & testing.
- Populate demo visuals using [`docs/demo-media.md`](docs/demo-media.md) (flagging them clearly as temporary demo assets to replace before public launch).
- Fix pricing/macro clarity:
  - **BYO Single Meat (`Build It` / `Build Your Omelette`):** **`$11.99`** base price (`From $11.99`), `6 oz` cooked meat standard.
  - **Extra Protein (`6 oz` cooked):** Chicken **`+$4.00`**, Steak **`+$5.00`**, Pork **`+$5.00`**, Vegan placeholder **`+$4.00`**.
  - **Day / Week Plans:** Label macro totals clearly as **`per day`** on cards (derived from selected meals/calculator once ingredient nutrition is supplied; unknown values remain `—`).

### C. Store Operations, Tax & Checkout Defaults
- **Hours:** **`8:00 AM – 9:00 PM`**, Mon–Sun launch default (stored in `store_settings.weekly_hours`).
- **Same-Day Single-Meal Lead Time:** **`30 minutes`** (`store_settings.single_lead_minutes = 30`).
- **Pickup Slots & Capacity:** **`30-minute`** pickup windows, default **`10` orders/window** (`store_settings.pickup_capacity = 10`).
- **Day & Week Plan Cutoffs:** **`24 hours`** for Day Plans, **`48 hours`** for Week Plans (`store_settings.day_lead_hours = 24`, `week_lead_hours = 48`).
- **Order Instructions Field:** Add an **Order Instructions** input at checkout so Day/Week customers can specify **one-time pickup vs. daily pickups** (plus kitchen prep notes).
- **Sales Tax:** **`8%`** (`store_settings.tax_basis_points = 800`), added at checkout on top of menu prices.
- **Cancellation & Missed Pickup Copy:** Cancelled orders → **full refund**; missed pickups → **reach out to the store for store credit**.
- **In-Store TV Opt-In:** Checkout checkbox (*"Show my first name on the in-store TV"*), **checked by default**.

---

## 2. QA Bug & UX Backlog Assigned to Dev (`/` & `/menu`)

Observed during Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`) testing:

1. **Asset Loading Portability (`/` & `/menu`):** `/__l5e/assets-v1/...` in `src/assets/*.asset.json` returns `404` outside Lovable's CDN proxy. Keep Lovable compatibility while ensuring `beastified-logo.jpg`, hero, and band/card images resolve cleanly locally and in Cloudflare builds (e.g., `docs/demo-media.md` / `public/` fallback).
2. **Mobile `/` Horizontal Overflow:** Fix broken/long alt text overflow (`524.67px` inside `390px` viewport) and wrap media cleanly.
3. **Broken Google Maps Embed (`#visit`):** `PLACES_GET_PLACE: PERMISSION_DENIED` renders an empty box — replace with a styled dark location card + deep links (*Open in Google Maps* / *Apple Maps*) or a valid static/Leaflet map.
4. **Mobile Header Nav (`/`):** Add a mobile menu/drawer for the 5 hidden links (`Menu`, `Plans`, `How it works`, `In store`, `Visit`).
5. **Visit Section Icon (`/`):** Replace `<Phone />` on `"Pickup only, no delivery"` with a pickup/bag/storefront icon.
6. **Allergen & Dietary Visibility (`/menu`):**
   - Render `dietary_tags` badges on both meal cards and detail modals.
   - Surface **`Contains Nuts`** prominently as a warning badge and filter option (specifically check *PH Loaded Pancakes*, whose base description omits nuts).
   - Tag naturally GF/Vegan showcase sides (`Gluten-Free`, `Vegan`) so dietary filtering doesn't return `0` items.
7. **Modal Sticky Header, Touch Targets & Focus (`/menu`):**
   - Make modal header + Close (`X`) sticky on mobile (`390×844`) so it doesn't scroll out of view.
   - Increase Close (`X`) touch target from `16×16px` to at least `40–44px`.
   - Restore focus to the triggering `View <Meal>` button when closed via `Escape`.
   - Change category filter container from plain `<div>` to `<nav>` or `role="group"`.

---

## 3. Open Technical / Dev Questions for PO

*(Dev / Lovable: add any implementation blockers, schema questions, or model-sourcing questions below.)*

1. **3D Bowl Asset Choice:** While waiting for an owner-supplied or licensed `.glb` realistic food bowl, should Dev scaffold the `ClientOnly` R3F v9 stage with a studio-lit high-res photo fallback or a licensed CC0/commercial bowl `.glb`? *(PO Answer: Use a clean licensed/royalty-free `.glb` realistic bowl if available for immediate demo; otherwise keep the `ClientOnly` R3F stage wired with lighting/controls and fall back cleanly to the `FRONT-SLIDE` photo in `docs/demo-media.md` until the `.glb` is dropped in.)**Closed December 6, 2026:** the owner removed the 3D bowl from the landing page; the hero is a static food photo and no `.glb` is needed.
2. **Nutrition Calculator Scope (`talk.md` Q7 & Q9):** Given `6 oz` cooked meat standard (`$4` Chicken / `$5` Steak / `$5` Pork / `$4` Vegan placeholder), Dev needs verified per-6oz nutrition rows in DB before enabling live macro recalculation at checkout. Until kitchen supplies those numbers, keep base macros truthful (`—` when unknown) and display `per day` labels on Day/Week cards.
