import { defaults as copy } from "@/lib/cms/content/content-marketing";
import { CampaignServicePage } from "@/components/services/CampaignServicePage";
import { pageMetadata } from "@/lib/page-metadata";
import { JsonLd } from "@/components/ui/JsonLd";
import { serviceSchema } from "@/lib/structured-data";

const path = "/services/content-marketing";

export function generateMetadata() {
  const { title, description } = copy;
  return pageMetadata(title, description, path);
}

export default function ContentMarketingPage() {
  const { title, description } = copy;

  return (
    <>
      <JsonLd data={serviceSchema(title, description, path)} />
      <CampaignServicePage title={title} description={description} imageKey="digital-marketing" sections={copy.sections} />
    </>
  );
}
