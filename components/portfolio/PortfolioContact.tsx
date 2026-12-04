import { defaults as copy } from "@/lib/cms/content/portfolio-contact";
import { ContactForm } from "@/components/pages/ContactForm";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { contactDetails } from "@/lib/cms/contacts";
import styles from "./Portfolio.module.css";

export async function PortfolioContact() {
  const site = await contactDetails();

  return <section id="contact-section" className={styles.contactSection} aria-labelledby="portfolio-contact-title">
    <div className={styles.contactLayout}>
      <div className={styles.contactInfoSide}>
        <h2 id="portfolio-contact-title"><BrandHeading text={copy.heading} /></h2>
        <p>{copy.paragraph}</p>
        <ul className="project-enquiry-points"><li>{copy.point}</li><li>{copy.point2}</li><li>{copy.point3}</li></ul>
        <div className={styles.contactCardsList}>
          <div className={styles.contactDirectCard}>
            <div className={styles.contactCardCopy}>
              <span>{site.address.label}</span>
              <strong>{site.address.full}</strong>
            </div>
          </div>
          <div className={styles.contactDirectCard}>
            <div className={styles.contactCardCopy}>
              <span>{site.phones.dubai.label}</span>
              <strong><a href={site.phones.dubai.href}>{site.phones.dubai.display}</a></strong>
            </div>
          </div>
          <div className={styles.contactDirectCard}>
            <div className={styles.contactCardCopy}>
              <span>{site.phones.india.label}</span>
              <strong><a href={site.phones.india.href}>{site.phones.india.display}</a></strong>
            </div>
          </div>
          <div className={styles.contactDirectCard}>
            <div className={styles.contactCardCopy}>
              <span>{site.whatsapp.label}</span>
              <strong><a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">{site.whatsapp.display}</a></strong>
            </div>
          </div>
        </div>
        {site.email && <a className="inner-text-link" href={`mailto:${site.email}`}>{site.email}</a>}
      </div>
      <ContactForm />
    </div>
  </section>;
}
