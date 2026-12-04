import { defaults as copy } from "@/lib/cms/content/home-about";
import Image from "next/image";
import Link from "next/link";

import styles from "./About.module.css";

export function About() {
  return <section id="about" className={`section-container ${styles.section}`} aria-labelledby="about-heading">
    <div className={styles.text}>
    <header className={styles.heading}>
      <span className={styles.label}>{copy.label}</span>
      <h2 id="about-heading">{copy.heading}<br/><span className={styles.red}>{copy.label2}</span></h2>
    </header>
    <div className={styles.copy}>
      <p>{copy.paragraph}</p>
      <p>{copy.paragraph2}</p>
      <p>{copy.paragraph3}</p>
      <Link href="/about" className={styles.link}>{copy.linkText}<span aria-hidden="true"></span></Link>
    </div>
    </div>
    <figure className={styles.photo}><Image {...copy.photo} alt={copy.photo.alt} fill sizes="(max-width: 767px) 100vw, 45vw"/></figure>
  </section>;
}
