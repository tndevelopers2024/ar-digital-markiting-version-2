import { defaults as copy } from "@/lib/cms/content/team";
import { PageIntro, PageCTA } from "@/components/pages/PageParts";
import { Team } from "@/components/sections/Team";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { pageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  const { seoTitle, seoDescription } = copy;
  return pageMetadata(seoTitle, seoDescription, "/team");
}
export default function TeamPage() {
  return <div className="team-page"><PageIntro label="Our team" title={copy.title} description={copy.description} /><div id="page-content"><Team /></div>
    <section className="inner-section section-container team-working"><div className="bespoke-heading"><h2><BrandHeading text={copy.heading} /></h2><p>{copy.paragraph}<br />{copy.paragraph2}</p></div><div>{copy.items.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></section><PageCTA title={copy.title2} /></div>;
}
