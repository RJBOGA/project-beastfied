import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { LogOut, Pencil, Plus, Search, LockKeyhole } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { staffMenuQuery } from "@/lib/menu-queries";
import { dollars, filterMeals, hasCompleteNutrition, type Meal } from "@/lib/menu";
import { BrandHeader } from "@/components/brand-header";
import { MealEditor } from "@/components/meal-editor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog } from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [
    { title: "GetBeastfied Kitchen — Menu Manager" }, { name: "description", content: "Manage GetBeastfied meals, prices, nutrition, and availability." },
    { property: "og:title", content: "GetBeastfied Menu Manager" }, { property: "og:description", content: "The GetBeastfied kitchen’s meal management dashboard." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(staffMenuQuery),
  pendingComponent: () => <main className="p-8 text-muted-foreground">Opening the kitchen…</main>,
  component: Admin,
});

function Admin() {
  const { data } = useSuspenseQuery(staffMenuQuery);
  const [search, setSearch] = useState(""); const [category, setCategory] = useState("all");
  const [editing, setEditing] = useState<Meal | null>(null); const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false); const [error, setError] = useState("");
  const queryClient = useQueryClient(); const navigate = useNavigate();
  async function signOut() {
    setSigningOut(true); setError("");
    try {
      await queryClient.cancelQueries(); queryClient.clear();
      const { error: failure } = await supabase.auth.signOut();
      if (failure) throw failure;
      await navigate({ to: "/auth", replace: true });
    } catch { setError("Unable to sign out. Please try again."); setSigningOut(false); }
  }
  const meals = filterMeals(data.meals, category, search, "all", "menu");
  return <div className="min-h-screen"><BrandHeader kitchen /><main className="mx-auto max-w-7xl px-4 py-8">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-semibold text-brand uppercase">Kitchen / Menu</p><h1 className="mt-2 font-display text-5xl uppercase">Menu manager</h1></div><Button variant="outline" onClick={signOut} disabled={signingOut}><LogOut />Sign out</Button></div>
    {error && <p role="alert" className="mt-4 text-destructive">{error}</p>}
    {!data.hasAccess ? <div className="py-16"><LockKeyhole className="size-8 text-brand" /><h2 className="mt-4 font-display text-3xl uppercase">Kitchen access needed</h2><p className="mt-3 text-muted-foreground">Your account does not have a kitchen role.</p></div> : <>
      <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-border py-6 sm:grid-cols-4">{[["Meals", data.meals.length], ["Published", data.meals.filter((meal) => meal.published).length], ["Sold out", data.meals.filter((meal) => meal.sold_out).length], ["Missing nutrition", data.meals.filter((meal) => !hasCompleteNutrition(meal)).length]].map(([label, value]) => <div key={label}><dt className="text-sm text-muted-foreground">{label}</dt><dd className="mt-2 font-display text-4xl text-brand">{value}</dd></div>)}</dl>
      <div className="mt-6 flex flex-wrap gap-2">{[{ id: "all", name: "All meals" }, ...data.categories].map((cat) => <Button key={cat.id} variant={category === cat.id ? "default" : "outline"} onClick={() => setCategory(cat.id)} aria-pressed={category === cat.id}>{cat.name}</Button>)}</div>
      <div className="mt-6 flex items-center gap-3"><div className="relative min-w-0 flex-1"><Search className="absolute top-3 left-3 size-4 text-muted-foreground" /><Input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search kitchen menu" placeholder="Search menu" className="h-10 pl-10" /></div>{data.isAdmin && <Button onClick={() => { setEditing(null); setOpen(true); }}><Plus />Add meal</Button>}</div>
      <div className="mt-6 divide-y divide-border border-y border-border">{meals.map((meal) => <div key={meal.id} className="flex flex-wrap items-center justify-between gap-4 py-5"><div className="min-w-0 flex-1"><h2 className="break-words text-lg font-semibold">{meal.name}</h2><p className="mt-1 text-sm text-muted-foreground">{data.categories.find((cat) => cat.id === meal.category_id)?.name} · {meal.published ? "Published" : "Draft"}{meal.sold_out ? " · Sold out" : ""}{!hasCompleteNutrition(meal) ? " · Nutrition needed" : ""}</p></div><span className="font-semibold">{dollars(meal.price_cents)}</span>{data.isAdmin && <Button size="icon" variant="outline" title={`Edit ${meal.name}`} aria-label={`Edit ${meal.name}`} onClick={() => { setEditing(meal); setOpen(true); }}><Pencil /></Button>}</div>)}</div>
      {meals.length === 0 && <p className="py-12 text-center text-muted-foreground">No meals match your search.</p>}
    </>}
  </main><Dialog open={open} onOpenChange={setOpen}>{open && <MealEditor meal={editing} categories={data.categories} onSaved={() => setOpen(false)} />}</Dialog></div>;
}