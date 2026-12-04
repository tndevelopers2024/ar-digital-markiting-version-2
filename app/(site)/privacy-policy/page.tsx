import { defaults as copy } from "@/lib/cms/content/privacy-policy";
import Link from "next/link";
import { PageIntro, PageCTA } from "@/components/pages/PageParts";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { config } from "@/lib/config";
import { pageMetadata } from "@/lib/page-metadata";
import { contactDetails } from "@/lib/cms/contacts";

export function generateMetadata() {
  const { seoTitle, seoDescription } = copy;
  return pageMetadata(seoTitle, seoDescription, "/privacy-policy");
}

export default async function PrivacyPolicyPage() {
  const site = await contactDetails();
  const { policySections, summaryPoints } = copy;

  return (
    <>
      <PageIntro
        label="Privacy policy"
        title={copy.title}
        description={copy.description}
      />
      <div id="page-content" className="section-container blog-article-layout">
        <aside aria-label="Privacy policy sections">
          <p>{copy.paragraph}</p>
          {policySections.map(section => (
            <Link key={section.id} href={`#${section.id}`}>
              {section.title}
            </Link>
          ))}
        </aside>
        <article className="blog-article">
          <p className="article-byline">
            {config.name}{copy.paragraph2}</p>
          {policySections.map(section => (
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
              {summaryPoints.map(point => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
          <section className="article-takeaway">
            <span>{copy.label}</span>
            <p>{copy.paragraph3}{" "}
              {config.name}{copy.paragraph4}</p>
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
          <Link className="inner-text-link" href="/terms-and-conditions">{copy.linkText2}</Link>
        </article>
      </div>
      <PageCTA title={copy.title2} />
    </>
  );
}
