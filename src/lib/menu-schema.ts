import { z } from "zod";

const nutrition = z.number().finite().min(0).max(100000).nullable();
export const mealSchema = z.object({
  id: z.uuid().optional(),
  updated_at: z.string().optional(),
  name: z.string().trim().min(1).max(160),
  category_id: z.uuid(),
  description: z.string().max(5000),
  price_cents: z.number().int().min(0).max(1000000),
  calories: nutrition,
  protein_g: nutrition,
  carbs_g: nutrition,
  fat_g: nutrition,
  dietary_tags: z.array(z.string().trim().min(1).max(80)).max(20),
  required_customizations: z.string().max(5000),
  optional_customizations: z.string().max(5000),
  published: z.boolean(),
  sold_out: z.boolean(),
});
export type MealInput = z.infer<typeof mealSchema>;

export function assertAdmin(isAdmin: boolean) {
  if (!isAdmin) throw new Error("Only an admin can change the menu.");
}