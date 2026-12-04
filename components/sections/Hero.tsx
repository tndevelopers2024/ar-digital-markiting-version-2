import type { CSSProperties } from "react";
import { defaults as copy } from "@/lib/cms/content/home-hero";
import Link from "next/link";
import styles from "./MarketingHero.module.css";

export function Hero() {
  return <section id="hero" className={`section-container ${styles.hero}`} aria-labelledby="hero-heading">
    <div className={styles.backdrop} style={{ "--banner-image": `url("${copy.backgroundImage}")` } as CSSProperties} aria-hidden="true" />
    <div className={styles.copy}>
      <h1 id="hero-heading" className={styles.title}>{copy.headlineFirstLine}<br/>{copy.headlineSecondLine}<br/><span>{copy.headlineAccent}</span></h1>
      <p className={styles.description}>{copy.introduction}</p>
      <div className={styles.actions}><Link href="#services" className={styles.primary}>{copy.serviceButton}</Link><Link href="/contact" className={styles.secondary}>{copy.contactButton}<span aria-hidden="true">→</span></Link></div>
    </div>
    <div className={styles.visual} tabIndex={0} role="img" aria-label="Illustrative marketing plan connecting search, paid ads, and social content to a customer enquiry. This is a concept, not live performance data.">
      <div className={styles.board} aria-hidden="true">
        <div className={styles.boardHeader}><span className={styles.boardBrand}>{copy.studioMark}<span>{copy.studioLabel}</span></span><span className={styles.live}>{copy.boardLabel}</span></div>
        <div className={styles.boardIntro}><span>{copy.journeyLabel}</span><h2>{copy.boardHeading}<br/><span>{copy.boardAccent}</span></h2><p>{copy.boardIntroduction}</p></div>
        <div className={styles.chart}><div className={styles.grid}/><svg viewBox="0 0 440 150" fill="none"><path className={styles.growthLine} pathLength="1" d="M0 135C35 135 40 105 78 110S125 140 164 83 210 106 250 63 310 85 345 35 395 48 440 8" stroke="#285eae" strokeWidth="3"/><path d="M0 135C35 135 40 105 78 110S125 140 164 83 210 106 250 63 310 85 345 35 395 48 440 8V150H0Z" fill="url(#marketing-fill)"/><defs><linearGradient id="marketing-fill" x1="220" y1="0" x2="220" y2="150" gradientUnits="userSpaceOnUse"><stop stopColor="#285eae" stopOpacity=".28"/><stop offset="1" stopColor="#285eae" stopOpacity="0"/></linearGradient></defs></svg><div className={styles.chartLabels}><span>{copy.discoverLabel}</span><span>{copy.connectLabel}</span><span>{copy.convertLabel}</span></div></div>
        <div className={styles.channels}><div><span>{copy.searchLabel}</span><strong>{copy.searchHeading}</strong><small>{copy.searchDetail}</small></div><div><span>{copy.campaignsLabel}</span><strong>{copy.campaignsHeading}</strong><small>{copy.campaignsDetail}</small></div><div><span>{copy.contentLabel}</span><strong>{copy.contentHeading}</strong><small>{copy.contentDetail}</small></div></div>
        <div className={styles.boardFooter}>{copy.boardFooter}<span>{copy.conceptLabel}</span></div>
      </div>
    </div>
  </section>;
}
