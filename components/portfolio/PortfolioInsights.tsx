import { defaults as copy } from "@/lib/cms/content/portfolio-blogs";
import { BlogCards } from "@/components/pages/BlogCards";
import { BrandHeading } from "@/components/ui/BrandHeading";
import styles from "./Portfolio.module.css";
export function PortfolioInsights() {
  return <section className={styles.insightsSection} aria-labelledby="portfolio-insights-heading">
    <div className="bespoke-heading"><h2 id="portfolio-insights-heading"><BrandHeading text={copy.heading} /></h2><p>{copy.paragraph}<br />{copy.paragraph2}</p></div>
    <BlogCards showImages={false} limit={3} />
  </section>;
}
