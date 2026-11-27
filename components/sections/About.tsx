import Image from "next/image";
import Link from "next/link";
import { homeImages } from "@/lib/config";
import styles from "./About.module.css";

export function About() {
  return <section id="about" className={`section-container ${styles.section}`} aria-labelledby="about-heading">
    <div className={styles.text}>
    <header className={styles.heading}>
      <span className={styles.label}>About</span>
      <h2 id="about-heading">AR Digital<br/><span className={styles.red}>Marketing</span></h2>
    </header>
    <div className={styles.copy}>
      <p>As a digital marketing company in Mumbai, we help businesses get discovered, build trust, and turn online interest into enquiries. Our digital marketing services bring search engine optimisation (SEO), paid advertising, social media marketing, and conversion-focused websites into one connected marketing plan.</p>
      <p>As a digital marketing agency, we start by understanding your business, your audience, and the goals you want to achieve. With our digital marketing expertise, we identify the right channels, messages, and customer journeys for your goals and define what success should look like.</p>
      <p>From campaign planning to ongoing optimisation, you get clear communication, useful reporting, and a team that keeps exploring what could work better.</p>
      <Link href="/about" className={styles.link}>More about us <span aria-hidden="true"></span></Link>
    </div>
    </div>
    <figure className={styles.photo}><Image {...homeImages.strategy} alt={homeImages.strategy.alt} fill sizes="(max-width: 767px) 100vw, 45vw"/></figure>
  </section>;
}
