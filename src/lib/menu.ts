import type { Tables } from "@/integrations/supabase/types";

export type Meal = Tables<"menu_items">;
export type Category = Tables<"categories">;
export const dollars = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

export function filterMeals(meals: Meal[], category: string, search: string, diet: string, sort: string) {
  const query = search.trim().toLowerCase();
  const result = meals.filter((meal) =>
    (category === "all" || meal.category_id === category) &&
    (!query || `${meal.name} ${meal.description}`.toLowerCase().includes(query)) &&
    (diet === "all" || meal.dietary_tags.includes(diet))
  );
  if (sort === "price") result.sort((a, b) => a.price_cents - b.price_cents);
  if (sort === "protein") result.sort((a, b) => (b.protein_g ?? -1) - (a.protein_g ?? -1));
  return result;
}

export function hasCompleteNutrition(meal: Pick<Meal, "calories" | "protein_g" | "carbs_g" | "fat_g">) {
  return [meal.calories, meal.protein_g, meal.carbs_g, meal.fat_g].every((value) => value !== null && Number.isFinite(value) && value >= 0);
}