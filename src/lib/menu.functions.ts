import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { assertAdmin, mealSchema } from "./menu-schema";

export const getMenu = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("The menu is temporarily unavailable.");
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
  const [meals, categories, settings] = await Promise.all([
    client.from("menu_items").select("id,category_id,name,description,price_cents,calories,protein_g,carbs_g,fat_g,dietary_tags,image_url,published,sold_out,required_customizations,optional_customizations,sort_order,nutrition_verified,customization_verified,source_kind,source_reference,created_at,updated_at").eq("published", true).order("sort_order").order("id").limit(500),
    client.from("categories").select("*").eq("active", true).order("sort_order").order("id").limit(100),
    client.from("store_settings").select("ordering_enabled,pickup_address,day_lead_hours,week_lead_hours").eq("id", true).single(),
  ]);
  if (meals.error || categories.error || settings.error) {
    console.error("Public menu read failed", meals.error?.code, categories.error?.code, settings.error?.code);
    throw new Error("The menu is temporarily unavailable. Please try again.");
  }
  return { meals: meals.data, categories: categories.data, settings: settings.data };
});

export const getStaffMenu = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data: roles, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId).limit(2);
  if (error) throw new Error("Unable to check kitchen access.");
  const isAdmin = roles.some((row) => row.role === "admin");
  const hasAccess = isAdmin || roles.some((row) => row.role === "staff");
  if (!hasAccess) return { hasAccess: false, isAdmin: false, meals: [], categories: [] };
  const [meals, categories] = await Promise.all([
    context.supabase.from("menu_items").select("*").order("sort_order").order("id").limit(500),
    context.supabase.from("categories").select("*").order("sort_order").order("id").limit(100),
  ]);
  if (meals.error || categories.error) throw new Error("Unable to load the kitchen menu.");
  return { hasAccess: true, isAdmin, meals: meals.data, categories: categories.data };
});

export const saveMeal = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => mealSchema.parse(input)).handler(async ({ data, context }) => {
  const { data: admin, error: roleError } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
  assertAdmin(!roleError && admin === true);
  const { id, updated_at, ...values } = data;
  if (id) {
    if (!updated_at) throw new Error("Reload this meal before saving.");
    const { data: meal, error } = await context.supabase.from("menu_items").update({ ...values, nutrition_verified: false, customization_verified: false }).eq("id", id).eq("updated_at", updated_at).select("*").maybeSingle();
    if (error) throw new Error("Unable to save this meal.");
    if (!meal) throw new Error("This meal changed while you were editing. Reload and try again.");
    return meal;
  }
  const { data: meal, error } = await context.supabase.from("menu_items").insert({ ...values, source_kind: "own" }).select("*").single();
  if (error) throw new Error("Unable to create this meal.");
  return meal;
});