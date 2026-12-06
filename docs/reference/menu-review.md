# Starting-menu workbook review

## Source and approval

- Original file: `docs/reference/proteinhouse_overland_park_menu.xlsx` (archived byte-for-byte).
- Source restaurant: ProteinHouse Overland Park; the workbook cites its online pickup menu.
- Owner approved using this menu as the initial GetBeastfied menu on December 6, 2026, with later changes through admin.
- Sheets: Category Summary, Full Menu, Customizations.
- Imported: 40 meals across 8 categories. Names, base prices, ingredient descriptions, dietary tags, nutrition and required/optional customization notes originate in Full Menu.
- Ratings and unavailable image URLs were not imported. Scraped trailing `'.` was removed from side names. The original file remains unchanged.
- ProteinHouse’s three-hour meal-prep instruction was omitted because it conflicts with GetBeastfied’s approved lead times.

## Current public demo curation

The merged product spec designates the imported rows as unfinalized demo data. Ten published showcase meals now appear across five active categories:

| Category | Published meals |
|---|---|
| Meal Prep | Meal Prep |
| Bowls | Build It, Cajun BBQ, Plant Power Bowl (Spicy) |
| Burgers | Muscle Builder |
| Breakfast | Muscle Boy, Build Your Omelette, PH Loaded Pancakes |
| Sides | Sweet Potato Rounds, Cucumber Salad |

- The other 30 imported meals remain in the database for admin management but are unpublished. Salads, Wraps and Pancakes are inactive as public categories; PH Loaded Pancakes is categorized under Breakfast for the demo.
- Build It and Build Your Omelette start at **$11.99** with one **6 oz cooked** protein. Additional 6 oz portions are chicken **+$4**, steak **+$5**, pork **+$5** and vegan placeholder **+$4**.
- PH Loaded Pancakes carries a prominent **Contains Nuts** warning. Both showcase sides carry Vegan and Gluten-Free tags as directed by the merged product spec; kitchen review is still required before launch.
- Demo photos come only from the founder-supplied `docs/demo-media.md` list. They are illustrative, not photos of the named GetBeastfied dishes, and must be replaced with owned photography before public launch.
- Missing nutrition remains null and appears as a dash. Day/week plan totals are labeled **per day** and will come from selected meals only after verified ingredient nutrition exists.

## Approved store settings

- Monday–Sunday, 8:00 AM–9:00 PM.
- Single meals: 30 minutes notice; day plans: 24 hours; week plans: 48 hours.
- Thirty-minute pickup windows, capacity 10 orders per window.
- Tax: 8%, added to listed prices at checkout.
- Ordering remains disabled. No payment, order confirmation or TV order is generated.

## Remaining checkout blockers

1. Many untouched source customizations still contain price ranges rather than exact selectable options.
2. Ingredient-level nutrition for swaps, removals, serving sizes and extras has not been supplied.
3. Nutrition and dietary claims require kitchen review; imported values are not automatically marked verified.
4. Checkout must calculate prices, macros, tax, lead times and slot capacity on the server.

## Editable now

The protected `/admin` meal editor supports names, categories, descriptions, prices, base nutrition, dietary tags, customization notes, publication and sold-out status. It also creates meals. Exact modifier-option management, photo management, category editing and store-settings editing remain future work.

Admin mutations are checked server-side and by database policies. Concurrent edits use the original `updated_at` value to prevent silently overwriting another edit. Saving resets verification flags.

## Access and verification

- Public menu checked with the actual ten published rows: category/search/dietary and Contains Nuts filters, meal details, desktop/mobile overflow, and image loading.
- Meal dialogs have a stationary header, a 44×44 CSS-pixel close control, and restore focus to the triggering View button on Escape.
- The landing hero’s CC0 bowl rendered at desktop, tablet and phone sizes with no page errors or failed requests. Reduced motion shows no canvas, and local image fallbacks work with CDN requests blocked.
- The bowl’s source and CC0 license are recorded in `src/assets/models/CREDITS.md`.
- Sixteen automated tests passed for routing, search/filtering, allergen filtering, missing nutrition, admin-only changes, price validation, guest name/phone and the 30-minute/24-hour/48-hour boundaries.
- Anonymous menu reads and blocked anonymous writes were verified in the earlier foundation milestone. The owner admin account has been assigned and sign-in checked; signed-in save/read-back was not rechecked in this milestone.
- Two pre-existing security warnings concern the project’s `rls_auto_enable` elevated event-trigger function. These were not introduced or changed; they need separate review.
