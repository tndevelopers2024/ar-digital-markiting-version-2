"use client";
import { defaults as copy } from "@/lib/cms/content/home-banner";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./GrowthBanner.module.css";

export function GrowthBanner() {
  const [paused, setPaused] = useState(false);
  return <section className={`section-container ${styles.section}`} aria-labelledby="growth-banner-heading">
    <div className={styles.banner}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{copy.paragraph}</p>
        <h2 id="growth-banner-heading">{copy.heading}<br/><span>{copy.label}</span></h2>
        <p className={styles.description}>{copy.paragraph2}</p>
        <Button href="/contact">{copy.buttonText}</Button>
      </div>
      <div className={styles.artwork}>
      <div className={styles.visual} aria-hidden="true" data-paused={paused || undefined}>
        <div className={styles.ring}/>
        <div className={`${styles.orbiter} ${styles.search}`}><span>{copy.label2}</span></div>
        <div className={`${styles.orbiter} ${styles.social}`}><span>{copy.label3}</span></div>
        <div className={`${styles.orbiter} ${styles.ads}`}><span>{copy.label4}</span></div>
        <div className={styles.center}>{copy.text}<br/>{copy.text2}</div>
        <p>{copy.paragraph3}</p>
      </div>
      <button type="button" className={styles.pause} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? "Resume animation" : "Pause animation"}</button>
      </div>
    </div>
  </section>;
}
