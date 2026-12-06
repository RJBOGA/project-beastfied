# GetBeastfied — Product Document & Build Plan

## 1. Product summary
GetBeastfied is the food and protein wing of Beastified Gym. Nutrition professionals offer macro-focused meals for pickup at 8500 W. 151st Street, Overland Park, KS 66223. Customers can order a single meal, a full day of meals or a full week of meal prep, online or at the walk-in, Chipotle-style build-your-own counter.

Goal: make eating for your fitness goals as easy as getting to the gym.

## 2. Users
- Customer (guest or account holder): browses, customizes, orders and pays, then picks up.
- Staff: update order status and see kitchen prep totals.
- Admin (owner): everything staff can do, plus the menu, staff logins and sales reports.
- In-store TV: a screen that shows only order progress and fun stats.

## 3. Decisions so far
- Fulfillment: pickup only, from one location.
- Order types: single meal, day plan and week plan. All are one-time orders; subscriptions come later.
- Timing: single meals can be ordered the same day. Day and week plans need about 48 hours' notice.
- Accounts: guest checkout is allowed, but name and phone are required. An optional account saves order history.
- Payments: card checkout through Lovable's built-in Stripe, starting in test mode.
- Goal-based meal suggestions: in a later phase.
- Look: dark, bold, athletic and high-energy, using the Beastified Gym lion logo as-is.
- Menu and customization options: waiting on the owner's spreadsheet.

## 4. Pages

### 4.1 Landing page (public, works on phone and desktop)
- Opening section: the lion logo, the headline "Eat like a beast", and buttons for "Order now" and "Build your bowl in store".
- Why GetBeastfied: macro-focused meals designed by nutrition professionals, linked to the gym.
- How it works: choose a meal, day or week, then customize, pay and pick up.
- Plans: single meal, day plan and week plan, each with an example macro breakdown.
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

## 5. Build phases
1. Foundation: design system, landing page, database, menu loaded from the spreadsheet.
2. Ordering: menu, customization, day and week builder, cart, guest checkout and Stripe test payments.
3. Admin: sign-in and roles, menu manager, orders, kitchen prep and settings.
4. TV screen: live order board, animations and screensaver stats.
5. Reports and polish, then publish.
6. Later: subscriptions, goal-based suggestions, loyalty and links to gym membership.

## Technical details
- Stack: TanStack Start (React and TypeScript), Tailwind design tokens, shadcn UI, Framer Motion for animations. All of these are already in the project except Framer Motion, which gets added.
- Backend: the connected Supabase project. It provides Postgres, Supabase Auth for staff and customer accounts, Storage for meal photos and Realtime for live orders and the TV screen.
- Payments: Lovable built-in Stripe, with a checkout session and a webhook that marks the order as paid.
- Main tables: categories, menu_items (with macros), modifier_groups, modifier_options (each with price and macro changes), item_modifier_groups, orders (type, pickup time, guest name and phone, status, totals), order_items, order_item_modifiers, store_settings, profiles, and user_roles (app_role: admin or staff).
- Security: menu is public to read; orders are private to the customer or to staff. The TV reads from a limited view that shows only first name, order number and status. Every public table gets GRANTs and row-level security, and roles are checked through has_role().
- Server functions: pricing and macro totals are recalculated on the server at checkout, and cutoff rules are checked there too.
- TV milestones are counted on the server from orders (store totals, plus each customer's order count) and are shown once per milestone.
- Tests: pricing and macro totals, the 48-hour cutoff for day and week plans, and that name and phone are required for guest orders.

## Open items
- Menu and customization spreadsheet: needed for the data model and the first menu load.
- Store hours and pickup time slots.
- Food photos: generate them until real ones arrive.
