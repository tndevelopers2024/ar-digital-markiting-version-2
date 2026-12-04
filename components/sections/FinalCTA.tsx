import { defaults as copy } from "@/lib/cms/content/home-contact";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { contactDetails } from "@/lib/cms/contacts";
import styles from "./FinalCTA.module.css";
export async function FinalCTA() {
  const site = await contactDetails();

  return <Section id="contact" className={`section-container ${styles.section}`}>
    <div className={styles.panel}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>{copy.paragraph}</p>
        <h2 id="contact-heading">{copy.heading}<br/>{copy.heading2}<br/><span>{copy.label}</span></h2>
        <p className={styles.description}>{copy.paragraph2}</p>
        <div className={styles.contactMeta}>
          <p><strong>{site.address.label}:</strong> {site.address.full}</p>
          <p><strong>{site.phones.dubai.label}:</strong> <a href={site.phones.dubai.href}>{site.phones.dubai.display}</a></p>
          <p><strong>{site.phones.india.label}:</strong> <a href={site.phones.india.href}>{site.phones.india.display}</a></p>
          <p><strong>{site.whatsapp.label}:</strong> <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">{site.whatsapp.display}</a></p>
        </div>
      </div>
      <div className={styles.audit}>
        <div className={styles.auditTop}><span>{copy.label2}</span></div>
        <h3>{copy.subheading}<br/>{copy.subheading2}</h3>
        <p>{copy.paragraph3}</p>
        <ul>
          <li><div><strong>{copy.emphasis}</strong><p>{copy.paragraph4}</p></div></li>
          <li><div><strong>{copy.emphasis2}</strong><p>{copy.paragraph5}</p></div></li>
          <li><div><strong>{copy.emphasis3}</strong><p>{copy.paragraph6}</p></div></li>
        </ul>
        <Button href="/contact" className={styles.cta}>{copy.buttonText}</Button>
        <p className={styles.note}>{copy.paragraph7}</p>
      </div>
    </div>
  </Section>;
}
