import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Save } from "lucide-react";
import type { Category, Meal } from "@/lib/menu";
import { mealSchema, type MealInput } from "@/lib/menu-schema";
import { saveMeal } from "@/lib/menu.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export function MealEditor({ meal, categories, onSaved }: { meal: Meal | null; categories: Category[]; onSaved: () => void }) {
  const [form, setForm] = useState<MealInput>(() => ({
    ...(meal ? { id: meal.id, updated_at: meal.updated_at } : {}),
    name: meal?.name ?? "", category_id: meal?.category_id ?? categories[0]?.id ?? "",
    description: meal?.description ?? "", price_cents: meal?.price_cents ?? 0,
    calories: meal?.calories ?? null, protein_g: meal?.protein_g ?? null, carbs_g: meal?.carbs_g ?? null, fat_g: meal?.fat_g ?? null,
    dietary_tags: meal?.dietary_tags ?? [], required_customizations: meal?.required_customizations ?? "",
    optional_customizations: meal?.optional_customizations ?? "", published: meal?.published ?? false, sold_out: meal?.sold_out ?? false,
  }));
  const [error, setError] = useState("");
  const [price, setPrice] = useState(((meal?.price_cents ?? 0) / 100).toFixed(2));
  const queryClient = useQueryClient();
  const save = useServerFn(saveMeal);
  const mutation = useMutation({ mutationFn: (data: MealInput) => save({ data }), onSuccess: async () => {
    await Promise.all([queryClient.invalidateQueries({ queryKey: ["staff-menu"] }), queryClient.invalidateQueries({ queryKey: ["menu"] })]);
    onSaved();
  }, onError: (failure) => setError(failure.message) });
  function change<K extends keyof MealInput>(key: K, value: MealInput[K]) { setForm((old) => ({ ...old, [key]: value })); }
  function submit(event: FormEvent) {
    event.preventDefault(); setError("");
    if (!/^\d+(\.\d{1,2})?$/.test(price)) { setError("Enter a price with up to two decimal places."); return; }
    const parsed = mealSchema.safeParse({ ...form, price_cents: Math.round(Number(price) * 100) });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Check the meal details."); return; }
    mutation.mutate(parsed.data);
  }
  return <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-lg">
    <DialogTitle className="font-display text-3xl uppercase">{meal ? "Edit meal" : "New meal"}</DialogTitle><DialogDescription>{meal?.name ?? "Menu details"}</DialogDescription>
    <form onSubmit={submit} className="space-y-5">
      <label className="block text-sm font-medium">Name<Input value={form.name} onChange={(e) => change("name", e.target.value)} required maxLength={160} className="mt-2" /></label>
      <div className="grid grid-cols-2 gap-4"><div><label id="category-label" className="text-sm font-medium">Category</label><Select value={form.category_id} onValueChange={(value) => change("category_id", value)}><SelectTrigger aria-labelledby="category-label" className="mt-2"><SelectValue /></SelectTrigger><SelectContent>{categories.map((cat) => <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>)}</SelectContent></Select></div><label className="text-sm font-medium">Base price ($)<Input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required className="mt-2" /></label></div>
      <label className="block text-sm font-medium">Description & ingredients<Textarea value={form.description} onChange={(e) => change("description", e.target.value)} className="mt-2" /></label>
      <fieldset><legend className="text-sm font-medium">Base meal nutrition</legend><div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">{([ ["calories", "Calories"], ["protein_g", "Protein (g)"], ["carbs_g", "Carbs (g)"], ["fat_g", "Fat (g)"] ] as const).map(([key, label]) => <label key={key} className="text-xs text-muted-foreground">{label}<Input type="number" min="0" step="0.1" value={form[key] ?? ""} onChange={(e) => change(key, e.target.value === "" ? null : Number(e.target.value))} className="mt-1" /></label>)}</div></fieldset>
      <label className="block text-sm font-medium">Dietary tags<Input value={form.dietary_tags.join(", ")} onChange={(e) => change("dietary_tags", e.target.value.split(",").map((tag) => tag.trim()).filter(Boolean))} className="mt-2" /></label>
      <label className="block text-sm font-medium">Required customization notes<Textarea value={form.required_customizations} onChange={(e) => change("required_customizations", e.target.value)} className="mt-2" /></label>
      <label className="block text-sm font-medium">Optional customization notes<Textarea value={form.optional_customizations} onChange={(e) => change("optional_customizations", e.target.value)} className="mt-2" /></label>
      <div className="flex flex-wrap gap-6"><label className="flex items-center gap-2 text-sm"><Checkbox checked={form.published} onCheckedChange={(value) => change("published", value === true)} />Published</label><label className="flex items-center gap-2 text-sm"><Checkbox checked={form.sold_out} onCheckedChange={(value) => change("sold_out", value === true)} />Sold out</label></div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={mutation.isPending} className="w-full"><Save />{mutation.isPending ? "Saving…" : "Save meal"}</Button>
    </form>
  </DialogContent>;
}