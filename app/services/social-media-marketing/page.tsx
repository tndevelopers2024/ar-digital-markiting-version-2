import { defaults as copy } from "@/lib/cms/content/social-media-marketing";
import { CampaignServicePage } from "@/components/services/CampaignServicePage";
import { pageMetadata } from "@/lib/page-metadata";
import { JsonLd } from "@/components/ui/JsonLd";
import { serviceSchema } from "@/lib/structured-data";

const path = "/services/social-media-marketing";

export function generateMetadata() {
  const { title, description } = copy;
  return pageMetadata(title, description, path);
}

export default function SocialMediaMarketingPage() {
  const { title, description } = copy;

  return (
    <>
      <JsonLd data={serviceSchema(title, description, path)} />
      <CampaignServicePage title={title} description={description} imageKey="project-social" sections={copy.sections} />
    </>
  );
}
