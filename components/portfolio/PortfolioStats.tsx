import { defaults as copy } from "@/lib/cms/content/portfolio-approach";
import { BrandHeading } from "@/components/ui/BrandHeading";
import styles from "./Portfolio.module.css";

export function PortfolioStats() {
  return <section className={styles.statsBanner} aria-labelledby="portfolio-approach-heading">
    <div className={styles.bannerHeader}>
      <h2 id="portfolio-approach-heading"><BrandHeading text={copy.heading} /></h2>
      <p className={styles.bannerLead}>{copy.paragraph}</p>
    </div>
    <div className={styles.statsGrid}>
      {copy.items.map(([, title, copy]) => <div key={title} className={styles.statCard}><span className={styles.statLabel}>{title}</span><p className={styles.statDesc}>{copy}</p></div>)}
    </div>
  </section>;
}
