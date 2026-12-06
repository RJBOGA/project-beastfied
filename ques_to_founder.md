# Questions & Decisions for Founder — GetBeastfied Kitchen

**Channel:** Product Owner → Founder / Owner (`RJBOGA`)  
**Companion Docs:**
- [`talk.md`](talk.md) — Dev ↔ PO/Founder working log (keeps full history).
- [`ques_to_product.md`](ques_to_product.md) — Dev ↔ PO technical & product specification.
- [`docs/demo-media.md`](docs/demo-media.md) — Temporary demo image URLs (internal preview only).

---

## 1. What Is Still On Your Plate (Founder Action Items Only)

Everything else has been finalized by the Product Owner and handed off to Dev in `ques_to_product.md`. **Only these 4 items remain on your plate:**

1. **Test `/admin` Editing Once (`[x]` Account Created):**
   - Since you've signed up and added your `admin` role in `user_roles`, sign in at `/auth` → `/admin` and verify creating/editing one test meal saves cleanly.
2. **Final Menu & Real Photography Before Public Launch:**
   - For now, Dev will trim the 40 noisy ProteinHouse rows to **8–10 clean demo items** and use your temporary URLs in `docs/demo-media.md` for demo/preview only.
   - **Your action before go-live:** Supply **real owned GetBeastfied meal photos** (to replace all third-party demo URLs) and finalize the real launch menu items/prices.
3. **Kitchen Nutrition & Allergen Sign-Off (Before Paid Launch):**
   - Have your nutrition team confirm the base macros, allergen tags (`Contains Nuts`, `Gluten-Free`, `Vegan`), and exact cooked-ingredient macros (`6 oz` Chicken, Steak, Pork, plus your final Vegan protein when chosen) so the live nutrition calculator is accurate.
4. **Confirm Launch Store Hours/Days (`8 AM – 9 PM`):**
   - PO locked **Mon–Sun (`8 AM – 9 PM`)** as the launch default; tell me only if you are closed on any specific day (e.g., Sundays) or if your weekend hours differ.

---

## 2. Finalized & Locked by PO (No Action Needed From You)

All previously open product, UX, 3D, and policy questions are now **resolved and locked** into `ques_to_product.md`:

| Topic | Finalized Rule |
|---|---|
| **Brand Palette & Look** | **Black, White, and Gray** (matching Beastified Gym) with natural-color food photography & 3D bowl. |
| **3D & Motion Scope** | **Landing (`/`) and Menu (`/menu`) ONLY:** realistic 3D food bowl hero on `/` (via `.agents/skills/threejs-scene` + R3F v9), lightweight CSS 3D tilt cards & clean macro bars on `/menu`. **Cart, Checkout, About, and Admin stay zero-3D and instant.** |
| **Demo Catalog Scope** | Curated **8–10 clean showcase items** (replacing the 40 incomplete mock rows) + demo photos from `docs/demo-media.md`. |
| **Same-Day Lead Time** | **30 minutes** during open pickup hours (`8 AM – 9 PM`). |
| **Pickup Windows & Capacity** | **30-minute windows**, **10 orders per window** default (adjustable in `store_settings`). |
| **Day & Week Plans** | **24h** notice for Day Plans, **48h** notice for Week Plans; **single or daily pickup** selected via an **Order Instructions** box; macros labeled **per day**. |
| **BYO & Extra Proteins** | Single-meat BYO = **`$11.99`** (`6 oz` cooked meat); extra `6 oz` portions: **Chicken `$4`**, **Steak `$5`**, **Pork `$5`**, **Vegan placeholder `$4`**. |
| **Sales Tax** | **`8%`** (`tax_basis_points = 800`), added at checkout on top of listed prices. |
| **Cancellations & Missed Pickups** | **Full refund** on cancellations; customer **reaches out to the store for store credit** on missed pickups. |
| **In-Store TV Shoutouts** | First-name opt-in checkbox at checkout, **checked by default**. |

---

## 3. Summary of User-Side QA Issues Sent to Dev (`/` & `/menu`)

Our desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`) user-side audit caught and queued these fixes for Dev (leaving `/auth` and `/admin` untouched):
- **Broken local images & mobile overflow:** `/__l5e/assets-v1/...` fails locally (`404`) and caused `524.67px` horizontal overflow on mobile `/`.
- **Broken Google Maps embed (`#visit`):** `PLACES_GET_PLACE: PERMISSION_DENIED` renders an empty rectangle.
- **Mobile navigation & icons:** `/` hides all 5 nav links on mobile without a drawer; `"Pickup only"` shows a phone icon.
- **Allergen safety & `/menu` polish:** `Contains Nuts` is never shown on cards/modals (including *PH Loaded Pancakes*, whose description doesn't mention nuts), `Sides` aren't tagged `Gluten-Free`/`Vegan`, `$6.00 base` on *Meal Prep* is misleading, and mobile modals scroll the `16×16px` Close (`X`) button out of view without restoring focus on `Escape`.

---

## 4. Homepage Change Requests (tracked one-by-one)

| # | Request | Status |
|---|---|---|
| 1 | Replace the landing hero bowl photo (`hero_bowl.jpg`) — first with the salmon/rice/zucchini/avocado bowl, then "actually use this" with the grilled chicken & steak bowl. | **Done** — the hero now shows the grilled chicken and steak bowl with broccoli and asparagus, hosted as our own CDN asset (`hero_bowl.jpg`, 1200×1200) with a local `public/images/hero_bowl.jpg` fallback; both earlier photos were removed from the CDN. Note: the URLs you sent were 300×300 thumbnails, so I pulled the same photos at 1200×1200 to keep the hero sharp. |

| 2 | Use the uploaded portrait photo (four glass meal-prep containers with chicken skewers), converted to landscape. | **Reverted** — you asked to undo this one step, so the hero is back to the grilled chicken and steak bowl. The landscape crop is gone from the CDN; I still have the file, so it can be put back on request. |
| 3 | Replace the photo beside "Getting to the gym is half the journey" with the attached meal-prep photo, rotated 90° into landscape. | **Done** — the full photo is rotated 90° clockwise to 1920×1280, with all four containers retained. It is hosted as our own CDN asset (`gym_journey_meal_prep.jpg`) with a local fallback; the hero photo is unchanged. |

*Next homepage requests go in this table as they arrive.*

| 3 | Homepage scroll/idle animations + new "Fuel lineup" scrolling menu section | Done |
| 4 | Extra motion: headline rise-in, red scroll progress bar, PROTEIN/MACROS/FUEL word band, red spotlight on plan cards (all earlier animations kept) | Done |
| 5 | Ideas from reference sites: launch intro (lion logo + name, curtain wipe, once per visit), smooth scrolling, photo parallax, "Our philosophy" sentence with photos inside the words | Done |

| 6 | Signature meals slider (01–04 / 04) on homepage, inspired by manatelugintiruchulu.in | Done |
| 7 | Signature meals turned into a rotating plate dial that turns one notch per meal as you scroll | Done |
| 8 | Highlighted bowl on the dial made larger (1.3x) | Done |
| 9 | Zoomed into bowl photos on the dial to crop the white background | Done |
| 10 | Removed the 3D bowl from the landing hero; the hero is now a static bowl photo | **Done** |
| 11 | "Get" in a bold signature red everywhere the word appears | **Done** |
| 12 | Light mode: black↔white invert with "Get" unchanged, remembered per visitor | **Done** |
| 13 | Cursor glow on every page, plus a touch glow that follows the finger on phones | **Done** |
| 14 | Rotary dial made phone-friendly: meal text on top, active bowl facing up | **Done** |

---

## 5. Landing Page Locked — December 6, 2026

You approved the landing page as it stands. Dev will not change it further unless you ask.

**Still on your plate for the landing page:**
- [ ] **Scroll the dial on a real phone** — the phone layout was checked in a simulated phone only.
- [ ] **Glance at light mode** on the menu, sign-in and admin pages — only the home page was reviewed in light mode.
- [ ] **Change the temporary admin password** (`Test@1234`) before any public launch.
- [ ] **Review and merge PR #1**: https://github.com/RJBOGA/project-beastfied/pull/1 — the current code is on the `landing-locked` branch, every file verified against the local copy. Note the repo is public; `.env` there holds only the Supabase publishable key.
