import { defaults as copy } from "@/lib/cms/content/service-layout";
import Link from "next/link";
import { BrandHeading } from "@/components/ui/BrandHeading";
import type { serviceDetails } from "@/lib/service-details";
import styles from "./ServiceDetails.module.css";

export function ServiceDetails({ slug, details }: { slug: keyof typeof serviceDetails; details: (typeof serviceDetails)[keyof typeof serviceDetails] }) {
  const isGraphicDesign = slug === "graphic-design";
  return <div className={styles.expansion}>
    {!isGraphicDesign && <section className={`section-container ${styles.section}`} aria-labelledby="service-fit-heading">
      <div className={styles.heading}><div><p className={styles.eyebrow}>{copy.paragraph}</p><h2 id="service-fit-heading"><BrandHeading text={copy.heading} /></h2></div><p>{details.introduction}</p></div>
      <div className={styles.scenarios}>{details.situations.map(([title, description]) => <article key={title}><div className={styles.cardTop}><span className={styles.motif} aria-hidden="true"><i /><i /><i /></span></div><h3>{title}</h3><p>{description}</p></article>)}</div>
    </section>}
    <section className={`section-container ${styles.section}`} aria-labelledby="service-deliverables-heading">
      <div className={styles.deliverables}><div className={styles.deliverablesIntro}>{!isGraphicDesign && <p className={styles.eyebrow}>{copy.paragraph2}</p>}<h2 id="service-deliverables-heading"><BrandHeading text={isGraphicDesign ? "Graphic Design & Branding Deliverables" : "Know what you’re working towards."} /></h2><p>{copy.paragraph3}</p>{!isGraphicDesign && <div className={styles.scopeNote}><span aria-hidden="true">✓</span><p>{copy.paragraph4}<br />{copy.paragraph5}<br />{copy.paragraph6}</p></div>}</div><ol className={styles.deliverableList}>{details.deliverables.map(([title, description]) => <li key={title}><div><h3>{title}</h3><p>{description}</p></div></li>)}</ol></div>
    </section>
    {!isGraphicDesign && <section className={`section-container ${styles.section}`} aria-labelledby="service-preparation-heading"><div className={styles.preparation}><div><p className={styles.eyebrow}>{copy.paragraph7}</p><h2 id="service-preparation-heading"><BrandHeading text={copy.heading2} /></h2><p>{copy.paragraph8}</p><Link href="/contact" className={styles.textLink}>{copy.linkText}</Link></div><div className={styles.brief}><div className={styles.briefHeader}><span>{copy.label}</span><span>{copy.label2}</span></div><ul>{details.preparation.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul><p>{copy.paragraph9}</p></div></div></section>}
    <section className={`section-container ${styles.section}`} aria-labelledby="service-support-heading"><div className={styles.support}><div><p className={styles.eyebrow}>{copy.paragraph10}</p><h2 id="service-support-heading"><BrandHeading text={details.support[0]} /></h2></div><div><p>{details.support[1]}</p><Link href="/contact" className={styles.button}>{copy.linkText2}</Link></div></div></section>
  </div>;
}
