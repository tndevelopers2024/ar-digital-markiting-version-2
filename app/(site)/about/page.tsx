import { defaults as copy } from "@/lib/cms/content/about";
import Link from "next/link";
import { PageIntro, PageCTA } from "@/components/pages/PageParts";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { pageMetadata } from "@/lib/page-metadata";
export function generateMetadata() {
  const { seoTitle, seoDescription } = copy;
  return pageMetadata(seoTitle, seoDescription, "/about");
}

export default function AboutPage() {
  return <>
    <PageIntro label="About us" title={copy.title} description={copy.description} hidePrimaryAction />
    <section className="inner-section section-container">
      <div className="bespoke-heading"><h2><BrandHeading text={copy.heading} /></h2><p>{copy.paragraph}<br />{copy.paragraph2}</p></div>
      <div className="about-values">{copy.items.map(([, title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>
    <section className="inner-section section-container about-next"><div><h2><BrandHeading text={copy.heading2} /></h2><p className="section-description">{copy.paragraph3}</p></div><Link href="/team">{copy.linkText}</Link><Link href="/blogs">{copy.linkText2}</Link></section>
    <PageCTA title={copy.title2} />
  </>;
}
