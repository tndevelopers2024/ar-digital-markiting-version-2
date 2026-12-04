import { defaults as copy } from "@/lib/cms/content/terms-and-conditions";
import Link from "next/link";
import { PageIntro, PageCTA } from "@/components/pages/PageParts";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { config } from "@/lib/config";
import { pageMetadata } from "@/lib/page-metadata";
import { contactDetails } from "@/lib/cms/contacts";

export function generateMetadata() {
  const { seoTitle, seoDescription } = copy;
  return pageMetadata(seoTitle, seoDescription, "/terms-and-conditions");
}

export default async function TermsAndConditionsPage() {
  const site = await contactDetails();
  const { termsSections, keyPoints } = copy;

  return (
    <>
      <PageIntro
        label="Terms and conditions"
        title={copy.title}
        description={copy.description}
      />
      <div id="page-content" className="section-container blog-article-layout">
        <aside aria-label="Terms and conditions sections">
          <p>{copy.paragraph}</p>
          {termsSections.map(section => (
            <Link key={section.id} href={`#${section.id}`}>
              {section.title}
            </Link>
          ))}
        </aside>
        <article className="blog-article">
          <p className="article-byline">
            {config.name}{copy.paragraph2}</p>
          {termsSections.map(section => (
            <section id={section.id} key={section.id}>

              <h2>
                <BrandHeading text={section.title} />
              </h2>
              {section.paragraphs.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <section className="article-checklist">
            <h2>
              <BrandHeading text={copy.heading} />
            </h2>
            <ul>
              {keyPoints.map(point => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
          <section className="article-takeaway">
            <span>{copy.label}</span>
            <p>{copy.paragraph3}</p>
            <p>
              <strong>{site.address.label}:</strong> {site.address.full}
              <br />
              <strong>{site.phones.dubai.label}:</strong> <a href={site.phones.dubai.href}>{site.phones.dubai.display}</a> ·{" "}
              <strong>{site.phones.india.label}:</strong> <a href={site.phones.india.href}>{site.phones.india.display}</a> ·{" "}
              <strong>{site.whatsapp.label}:</strong> <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">{site.whatsapp.display}</a>
            </p>
            {site.email ? (
              <a href={`mailto:${site.email}`}>{copy.text}{site.email}</a>
            ) : (
              <Link href="/contact">{copy.linkText}</Link>
            )}
          </section>
          <Link className="inner-text-link" href="/privacy-policy">{copy.linkText2}</Link>
        </article>
      </div>
      <PageCTA title={copy.title2} />
    </>
  );
}
