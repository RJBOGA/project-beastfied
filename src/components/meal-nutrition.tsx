import { hasCompleteNutrition, type Meal } from "@/lib/menu";

export function MealNutrition({ meal }: { meal: Pick<Meal, "calories" | "protein_g" | "carbs_g" | "fat_g"> }) {
  const complete = hasCompleteNutrition(meal);
  const proteinCalories = Number(meal.protein_g ?? 0) * 4;
  const carbCalories = Number(meal.carbs_g ?? 0) * 4;
  const fatCalories = Number(meal.fat_g ?? 0) * 9;
  const total = proteinCalories + carbCalories + fatCalories;
  const ratios = total > 0 ? [proteinCalories / total, carbCalories / total, fatCalories / total] : null;

  return <div>
    <dl className="grid grid-cols-4 gap-2 border-y border-border py-3">
      {([["Calories", meal.calories, ""], ["Protein", meal.protein_g, "g"], ["Carbs", meal.carbs_g, "g"], ["Fat", meal.fat_g, "g"]] as const).map(([label, value, unit]) => <div key={label}><dt className="text-xs text-muted-foreground">{label}</dt><dd className={`mt-1 font-display text-2xl ${label === "Protein" ? "text-brand" : "text-foreground"}`}>{value === null ? "—" : `${value}${unit}`}</dd></div>)}
    </dl>
    {complete && ratios && <div className="mt-3" aria-label="Macro calorie ratio">
      <div className="flex h-1.5 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
        {[proteinCalories, carbCalories, fatCalories].map((value, index) => <span key={index} className={index === 0 ? "bg-chart-1" : index === 1 ? "bg-chart-2" : "bg-chart-3"} style={{ width: `${(value / total) * 100}%` }} />)}
      </div>
      <div className="mt-2 flex justify-between gap-2 text-[10px] text-muted-foreground"><span>P {Math.round(ratios[0]! * 100)}%</span><span>C {Math.round(ratios[1]! * 100)}%</span><span>F {Math.round(ratios[2]! * 100)}%</span></div>
    </div>}
  </div>;
}
