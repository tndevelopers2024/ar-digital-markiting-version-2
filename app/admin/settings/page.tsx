import Link from "next/link";
import { StudioHeader } from "@/components/admin/StudioHeader";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { requireEditor } from "@/lib/cms/auth";
import { defaults } from "@/lib/cms/content/contact-details";
import { readSiteSettings } from "@/lib/cms/settings";
import { config } from "@/lib/config";
import { site } from "@/lib/site";

export default async function AdminSettingsPage() {
  await requireEditor();
  const current = await readSiteSettings();

  return (
    <>
      <StudioHeader />
      <div className="cms-shell">
        <Link href="/admin" className="cms-back">
          <span aria-hidden="true">←</span> Blog posts
        </Link>
        <SettingsForm
          initial={current}
          defaults={defaults}
          statusInfo={{
            siteUrl: config.url,
            indexable: site.indexable,
            enquiriesReady: Boolean(
              process.env.ENQUIRY_WEBHOOK_URL &&
                process.env.ENQUIRY_WEBHOOK_TOKEN,
            ),
          }}
        />
      </div>
    </>
  );
}
