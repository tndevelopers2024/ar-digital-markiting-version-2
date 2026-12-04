import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { z } from "@/lib/zod";
import { defaults } from "./content/contact-details";
import { collections } from "./db";

const optionalHttps = z
  .string()
  .trim()
  .max(300)
  .refine(
    (value) => !value || /^https:\/\/[^\s\\]+$/i.test(value),
    "Use a full HTTPS URL (starting with https://) or leave blank.",
  );

const phoneField = z
  .string()
  .trim()
  .regex(/^\+?[\d\s()-]{7,24}$/, "Enter a valid phone number with country code.");

export const siteSettingsSchema = z.object({
  email: z
    .string()
    .trim()
    .max(254)
    .refine(
      (value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      "Enter a valid email address or leave blank.",
    ),
  addressLabel: z.string().trim().min(1, "Add an address label.").max(80),
  line1: z.string().trim().min(1, "Add street/building address.").max(160),
  line2: z.string().trim().max(160),
  city: z.string().trim().min(1, "Add city and country.").max(120),
  dubaiLabel: z.string().trim().min(1, "Add Dubai phone label.").max(60),
  dubaiPhone: phoneField,
  indiaLabel: z.string().trim().min(1, "Add India phone label.").max(60),
  indiaPhone: phoneField,
  whatsappLabel: z.string().trim().min(1, "Add WhatsApp label.").max(60),
  whatsappPhone: phoneField,
  instagramUrl: optionalHttps,
  linkedinUrl: optionalHttps,
  behanceUrl: optionalHttps,
});

export type SiteSettings = z.infer<typeof siteSettingsSchema>;

export const readSiteSettings = cache(async (): Promise<SiteSettings> => {
  await connection();
  const { settings } = await collections();
  const rows = await settings.find({}).toArray();
  const overrides = Object.fromEntries(rows.map((row) => [row._id, row.value]));
  return {
    ...defaults,
    ...overrides,
  };
});

export async function saveSiteSettings(
  input: SiteSettings,
): Promise<{ error?: string }> {
  const parsed = siteSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }
  const { settings } = await collections();
  const operations = Object.entries(parsed.data).map(([key, value]) =>
    value === defaults[key as keyof SiteSettings]
      ? { deleteOne: { filter: { _id: key } } }
      : {
          replaceOne: {
            filter: { _id: key },
            replacement: { _id: key, value },
            upsert: true,
          },
        },
  );
  if (operations.length) await settings.bulkWrite(operations);
  return {};
}
