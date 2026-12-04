"use client";
import { defaults as copy } from "@/lib/cms/content/home-industries";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./Industries.module.css";

export function Industries() {
  const { stories } = copy;

  const items = copy.industries;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const reduced = useReducedMotion();
  const playing = !paused && !reduced;
  useEffect(() => {
    if (!playing || engaged) return;
    const timer = window.setInterval(() => { if (!document.hidden) setActive(index => (index + 1) % items.length); }, 8000);
    return () => window.clearInterval(timer);
  }, [playing, engaged, items.length]);
  const item = items[active];
  const story = stories[active];
  return <Section id="industries" className={`industries section-container batch-section ${styles.section}`}>
    <div className={styles.heading}><div><p className={styles.eyebrow}>{copy.paragraph}</p><h2 id="industries-heading">{copy.heading}<br /><span>{copy.label}</span></h2></div><p>{copy.paragraph2}</p></div>
    <div className={styles.showcase} onMouseEnter={() => setEngaged(true)} onMouseLeave={() => setEngaged(false)} onFocusCapture={() => setEngaged(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setEngaged(false); }}>
      <div className={styles.menu}>
        <div className={styles.options} role="group" aria-label="Choose an industry">{items.map((industry,index) => <button type="button" key={industry.name} aria-pressed={active === index} aria-controls="industry-feature" className={styles.option} onClick={() => { setActive(index); setPaused(true); }}><Icon name={industry.icon} /><span>{industry.name}</span></button>)}</div>
        <div className={styles.menuFooter}><p>{copy.paragraph3}<br /><Link href="/contact">{copy.linkText}</Link></p>{!reduced && <button type="button" className={styles.playback} onClick={() => setPaused(value => !value)} aria-label={paused ? "Resume industries" : "Pause industries"}>{paused ? "Play" : "Pause"}</button>}</div>
      </div>
      <div id="industry-feature" className={styles.feature} role="region" aria-label="Featured industry" aria-live={playing ? "off" : "polite"}>
        <div className={styles.photo} key={item.image}><Image src={item.image} alt={story.alt} fill sizes="(max-width: 800px) 100vw, 58vw" /><span className={styles.photoLabel}>{item.name}</span></div>
        <div className={styles.detail}><p className={styles.eyebrow}>{copy.paragraph4}</p><h3>{story.headline}</h3><p className={styles.description}>{story.copy}</p><div className={styles.tags}>{story.focus.map(focus => <span key={focus}>{focus}</span>)}</div><div className={styles.detailFooter}><Link href="/contact">{copy.linkText2}</Link></div></div>
      </div>
    </div>
  </Section>;
}
