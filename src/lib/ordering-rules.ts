import { z } from "zod";

export const guestSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(120),
  phone: z.string().trim().refine((value) => /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 10 && value.replace(/\D/g, "").length <= 15, "Enter a valid phone number."),
  email: z.union([z.email(), z.literal("")]).optional(),
});

// Launch defaults mirror store_settings; authoritative order validation belongs on the server.
export function validateLeadTime(
  type: "meal" | "day" | "week",
  pickupAt: string,
  now: Date,
  leadHours = { day: 24, week: 48 },
  singleLeadMinutes = 30,
) {
  const pickup = Date.parse(pickupAt);
  if (!Number.isFinite(pickup) || pickup < now.getTime()) throw new Error("Choose a future pickup time.");
  if (type === "meal" && pickup - now.getTime() < singleLeadMinutes * 60000) {
    throw new Error(`Single meals need ${singleLeadMinutes} minutes’ notice.`);
  }
  if (type !== "meal" && pickup - now.getTime() < leadHours[type] * 3600000) {
    throw new Error(`${type === "day" ? "Day" : "Week"} plans need ${leadHours[type]} hours’ notice.`);
  }
  // Hours, slots and capacity must be validated separately before order creation.
  return pickup;
}
