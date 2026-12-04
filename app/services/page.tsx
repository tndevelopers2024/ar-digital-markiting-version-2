import { defaults as copy } from "@/lib/cms/content/services";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero } from "@/components/pages/PageHero";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { Button } from "@/components/ui/Button";
import { siteFeatures } from "@/lib/config";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Metadata {
  const {seoTitle, seoDescription:description, shareDescription} = copy;
  const metadata = pageMetadata(seoTitle, description, "/services");
  return {...metadata,openGraph:{...metadata.openGraph,description:shareDescription}};
}

export default function ServicesPage() {
  const { services } = copy;

  if (!siteFeatures.servicePages) notFound();

  return (
    <>
      <PageHero
        title={copy.title}
        description={copy.description}
        breadcrumbs={copy.breadcrumbs}
        primaryActionLabel={copy.primaryActionLabel}
        hideSecondaryAction
      />
      <section id="service-directory" className="section-container service-directory" aria-labelledby="service-list-heading">
        <div className="service-list-header">
          <h2 id="service-list-heading"><BrandHeading text={copy.heading} /></h2>
          <span>{services.length}{copy.label}</span>
        </div>
        <div className="service-directory-grid">
          {services.map(({ name, description, slug, image }) => (
            <Link href={`/services/${slug}`} className="service-directory-card service-directory-photo-card" key={name}>
              <div className="directory-card-image">
                <Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 100vw, 45vw" />
              </div>
              <div className="directory-card-copy">
                <h3>{name}</h3>
                <p>{description}</p>
                <span className="directory-card-link">{copy.label2}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="service-page-cta section-container">
        <h2><BrandHeading text={copy.heading2} /></h2>
        <p>{copy.paragraph}</p>
        <Button href="/contact">{copy.buttonText}</Button>
      </section>
    </>
  );
}
