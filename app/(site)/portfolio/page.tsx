import { defaults as copy } from "@/lib/cms/content/portfolio";
import { PageIntro } from "@/components/pages/PageParts";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { PortfolioStats } from "@/components/portfolio/PortfolioStats";
import { PortfolioInsights } from "@/components/portfolio/PortfolioInsights";
import { PortfolioContact } from "@/components/portfolio/PortfolioContact";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata() {
  const { seoTitle, seoDescription } = copy;
  return pageMetadata(seoTitle, seoDescription, "/portfolio");
}

export default function PortfolioPage() {
  return (
    <>
      <PageIntro
        label="Portfolio"
        title={copy.title}
        description={copy.description}
      />

      <div id="page-content" className="section-container">
        <PortfolioStats />
        <PortfolioGallery />
        <PortfolioInsights />
        <PortfolioContact />
      </div>
    </>
  );
}
