import { defaults } from "@/lib/cms/content/header-images";
import Image from "next/image";
import Link from "next/link";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import styles from "./PageHero.module.css";

type Crumb = { label: string; href?: string };
const images: Record<string, string> = defaults;
export function PageHero({ title, description, breadcrumbs, imageSrc, imageKey = "services", hidePrimaryAction = false, primaryActionLabel, hideSecondaryAction = false }: { title: string; description: string; breadcrumbs: readonly Crumb[]; imageKey?: string; imageSrc?: string; hidePrimaryAction?: boolean; primaryActionLabel?: string; hideSecondaryAction?: boolean }) {
  return <header className={`section-container ${styles.hero}`}>
    <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, ...breadcrumbs])}/>
    <div className={styles.photo} aria-hidden="true"><Image src={imageSrc ?? images[imageKey] ?? `/images/pages/${imageKey}.webp`} alt="" fill sizes="(max-width: 767px) 100vw, 60vw" preload /></div>
    <div className={styles.content}>
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/">Home</Link>{breadcrumbs.map((crumb, index) => <span className={styles.crumb} key={`${crumb.label}-${index}`}><span aria-hidden="true">/</span>{crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}</span>)}</nav>
    <h1><BrandHeading text={title}/></h1>
    <p className={styles.description}>{description}</p>
    <div className={styles.actions}>{!hidePrimaryAction && <Link href={imageKey === "contact" ? "#page-content" : "/contact"} className={styles.primary}>{primaryActionLabel ?? (imageKey === "contact" ? "Tell us about your project" : "Let’s talk about your goals")}</Link>}{!hideSecondaryAction && <Link href="/services" className={styles.secondary}>Explore services</Link>}</div>
    </div>
  </header>;
}
