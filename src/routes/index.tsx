import { BrandName } from "@/components/brand-name";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Beef,
  CalendarDays,
  ChefHat,
  Clock,
  Dumbbell,
  ExternalLink,
  Flame,
  MapPin,
  Menu,
  Navigation,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import logo from "@/assets/beastified-logo.jpg.asset.json";
import gymJourney from "@/assets/gym_journey_meal_prep.jpg.asset.json";
import bowlCounter from "@/assets/bowl_counter.jpg.asset.json";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { HeroBowlStage } from "@/components/hero-bowl-stage";
import { PortableImage } from "@/components/portable-image";
import { Reveal } from "@/components/reveal";
import { SignatureMeals } from "@/components/signature-meals";
import { LaunchIntro, Parallax, SmoothScroll } from "@/components/landing-motion";

const ADDRESS = "8500 W. 151st Street, Overland Park, KS 66223";
const MAP_QUERY = encodeURIComponent(ADDRESS);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GetBeastfied — Macro Meal Prep in Overland Park, KS" },
      {
        name: "description",
        content: "Macro-focused meals by Beastified Gym nutrition pros. Explore single meals, day plans and weekly meal prep for pickup.",
      },
      { property: "og:title", content: "GetBeastfied — Eat Like a Beast" },
      { property: "og:description", content: "Single meals, day plans and weekly meal prep. Pickup in Overland Park, KS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const plans = [
  {
    icon: UtensilsCrossed,
    name: "Single Meal",
    tag: "30 min notice",
    desc: "One macro-balanced meal, ready for same-day pickup. Perfect post-workout fuel.",
    note: "Per meal · shown when verified nutrition is available",
  },
  {
    icon: Flame,
    name: "Day Plan",
    tag: "24 hrs notice",
    desc: "Breakfast, lunch and dinner portioned for your day with zero guesswork.",
    note: "Per day · totals calculated from your selected meals",
  },
  {
    icon: CalendarDays,
    name: "Week Plan",
    tag: "48 hrs notice",
    desc: "A full week of meal prep. Choose one pickup or daily pickups in your order instructions.",
    note: "Per day · totals calculated from your selected meals",
  },
];

const steps = [
  { n: "01", title: "Choose", text: "A single meal, a full day, or a whole week." },
  { n: "02", title: "Customize", text: "Pick your protein, portion, sides and preparation notes." },
  { n: "03", title: "Review", text: "See your base price, approved add-ons and available nutrition." },
  { n: "04", title: "Pick up", text: "Grab it at the store. We'll cheer when it's ready." },
];

const faqs = [
  { q: "Do you deliver?", a: "Not yet. All orders are pickup only at our Overland Park location." },
  { q: "How far ahead do I need to order?", a: "Single meals need 30 minutes' notice. Day plans need 24 hours and week plans need 48 hours so we can prep them fresh." },
  { q: "Can I pick up a week plan all at once?", a: "Yes. Choose one pickup or daily pickups and tell us in the order instructions when checkout opens." },
  { q: "Do I need an account?", a: "No. Guest checkout will require your name and phone number. An optional account can save your order history." },
  { q: "What is the cancellation policy?", a: "Cancelled orders receive a full refund. If you miss a pickup, contact the store about store credit." },
  { q: "Can I build my own bowl in store?", a: "Yes! Walk up to our build-your-own counter and pick every ingredient yourself." },
];

const lineup = [
  { icon: Beef, name: "Power bowls", text: "Protein, grains and greens built to fuel." },
  { icon: Flame, name: "Breakfast", text: "Omelettes and morning plates for early reps." },
  { icon: UtensilsCrossed, name: "Burgers & wraps", text: "Lean comfort food that fits your macros." },
  { icon: CalendarDays, name: "Meal prep", text: "Portioned containers for the whole week." },
  { icon: ChefHat, name: "Build your own", text: "Walk in and pick every ingredient." },
  { icon: Dumbbell, name: "Extra protein", text: "Add 6 oz portions to any meal." },
];

const navItems = [
  { label: "Plans", href: "#plans" },
  { label: "How it works", href: "#how" },
  { label: "In store", href: "#counter" },
  { label: "Visit", href: "#visit" },
];

function Pill({ src, fb }: { src: string; fb: string }) {
  return <span className="inline-block h-[0.8em] w-[1.8em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline"><PortableImage src={src} fallbackSrc={fb} alt="" loading="lazy" className="size-full object-cover" /></span>;
}

function Index() {
  return <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground">
    <SmoothScroll />
    <LaunchIntro logo={<PortableImage src={logo.url} fallbackSrc="/images/beastified-logo.jpg" alt="" className="size-28 rounded-full object-cover" />} />
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-get" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="GetBeastfied home">
          <PortableImage src={logo.url} fallbackSrc="/images/beastified-logo.jpg" alt="Beastified lion" className="size-10 shrink-0 rounded-full object-cover" />
          <span className="truncate font-display text-2xl tracking-wide uppercase"><BrandName /></span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex" aria-label="Main navigation">
          <Link to="/menu" className="hover:text-foreground">Menu</Link>
          {navItems.map((item) => <a key={item.href} href={item.href} className="hover:text-foreground">{item.label}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild className="hidden sm:inline-flex"><Link to="/menu">View menu</Link></Button>
          <Sheet>
            <SheetTrigger asChild><Button variant="outline" size="icon" className="size-11 md:hidden" aria-label="Open navigation"><Menu /></Button></SheetTrigger>
            <SheetContent className="w-[85vw] sm:max-w-sm">
              <SheetHeader><SheetTitle className="font-display text-3xl uppercase"><BrandName /></SheetTitle><SheetDescription>Fuel for your next rep.</SheetDescription></SheetHeader>
              <nav className="mt-8 grid gap-2" aria-label="Mobile navigation">
                <SheetClose asChild><Link to="/menu" className="rounded-md px-3 py-3 text-lg font-semibold hover:bg-secondary">Menu</Link></SheetClose>
                {navItems.map((item) => <SheetClose key={item.href} asChild><a href={item.href} className="rounded-md px-3 py-3 text-lg font-semibold hover:bg-secondary">{item.label}</a></SheetClose>)}
              </nav>
              <SheetClose asChild><Button asChild className="mt-6 w-full"><Link to="/menu"><ShoppingBag /> Explore the menu</Link></Button></SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>

    <main id="top">
      <section className="relative isolate overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-7xl lg:min-h-[680px] lg:grid-cols-[1.02fr_.98fr]">
          <div className="relative z-10 flex flex-col justify-center px-4 py-16 sm:py-24 lg:pr-8">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold tracking-widest text-foreground uppercase">
              <Dumbbell className="size-3.5 animate-idle-float" /> By the Beastified Gym nutrition team
            </p>
            <h1 className="max-w-3xl font-display text-6xl leading-[0.92] uppercase sm:text-8xl lg:text-7xl xl:text-8xl">
              <span className="block overflow-hidden"><span className="block animate-rise-in">Eat like a <span className="text-primary">beast.</span></span></span><span className="block overflow-hidden"><span className="block animate-rise-in text-stroke" style={{ animationDelay: "180ms" }}>Train like one.</span></span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">Macro-focused meals built by nutrition professionals. Grab a single meal, fuel a full day, or lock in a week of meal prep for pickup in Overland Park.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="glow-primary animate-idle-float"><Link to="/menu"><ShoppingBag className="size-5" /> View menu</Link></Button>
              <a href="#counter" className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary/70 px-6 py-3 font-semibold hover:bg-secondary"><ChefHat className="size-5" /> Build your bowl in store</a>
            </div>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-border pt-6">
              {[["30 min", "Single-meal notice"], ["7 days", "Pickup available"], ["6 oz", "Extra protein portions"]].map(([value, label]) => <div key={label}><dt className="font-display text-3xl text-brand sm:text-4xl">{value}</dt><dd className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">{label}</dd></div>)}
            </dl>
          </div>
          <div className="relative min-h-[340px] sm:min-h-[440px] lg:min-h-full"><Parallax speed={-0.15} className="absolute inset-0"><div className="absolute inset-0 animate-slow-zoom"><HeroBowlStage /></div></Parallax></div>
        </div>
      </section>

      <div aria-hidden className="overflow-hidden border-b border-border py-6 select-none">
        <div className="flex w-max animate-marquee-reverse gap-10 font-display text-6xl uppercase sm:text-7xl">
          {[0, 1].map((k) => <div key={k} className="flex gap-10">{["Protein", "Macros", "Fuel", "Recover", "Repeat"].map((w, i) => <span key={w} className={i % 2 ? "text-get" : "text-stroke"}>{w} ✦</span>)}</div>)}
        </div>
      </div>

      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:grid-cols-3">
          <div><p className="text-xs font-semibold tracking-[0.25em] text-muted-foreground uppercase">Food with a purpose</p><h2 className="mt-3 font-display text-5xl uppercase">Why <BrandName /></h2></div>
          <div className="grid gap-8 sm:grid-cols-3 md:col-span-2">
            {[
              { icon: Beef, title: "Protein first", text: "Meals built around quality protein to support your training." },
              { icon: Flame, title: "Macro focused", text: "Available calories, protein, carbs and fat listed clearly; unknown values stay unknown." },
              { icon: Dumbbell, title: "Gym approved", text: "Designed by the nutrition team that coaches Beastified members." },
            ].map(({ icon: Icon, title, text }, i) => <Reveal key={title} delay={i * 120}><Icon className="size-8 text-primary animate-idle-float" /><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section id="plans" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24">
        <Reveal className="max-w-2xl"><p className="text-sm font-semibold tracking-widest text-primary uppercase">Pick your plan</p><h2 className="mt-2 font-display text-5xl uppercase sm:text-6xl">A meal. A day. A week.</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map(({ icon: Icon, name, tag, desc, note }, i) => <Reveal key={name} delay={i * 150} className="h-full"><article onMouseMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - b.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - b.top}px`); }} className="spotlight h-full flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/40">
            <div className="flex items-center justify-between gap-3"><Icon className="size-9 text-primary" /><span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">{tag}</span></div>
            <h3 className="mt-6 font-display text-3xl uppercase">{name}</h3><p className="mt-2 grow text-sm leading-6 text-muted-foreground">{desc}</p>
            <div className="mt-6 grid grid-cols-4 gap-2 rounded-lg bg-background p-3 text-center">
              {["Calories", "Protein", "Carbs", "Fat"].map((label) => <div key={label}><div className="font-display text-2xl text-brand">—</div><div className="text-[10px] tracking-wider text-muted-foreground uppercase">{label}</div></div>)}
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{note}</p><span className="mt-6 inline-flex justify-center rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground">Online ordering opens soon</span>
          </article></Reveal>)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-24 md:grid-cols-2">
        <Reveal className="overflow-hidden rounded-xl"><Parallax speed={0.08}><PortableImage src={gymJourney.url} fallbackSrc="/images/gym_journey_meal_prep.jpg" alt="Four meal-prep containers with grilled chicken skewers, tomatoes, cucumber, chickpeas and feta" loading="lazy" className="aspect-3/2 w-full scale-110 rounded-xl object-cover" /></Parallax></Reveal>
        <Reveal delay={150}><h2 className="font-display text-5xl uppercase">Getting to the gym is <span className="text-primary">half</span> the journey.</h2><p className="mt-4 leading-7 text-muted-foreground">To reach your goals faster, approach the process holistically. Our meals carry the same macro-focused nutrition planning Beastified Gym members trust, now ready to grab and go.</p></Reveal>
      </section>

      <SignatureMeals />

      <section aria-labelledby="lineup" className="overflow-hidden border-y border-border bg-card py-16">
        <Reveal className="mx-auto mb-8 flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4"><div><p className="text-sm font-semibold tracking-widest text-primary uppercase">On the menu</p><h2 id="lineup" className="mt-2 font-display text-5xl uppercase">The fuel lineup</h2></div><Button asChild variant="outline"><Link to="/menu">See every meal</Link></Button></Reveal>
        <div className="flex w-max animate-marquee gap-4">
          {[...lineup, ...lineup].map((item, i) => <Link key={i} to="/menu" aria-hidden={i >= lineup.length} tabIndex={i >= lineup.length ? -1 : undefined} className="w-64 shrink-0 rounded-xl border border-border bg-background p-5 transition-transform hover:-translate-y-1 hover:border-foreground/40"><item.icon className="size-7 text-primary" /><h3 className="mt-4 font-display text-2xl uppercase">{item.name}</h3><p className="mt-1 text-sm text-muted-foreground">{item.text}</p></Link>)}
        </div>
      </section>

      <section aria-label="Our philosophy" className="mx-auto max-w-6xl px-4 py-24 text-center">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">Our philosophy</p>
        <Reveal><p className="mt-6 font-display text-4xl leading-[1.15] uppercase sm:text-6xl">
          Built by <Pill src={logo.url} fb="/images/beastified-logo.jpg" /> coaches, cooked for <span className="text-get">real</span> <Pill src={bowlCounter.url} fb="/images/bowl_counter.jpg" /> results. Every meal is <Pill src={gymJourney.url} fb="/images/gym_journey_meal_prep.jpg" /> fuel for your next rep.
        </p></Reveal>
      </section>

      <section id="how" className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24"><h2 className="font-display text-5xl uppercase sm:text-6xl">How it works</h2><ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step, i) => <li key={step.n} className="border-l-2 border-primary pl-5"><Reveal delay={i * 120}><span className="font-display text-5xl text-brand">{step.n}</span><h3 className="mt-2 text-xl font-bold">{step.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{step.text}</p></Reveal></li>)}</ol></div>
      </section>

      <section id="counter" className="mx-auto grid max-w-7xl scroll-mt-20 items-center gap-10 px-4 py-24 md:grid-cols-2">
        <Reveal className="order-2 md:order-1"><p className="text-sm font-semibold tracking-widest text-primary uppercase">Walk in</p><h2 className="mt-2 font-display text-5xl uppercase">Build your own bowl</h2><p className="mt-4 leading-7 text-muted-foreground">Stop by our build-your-own counter. Pick your protein, carbs, veggies and sauces, and walk out with a bowl built exactly for your goals.</p><p className="mt-4 text-sm font-semibold">BYO with one 6 oz cooked protein starts at $11.99.</p></Reveal>
        <Reveal delay={150} className="order-1 md:order-2"><PortableImage src={bowlCounter.url} fallbackSrc="/images/bowl_counter.jpg" alt="Fresh ingredients at the build-your-own counter" loading="lazy" className="aspect-4/3 w-full rounded-xl object-cover" /></Reveal>
      </section>

      <section className="border-t border-border bg-card"><div className="mx-auto max-w-3xl px-4 py-24"><h2 className="font-display text-5xl uppercase">FAQ</h2><Accordion type="single" collapsible className="mt-8">{faqs.map((faq) => <AccordionItem key={faq.q} value={faq.q}><AccordionTrigger className="text-left text-base">{faq.q}</AccordionTrigger><AccordionContent className="leading-6 text-muted-foreground">{faq.a}</AccordionContent></AccordionItem>)}</Accordion></div></section>

      <section id="visit" className="mx-auto grid max-w-7xl scroll-mt-20 gap-10 px-4 py-24 md:grid-cols-2">
        <div><h2 className="font-display text-5xl uppercase">Come <span className="text-get">get</span> <span className="text-primary">beastfied</span></h2><ul className="mt-8 space-y-5"><li className="flex gap-3"><MapPin className="size-5 shrink-0 text-primary" /><span>{ADDRESS}</span></li><li className="flex gap-3"><Clock className="size-5 shrink-0 text-primary" /><span>Monday–Sunday · 8:00 AM–9:00 PM</span></li><li className="flex gap-3"><ShoppingBag className="size-5 shrink-0 text-primary" /><span>Pickup only, no delivery</span></li></ul></div>
        <div className="flex min-h-72 flex-col justify-between rounded-xl border border-border bg-card p-6 sm:p-8">
          <div><Navigation className="size-8 text-primary" /><h3 className="mt-5 font-display text-3xl uppercase">Your next meal is this way.</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Open your preferred maps app for directions to the pickup counter.</p></div>
          <div className="mt-8 flex flex-wrap gap-3"><Button asChild><a href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`} target="_blank" rel="noreferrer">Google Maps <ExternalLink /></a></Button><Button asChild variant="outline"><a href={`https://maps.apple.com/?q=${MAP_QUERY}`} target="_blank" rel="noreferrer">Apple Maps <ExternalLink /></a></Button></div>
        </div>
      </section>
    </main>

    <footer className="border-t border-border"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center text-sm text-muted-foreground sm:flex-row sm:text-left"><span className="font-display text-xl text-foreground uppercase"><BrandName /></span><Link to="/admin" className="hover:text-foreground">Kitchen</Link><span>A <a href="https://beastifiedgym.com/" className="underline hover:text-foreground">Beastified Gym</a> brand · © {new Date().getFullYear()}</span></div><p className="border-t border-border px-4 py-3 text-center text-[11px] text-muted-foreground">Preview photography is temporary and will be replaced with <BrandName /> meal photos.</p></footer>
  </div>;
}
