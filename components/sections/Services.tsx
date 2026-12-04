import { defaults as copy } from "@/lib/cms/content/home-services";
import Image from "next/image";
import styles from "./ServiceCardImages.module.css";
import Link from "next/link";
import { siteFeatures } from "@/lib/config";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
export function Services() {
  const { items, images } = copy;


  const destinations: Record<string, string> = { seo: "search-engine-optimisation", ads: "performance-marketing", branding: "social-media-marketing", apps: "graphic-design", content: "content-marketing", automation: "web-development" };

  return <Section id="services" className="services section-container batch-section">
    <div className="section-heading" data-reveal><div><h2 id="services-heading">{copy.heading}<span>{copy.label}</span></h2><p className="section-description">{copy.paragraph}<br className="description-break"/>{" "}{copy.paragraph2}</p></div></div>
    <div className="services-grid">{items.map((service, index) => <div key={service.slug} className={`service-slot service-slot-${index}`} data-reveal><Card className={`service-card service-${service.slug} ${styles.card}`} tilt={false}>
      <div className={`${styles.image} ${index < 2 ? styles.featured : ""}`}><Image src={images[service.slug as keyof typeof images].src} alt={images[service.slug as keyof typeof images].alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1100px) 50vw, 33vw"/></div>
      <div className="service-copy"><h3>{service.name}</h3><p className="service-description">{service.description}</p></div>
      <Link className="card-action" href={siteFeatures.servicePages ? `/services/${destinations[service.slug] ?? "web-development"}` : "/contact"}>{siteFeatures.servicePages ? copy.cardLinkText : copy.cardContactText}<span className="sr-only">: {service.name}</span><span className={styles.arrow} aria-hidden="true">→</span></Link>
    </Card></div>)}</div>
    {siteFeatures.servicePages && <Link className="all-services-link" href="/services">{copy.linkText}</Link>}
  </Section>;
}
