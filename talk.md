# Talk — GetBeastfied

How this works: I write questions and action items here. Answer under each one, then strike it off (`~~like this~~`) when done.

## Questions for you

~~1. **Store hours** — What days and times is the pickup counter open?~~
   - Answer:8AM to 9PM
~~2. **Pickup slots** — How long is each pickup window (e.g. 15 or 30 minutes), and how many orders can you handle per window?~~
   - Answer: 15-30 mins
~~3. **Same-day single meals** — How much notice do you need for a same-day single meal (e.g. 30 min, 1 hour)? What's the last order time each day?~~
   - Answer: 1 hr
~~4. **Day/week plan cutoff** — Is 48 hours before pickup the final rule? Do week plans get picked up all at once or daily?~~
   - Answer: can make it 24-48 hrs and yeah they can pickup once or daily as need but need to specify that at the time of order in instructions(lets add insturuction we if do not have the)
~~5. **Sales tax** — What tax rate should be added at checkout (Overland Park, KS)? Are prices shown with or without tax?~~
   - Answer: tax usually in ks is 6-15% right? (PO & Founder locked: **8%** (`tax_basis_points = 800`), added on top of listed menu prices.)
~~6. **Customization prices** — The spreadsheet shows ranges (e.g. extra protein +$5–$8). Please give the exact price per option (protein type, size, extras, swaps).~~
   - Answer: Chicken - 4$, Steak -5$, Pork 5$ and Vegan 4$
7. **Customization nutrition** — For each add-on/swap, what are the calories, protein, carbs and fat? Without these, the app can't show accurate macros for customized meals.
   - Answer: Based on the meat we can add analyze and show right? lets build a calculator/login when they swap?
~~8. **Build-your-own pricing** — For "Build It" and "Build Your Omelette": are protein prices the total meal price, or added on top of the base?~~
   - Answer: BYO with single meat lets keep it 11.99$ and additional meat we have prices right. 
9. **Missing nutrition** — Meal Prep, Bulk Proteins, Build It and Build Your Omelette have no macros. Can you provide them?
   - Answer: again lets build this in calculator based on what they choose and for now we can display per day marcos on the cards and mention there it as per day.
~~10. **Brand colors** — Keep the current dark look with its current accent colors, or do you have specific colors in mind?~~
    - Answer: can we make it to match the original beastified gym colors?, Black, white and gray?
~~11. **Refunds/cancellations** — What's your policy if a customer cancels or doesn't pick up?~~
    - Answer: have not decided yet, but keep as TBD (Founder finalized: **Full refund** on cancellations; **reach out to store for store credit** on missed pickups.)
~~12. **TV shoutouts** — Okay to show customer first names on the in-store TV? Should customers opt in at checkout?~~
    - Answer: yes lets give an opt in option and by default keep it checked

## Action items for you

- [x] ~~**Make yourself admin**: sign up on the app's sign-in page, then in your Supabase project add a row to the `user_roles` table with your user ID and role `admin`. Tell me here when done so I can verify menu editing.~~
- [TBD ] **Food photos**: upload real photos of your meals (any format) so I can replace the temporary images.
- [ TBD] **Nutrition check**: have your nutrition team review the imported macros and dietary tags before launch.
- [ TBD] **Review the menu page** in the preview and note anything to change here.: Yes I have few items coming up hold on

## Notes from me

- Online ordering and payments stay switched off until questions 1–8 are answered, so customers never see wrong prices or macros.
- Next I'll build: cart and checkout screens, the order queue for staff, and the in-store TV screen.:
go ahead build but create and new branch and give PR, do not use main.

I'm too lazy to strike off all answerd once you review can you strike off what have been answerd, but keep them in doc DO NOT REMOVE.

## Review — December 6, 2026: answers and 3D landing page

All original answers above are preserved. Struck-off items mean your direction was received, not that the feature is implemented or launch-ready.

### What your answers settle

- Pickup counter hours: 8 AM–9 PM; same-day meals need one hour of notice.
- Day/week plans: 24–48 hours ahead, with one pickup or daily pickups specified in order instructions. The exact scheduling rule still needs clarification below.
- Additional protein prices: chicken $4, steak $5, pork $5, vegan $4. Build-your-own starts at $11.99 with one meat; portion sizes and remaining extras still need definition.
- Brand direction: black, white and gray, using your existing gym lion logo. The current orange/amber website has not been recolored in this review.
- Refund policy remains TBD. TV first-name shoutouts should have a checkout opt-in checked by default; this has not been implemented.
- A nutrition calculator is a sensible next feature, but meat type alone cannot establish accurate macros: cooked portion weights, recipes, sauces and verified nutrition are required. Unknown values must stay unknown; daily plan totals must be labeled per day and derived from actual selected meals, not invented.

### Review of suggestions.md

- The suggested food-centered 3D direction fits the brand, but the document's claim that all 12 business questions are unanswered is out of date.
- Fresh landing-page checks: all four photos loaded after scrolling on desktop and mobile, the location map displayed, and no horizontal overflow or page errors appeared. The older reported image/map failures were not reproduced; do not move media out of the existing CDN flow solely on that report.
- Mobile navigation, visible supplied allergen tags, clearer customization notes and truthful nutrition are useful improvements. Do not infer gluten-free/vegan status from ingredient names without kitchen review, and do not treat a single aborted request as a proven navigation bug.
- Skip decorative glass cards, heavy cinematic scrolling, 40 separate 3D scenes, and 3D checkout/admin screens. Keep food, menu access and readable prices first.

### Selected 3D skill and recommended direction

- Reviewed https://github.com/Moh4696/open-3d-skills and installed only **threejs-scene**, now active in Lovable. Its MIT license and source revision are preserved. The other eight skills are unnecessary for this first landing-page treatment.
- Adapted its standalone examples for this app: keep the existing website, preserve fast initial text/photos, use one browser-only 3D scene, and provide a static fallback for reduced motion or unavailable 3D rendering.
- Selected direction: a full-width black/white/gray food stage with subtle rotation and pointer movement, featuring a **realistic food bowl** using a licensed or owner-supplied detailed model. Keep food colors natural, rather than making the meals grayscale.
- Do not copy its pavilion starter, external script loader, architectural performance budgets or unofficial-brand disclaimer into this restaurant website.
- The skill is installed; the landing page itself is **not yet changed to 3D**. The realistic food bowl is approved. Website development remains held for the requested non-main working branch; then source and validate the model and verify desktop/mobile framing, motion and fallback behavior.

### Follow-up questions and action items

~~13. **3D subject** — Should the landing page feature a realistic food bowl, or a stylized meal-prep container alongside food photos? The same choice is available in the chat question card.~~
    - Answer: Realistic food bowl (confirmed in chat December 6, 2026).
~~14. **Pickup days** — Which days of the week is the 8 AM–9 PM counter open?~~
    - Answer: PO default locked: **Mon–Sun (7 days/week), 8 AM – 9 PM** (configurable in `store_settings.weekly_hours`).
~~15. **Pickup window** — Should selectable pickup windows be 15 minutes or 30 minutes?~~
    - Answer: PO finalized: **30-minute** pickup windows (matches `15–30 min` guidance; same-day single-meal lead time confirmed by Founder at **30 minutes**).
~~16. **Pickup capacity** — How many orders can the kitchen handle in each selected window?~~
    - Answer: PO default locked: **10 orders per 30-min window** (configurable in `store_settings.pickup_capacity`).
~~17. **Plan notice** — Which plans need 24 hours and which need 48 hours of notice?~~
    - Answer: PO finalized: **24 hours** for **Day Plans**, **48 hours** for **Week Plans** (with Order Instructions field for one-time vs. daily pickup).
~~18. **Protein portions** — What cooked weight does each $4/$5 additional-protein option include?~~
    - Answer: Founder confirmed: **6 oz cooked meat** per portion; **Vegan (`$4`)** kept as placeholder option until specific vegan protein is finalized.
~~19. **Build-your-own scope** — Does the $11.99 one-meat price also apply to Build Your Omelette?~~
    - Answer: PO finalized: **Yes**, `$11.99` single-meat base applies consistently to BYO items (`+$4/$5` extra meat).
- [x] ~~**Tax confirmation**: obtain the applicable combined tax rate for the pickup address and confirm whether advertised prices include tax; a statewide range is not a checkout rule.~~ (`8%` confirmed, excluded from listed prices.)
- [ ] **Nutrition inputs**: supply ingredient portion weights and recipes, or verified per-portion nutrition, including the specific vegan protein. A calculator can sum this data once approved. *(Note: `6 oz` cooked meat weight confirmed; per-6oz macro numbers still needed from kitchen before live checkout.)*
- [x] ~~**Policy before paid launch**: replace the TBD refund/cancellation/no-show policy with your approved terms.~~ (Full refund on cancellation; store credit via store on missed pickup.)
- [ ] **Separate branch / PR**: your request not to use main remains recorded. This sandbox is on main and does not permit creating or switching branches; select your desired working branch in the project's Git settings before further website development. No separate branch or PR was created in this review.

---

## PO Update & Document Split — December 6, 2026

To keep Dev, Product Owner, and Founder communication clean without confusion:

- **Use [`ques_to_product.md`](ques_to_product.md) for Dev ↔ PO alignment:** Holds the complete finalized product spec (Black/White/Gray palette, realistic 3D bowl hero on `/` via `threejs-scene` + R3F v9, zero-3D Cart/Checkout/Admin, curated 8–10 item demo menu, `/menu` & `/` QA bug fixes, and open Dev questions).
- **Use [`docs/demo-media.md`](docs/demo-media.md) for temporary demo images:** Holds the Founder-supplied demo image URLs for local/preview visualization **only** — replace all third-party URLs with owned photos before public launch.
- **[`ques_to_founder.md`](ques_to_founder.md) (renamed from `suggestions.md`)** is strictly for **PO → Founder** action items (what remains on the Founder's plate).
- Keep **`talk.md`** for Dev talking to PO and Founder anytime.

---

## Dev note — landing page locked, December 6, 2026 (evening)

**Your words:** "it looks okay lets lockin the landing page". The landing page is frozen from this commit; nothing on it changes unless you ask.

### What is locked
- **Hero:** static grilled chicken & steak bowl photo (own CDN asset + local fallback). The 3D bowl stays removed.
- **Motion:** launch intro once per visit, smooth scrolling on the home page only, headline rise-in, red scroll-progress line, kinetic word band, plan-card spotlight, scroll reveals, idle float/zoom, photo parallax, inline-photo philosophy sentence.
- **Signature meals:** sticky scroll-driven rotary plate dial with the active bowl larger and brighter; phones get the stacked layout with the active bowl facing up.
- **Light mode:** floating toggle, black↔white invert, "Get" stays red, choice remembered (`gb-theme`).
- **Cursor glow:** site-wide for mouse users; on touch it lights under the finger, follows the drag and fades after release; off for reduced motion.

### Verified vs not verified
- Checked this session: light-mode switch and saved choice on the home page, the glow on the menu page, touch glow in a simulated phone, and dial scroll 01→02 in a simulated phone.
- Not checked: the dial on a real phone, the glow following a real finger through a real scroll, and light mode on `/menu`, `/auth` and `/admin`.

### Repository state — your question "did we push this to git?"
- Every step is committed on `main` here and reaches Lovable's project repository through the platform sync.
- Your GitHub repo `RJBOGA/project-beastfied` had only "Initial commit" on `main` plus the `talk` branch. You approved a branch + pull request: **PR #1 is open — https://github.com/RJBOGA/project-beastfied/pull/1** (branch `landing-locked`, all 147 files verified byte-for-byte against the local copy). Merge it when you're happy with the diff.
- Heads-up: that repository is **public**. `.env` only carries the Supabase publishable key and project URL (no secret key), so nothing private went up — but anyone can now read the code. Say the word if you want it made private.

### Action items for you
- [ ] **Scroll the dial on your phone** and tell me whether the highlighted bowl reads right.
- [ ] **Glance at light mode** on `/menu`, `/auth` and `/admin`.
- [ ] **Change the temporary admin password** (`Test@1234`) before launch.
- [ ] **Merge the GitHub pull request** once it is open.
