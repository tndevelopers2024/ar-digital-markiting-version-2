"use server";
import { revalidatePath } from "next/cache";
import { requireEditor } from "@/lib/cms/auth";
import { saveSiteSettings, type SiteSettings } from "@/lib/cms/settings";

export async function updateSiteSettings(
  input: SiteSettings,
): Promise<{ error?: string }> {
  await requireEditor();
  try {
    const result = await saveSiteSettings(input);
    if (!result.error) revalidatePath("/", "layout");
    return result;
  } catch (error) {
    console.error("Saving site settings failed:", error);
    return { error: "Could not save settings. Your changes are still here." };
  }
}
