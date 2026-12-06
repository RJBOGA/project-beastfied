import { describe, expect, it } from "vitest";
import { filterMeals, hasCompleteNutrition, type Meal } from "@/lib/menu";
import { mealSchema, assertAdmin } from "@/lib/menu-schema";
import { guestSchema, validateLeadTime } from "@/lib/ordering-rules";

const meal: Meal = {
  id: "ca4508b3-e876-46ef-bb56-d28a42490fc6", category_id: "962b8e98-5d57-4844-96d8-e7e4ac5ce933",
  name: "Cajun BBQ", description: "Grilled chicken and broccoli", price_cents: 1500,
  calories: 530, protein_g: 45, carbs_g: 73, fat_g: 6, dietary_tags: ["Gluten-Free"],
  image_url: null, published: true, sold_out: false, nutrition_verified: false, customization_verified: false,
  source_kind: "own", source_reference: "workbook row 5", required_customizations: "Carbs", optional_customizations: "Extra protein",
  sort_order: 3, created_at: "2026-12-06T00:00:00Z", updated_at: "2026-12-06T00:00:00Z",
};
const now = new Date("2026-12-06T05:00:00Z");

describe("Launch ordering rules", () => {
  it("requires a guest name even without an account", () => {
    expect(guestSchema.safeParse({ name: " ", phone: "9135550100" }).success).toBe(false);
    expect(guestSchema.safeParse({ name: "RJ", phone: "9135550100" }).success).toBe(true);
  });
  it("requires a valid guest phone", () => {
    expect(guestSchema.safeParse({ name: "RJ", phone: "" }).success).toBe(false);
    expect(guestSchema.safeParse({ name: "RJ", phone: "not a phone" }).success).toBe(false);
    expect(guestSchema.safeParse({ name: "RJ", phone: "(913) 555-0100" }).success).toBe(true);
  });
  it("allows a same-day single meal at the 30-minute boundary", () => {
    expect(() => validateLeadTime("meal", "2026-12-06T05:29:59Z", now)).toThrow("30 minutes");
    expect(validateLeadTime("meal", "2026-12-06T05:30:00Z", now)).toBe(Date.parse("2026-12-06T05:30:00Z"));
  });
  it("requires 24 hours for a day plan", () => {
    expect(() => validateLeadTime("day", "2026-12-07T04:59:59Z", now)).toThrow("24 hours");
    expect(validateLeadTime("day", "2026-12-07T05:00:00Z", now)).toBe(Date.parse("2026-12-07T05:00:00Z"));
  });
  it("requires 48 hours for a week plan", () => {
    expect(() => validateLeadTime("week", "2026-12-08T04:59:59Z", now)).toThrow("48 hours");
    expect(validateLeadTime("week", "2026-12-08T05:00:00Z", now)).toBe(Date.parse("2026-12-08T05:00:00Z"));
  });
  it("rejects invalid and past pickup dates", () => {
    expect(() => validateLeadTime("meal", "invalid", now)).toThrow();
    expect(() => validateLeadTime("meal", "2026-12-05T05:00:00Z", now)).toThrow();
  });
});

describe("Menu data and permissions", () => {
  it("allows only admins to mutate the menu", () => {
    expect(() => assertAdmin(false)).toThrow("Only an admin");
    expect(() => assertAdmin(true)).not.toThrow();
  });
  it("rejects negative and fractional-cent prices", () => {
    expect(mealSchema.safeParse({ ...meal, price_cents: -1 }).success).toBe(false);
    expect(mealSchema.safeParse({ ...meal, price_cents: 1500.5 }).success).toBe(false);
    expect(mealSchema.safeParse(meal).success).toBe(true);
  });
  it("preserves missing nutrition instead of treating it as zero", () => {
    expect(hasCompleteNutrition({ ...meal, protein_g: null })).toBe(false);
    expect(hasCompleteNutrition({ ...meal, protein_g: 0 })).toBe(true);
    expect(mealSchema.parse({ ...meal, protein_g: null }).protein_g).toBeNull();
  });
  it("combines category, ingredient search and dietary filters", () => {
    const other = { ...meal, id: "other", category_id: "other", dietary_tags: ["Vegan"] };
    expect(filterMeals([meal, other], meal.category_id, " BROCCOLI ", "Gluten-Free", "menu").map((row) => row.id)).toEqual([meal.id]);
    expect(filterMeals([meal], "all", "salmon", "all", "menu")).toEqual([]);
  });
  it("filters meals carrying the Contains Nuts allergen warning", () => {
    const pancakes = { ...meal, id: "pancakes", dietary_tags: ["Contains Nuts"] };
    expect(filterMeals([meal, pancakes], "all", "", "Contains Nuts", "menu").map((row) => row.id)).toEqual(["pancakes"]);
  });
  it("sorts highest protein with unknown nutrition last without changing the source", () => {
    const rows = [{ ...meal, id: "unknown", protein_g: null }, meal, { ...meal, id: "higher", protein_g: 70 }];
    expect(filterMeals(rows, "all", "", "all", "protein").map((row) => row.id)).toEqual(["higher", meal.id, "unknown"]);
    expect(rows[0]?.id).toBe("unknown");
  });
});