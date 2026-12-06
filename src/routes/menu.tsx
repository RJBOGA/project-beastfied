import { BrandName } from "@/components/brand-name";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useRef, useState, type PointerEvent } from "react";
import { ArrowRight, MapPin, Search, SlidersHorizontal, TriangleAlert, UtensilsCrossed } from "lucide-react";
import { menuQuery } from "@/lib/menu-queries";
import { dollars, filterMeals, hasCompleteNutrition, type Meal } from "@/lib/menu";
import { BrandHeader } from "@/components/brand-header";
import { MealNutrition } from "@/components/meal-nutrition";
import { PortableImage } from "@/components/portable-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import mealPrep from "@/assets/meal_prep_week.jpg.asset.json";

export const Route = createFileRoute("/menu")({
  head: () => ({ meta: [
    { title: "GetBeastfied Menu — Bowls, Meal Prep & Protein" },
    { name: "description", content: "Explore GetBeastfied’s bowls, breakfast, burgers and meal prep with listed prices and nutrition in Overland Park." },
    { property: "og:title", content: "GetBeastfied — The Menu" },
    { property: "og:description", content: "Your next meal starts here. Protein-focused food for pickup in Overland Park." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(menuQuery),
  pendingComponent: () => <main className="p-8 text-muted-foreground">Loading the menu…</main>,
  component: Menu,
});

function DietaryTags({ meal }: { meal: Meal }) {
  if (meal.dietary_tags.length === 0) return null;
  return <div className="flex flex-wrap gap-1.5" aria-label="Dietary and allergen tags">{meal.dietary_tags.map((tag) => <Badge key={tag} variant={tag === "Contains Nuts" ? "destructive" : "secondary"} className="gap-1">{tag === "Contains Nuts" && <TriangleAlert className="size-3" />}{tag}</Badge>)}</div>;
}

function customizationChips(value: string | null) {
  if (!value || value === "None") return [];
  return value.split(";").map((item) => item.trim()).filter(Boolean);
}

function CustomizationChips({ value, limit }: { value: string | null; limit?: number }) {
  const chips = customizationChips(value);
  const visible = limit ? chips.slice(0, limit) : chips;
  return <div className="flex flex-wrap gap-1.5">{visible.map((chip) => <span key={chip} className="rounded-full border border-border bg-secondary px-2.5 py-1 text-[11px] leading-4 text-muted-foreground">{chip}</span>)}{limit && chips.length > limit && <span className="px-1 py-1 text-[11px] text-muted-foreground">+{chips.length - limit} more</span>}</div>;
}

function MealCard({ meal, category, onView }: { meal: Meal; category: string | undefined; onView: (meal: Meal, trigger: HTMLButtonElement) => void }) {
  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.transform = `perspective(1000px) rotateX(${-y * 2.5}deg) rotateY(${x * 2.5}deg) translateY(-2px)`;
  }
  return <article className="meal-tilt flex min-w-0 flex-col rounded-lg border border-border bg-card p-5" onPointerMove={tilt} onPointerLeave={(event) => { event.currentTarget.style.transform = ""; }}>
    {meal.image_url && <PortableImage src={meal.image_url} fallbackSrc="/images/meal_prep_week.jpg" alt={meal.name} loading="lazy" className="mb-4 aspect-4/3 w-full rounded-md object-cover" />}
    <div className="flex items-center justify-between gap-2"><span className="text-xs font-medium text-muted-foreground uppercase">{category}</span>{meal.sold_out && <span className="text-xs text-destructive">Sold out</span>}</div>
    <h2 className="mt-3 break-words font-display text-3xl uppercase">{meal.name}</h2>
    <div className="mt-3"><DietaryTags meal={meal} /></div>
    <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{meal.description}</p>
    {customizationChips(meal.required_customizations).length > 0 && <div className="mt-4"><CustomizationChips value={meal.required_customizations} limit={2} /></div>}
    <div className="my-4 mt-auto pt-4"><MealNutrition meal={meal} /></div>
    <div className="flex items-center justify-between gap-3"><span className="text-lg font-semibold">{meal.name === "Build It" || meal.name === "Build Your Omelette" ? "From " : ""}{dollars(meal.price_cents)}<span className="ml-1 text-xs font-normal text-muted-foreground">base</span></span><Button variant="outline" onClick={(event) => onView(meal, event.currentTarget)} aria-label={`View ${meal.name}`}>View meal <ArrowRight /></Button></div>
  </article>;
}

function Menu() {
  const { data } = useSuspenseQuery(menuQuery);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [diet, setDiet] = useState("all");
  const [sort, setSort] = useState("menu");
  const [selected, setSelected] = useState<Meal | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const meals = filterMeals(data.meals, category, search, diet, sort);

  function closeDialog() {
    setSelected(null);
    requestAnimationFrame(() => lastTrigger.current?.focus());
  }

  return <div className="min-h-screen bg-background text-foreground">
    <BrandHeader />
    <main>
      <section className="relative isolate overflow-hidden border-b border-border">
        <PortableImage src={mealPrep.url} fallbackSrc="/images/meal_prep_week.jpg" alt="Portioned meal prep" className="absolute inset-0 -z-10 size-full object-cover opacity-25" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/85 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16"><p className="text-sm font-semibold text-brand uppercase">Fuel your next rep</p><h1 className="mt-3 font-display text-5xl uppercase sm:text-7xl"><BrandName /> <span className="text-primary">menu.</span></h1><p className="mt-4 max-w-xl text-muted-foreground">Big protein. Real ingredients. Your kind of fuel.</p><p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground"><MapPin className="size-4 shrink-0" />{data.settings.pickup_address}</p></div>
      </section>
      <div className="border-b border-border bg-secondary"><p className="mx-auto max-w-7xl px-4 py-3 text-sm">Online ordering opens soon. Prices are base prices before 8% tax; approved customizations cost extra.</p></div>
      <section className="mx-auto max-w-7xl px-4 py-8">
        <nav className="flex flex-wrap gap-2" aria-label="Menu categories">{[{ id: "all", name: "All meals" }, ...data.categories].map((cat) => <Button key={cat.id} variant={category === cat.id ? "default" : "outline"} aria-pressed={category === cat.id} onClick={() => setCategory(cat.id)}>{cat.name}</Button>)}</nav>
        <div className="mt-6 grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_180px_180px]">
          <div className="relative"><Search className="absolute top-3 left-3 size-4 text-muted-foreground" /><Input aria-label="Search meals" placeholder="Search meals or ingredients" value={search} onChange={(event) => setSearch(event.target.value)} className="h-10 pl-10" /></div>
          <Select value={diet} onValueChange={setDiet}><SelectTrigger aria-label="Dietary and allergen filter" className="h-10"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All dietary & allergen tags</SelectItem><SelectItem value="Gluten-Free">Gluten-Free</SelectItem><SelectItem value="Vegan">Vegan</SelectItem><SelectItem value="Contains Nuts">Contains Nuts</SelectItem></SelectContent></Select>
          <Select value={sort} onValueChange={setSort}><SelectTrigger aria-label="Sort meals" className="h-10"><SlidersHorizontal className="size-4" /><SelectValue /></SelectTrigger><SelectContent><SelectItem value="menu">Menu order</SelectItem><SelectItem value="price">Price: low to high</SelectItem><SelectItem value="protein">Highest protein</SelectItem></SelectContent></Select>
        </div>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">{meals.length} {meals.length === 1 ? "meal" : "meals"}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{meals.map((meal) => <MealCard key={meal.id} meal={meal} category={data.categories.find((cat) => cat.id === meal.category_id)?.name} onView={(item, trigger) => { lastTrigger.current = trigger; setSelected(item); }} />)}</div>
        {meals.length === 0 && <div className="py-16 text-center"><UtensilsCrossed className="mx-auto size-8 text-muted-foreground" /><h2 className="mt-4 font-display text-3xl uppercase">No meals found</h2><Button className="mt-4" variant="outline" onClick={() => { setSearch(""); setCategory("all"); setDiet("all"); }}>Clear filters</Button></div>}
        <p className="mt-8 max-w-3xl text-xs leading-5 text-muted-foreground">Listed nutrition applies to the base meal. Customizations change nutrition. Dietary tags are not an allergen guarantee; speak with our team about allergies. Meal photos are temporary demo images until store photography is available.</p>
      </section>
    </main>
    <footer className="border-t border-border"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-4 py-6 text-sm text-muted-foreground"><span><BrandName /> · Pickup only</span><Link to="/admin" className="hover:text-foreground">Kitchen</Link></div></footer>
    <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) closeDialog(); }}>
      <DialogContent className="flex max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-lg p-0">
        {selected && <>
          <div className="shrink-0 border-b border-border bg-background p-6 pr-16">
            <DialogTitle className="font-display text-3xl uppercase">{selected.name}</DialogTitle>
            <div className="mt-3"><DietaryTags meal={selected} /></div>
          </div>
          <div className="grid gap-5 overflow-y-auto p-6">
            <DialogDescription className="leading-6">{selected.description}</DialogDescription>
            <div className="text-xl font-semibold">{selected.name === "Build It" || selected.name === "Build Your Omelette" ? "From " : ""}{dollars(selected.price_cents)} <span className="text-sm font-normal text-muted-foreground">base price before tax</span></div>
            <MealNutrition meal={selected} />
            {!hasCompleteNutrition(selected) && <p className="text-sm text-muted-foreground">Nutrition varies with your selections; verified ingredient totals are not yet available.</p>}
            {customizationChips(selected.required_customizations).length > 0 && <div><h3 className="font-semibold">Required choices</h3><div className="mt-3"><CustomizationChips value={selected.required_customizations} /></div></div>}
            {customizationChips(selected.optional_customizations).length > 0 && <div><h3 className="font-semibold">Extras & swaps</h3><div className="mt-3"><CustomizationChips value={selected.optional_customizations} /></div></div>}
            <div className="border-t border-border pt-4 text-sm text-muted-foreground">{selected.sold_out ? "This meal is currently sold out." : "Online ordering opens soon."}</div>
          </div>
        </>}
      </DialogContent>
    </Dialog>
  </div>;
}
