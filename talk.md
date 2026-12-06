# Talk — GetBeastfied

How this works: I write questions and action items here. Answer under each one, then strike it off (`~~like this~~`) when done.

## Questions for you

1. **Store hours** — What days and times is the pickup counter open?
   - Answer:
2. **Pickup slots** — How long is each pickup window (e.g. 15 or 30 minutes), and how many orders can you handle per window?
   - Answer:
3. **Same-day single meals** — How much notice do you need for a same-day single meal (e.g. 30 min, 1 hour)? What's the last order time each day?
   - Answer:
4. **Day/week plan cutoff** — Is 48 hours before pickup the final rule? Do week plans get picked up all at once or daily?
   - Answer:
5. **Sales tax** — What tax rate should be added at checkout (Overland Park, KS)? Are prices shown with or without tax?
   - Answer:
6. **Customization prices** — The spreadsheet shows ranges (e.g. extra protein +$5–$8). Please give the exact price per option (protein type, size, extras, swaps).
   - Answer:
7. **Customization nutrition** — For each add-on/swap, what are the calories, protein, carbs and fat? Without these, the app can't show accurate macros for customized meals.
   - Answer:
8. **Build-your-own pricing** — For "Build It" and "Build Your Omelette": are protein prices the total meal price, or added on top of the base?
   - Answer:
9. **Missing nutrition** — Meal Prep, Bulk Proteins, Build It and Build Your Omelette have no macros. Can you provide them?
   - Answer:
10. **Brand colors** — Keep the current dark look with its current accent colors, or do you have specific colors in mind?
    - Answer:
11. **Refunds/cancellations** — What's your policy if a customer cancels or doesn't pick up?
    - Answer:
12. **TV shoutouts** — Okay to show customer first names on the in-store TV? Should customers opt in at checkout?
    - Answer:

## Action items for you

- [ ] **Make yourself admin**: sign up on the app's sign-in page, then in your Supabase project add a row to the `user_roles` table with your user ID and role `admin`. Tell me here when done so I can verify menu editing.
- [ ] **Food photos**: upload real photos of your meals (any format) so I can replace the temporary images.
- [ ] **Nutrition check**: have your nutrition team review the imported macros and dietary tags before launch.
- [ ] **Review the menu page** in the preview and note anything to change here.

## Notes from me

- Online ordering and payments stay switched off until questions 1–8 are answered, so customers never see wrong prices or macros.
- Next I'll build: cart and checkout screens, the order queue for staff, and the in-store TV screen.
