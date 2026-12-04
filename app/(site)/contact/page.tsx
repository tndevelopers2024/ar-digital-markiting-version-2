import { defaults as copy } from "@/lib/cms/content/contact";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/pages/PageParts";
import { ContactForm } from "@/components/pages/ContactForm";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { pageMetadata } from "@/lib/page-metadata";
import { contactDetails } from "@/lib/cms/contacts";
import styles from "./ContactPage.module.css";
export function generateMetadata() {
  const { seoTitle, seoDescription } = copy;
  return pageMetadata(seoTitle, seoDescription, "/contact");
}

export default async function ContactPage() {
  const site = await contactDetails();
  const { steps, questions } = copy;

  return <>
    <PageIntro label="Contact us" title={copy.title} description={copy.description} hideSecondaryAction />
    <section id="page-content" className={`section-container ${styles.layout}`} aria-label="Start a project conversation">
      <aside className={styles.intro}>
        <figure className={styles.photo}><Image src={copy.image} alt={copy.imageDescription} width={1536} height={1024} sizes="(max-width: 600px) 100vw, 40vw" /><figcaption><strong>{copy.emphasis}<br />{copy.emphasis2}</strong><span>{copy.label}</span></figcaption></figure>
        <div className={styles.contactDetails}>
          <div className={styles.contactCard}>
            <span>{site.address.label}</span>
            <strong>{site.address.line1}</strong>
            <p>{site.address.line2}, {site.address.city}</p>
          </div>
          <div className={styles.contactCard}>
            <span>{site.phones.dubai.label}</span>
            <a href={site.phones.dubai.href}>{site.phones.dubai.display}</a>
          </div>
          <div className={styles.contactCard}>
            <span>{site.phones.india.label}</span>
            <a href={site.phones.india.href}>{site.phones.india.display}</a>
          </div>
          <div className={styles.contactCard}>
            <span>{site.whatsapp.label}</span>
            <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">{site.whatsapp.display}</a>
          </div>
        </div>
        {site.email && <p className={styles.email}>{copy.paragraph}<a href={`mailto:${site.email}`}>{site.email}</a></p>}
      </aside>
      <div className={styles.formShell}><ContactForm /></div>
    </section>
    <section className={`section-container ${styles.process}`} aria-labelledby="contact-next-title"><div className={styles.heading}><div><p className={styles.eyebrow}>{copy.paragraph2}</p><h2 id="contact-next-title"><BrandHeading text={copy.heading} /></h2></div><p>{copy.paragraph3}</p></div><div className={styles.steps}>{steps.map(([title,copy])=><article className={styles.step} key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className={`section-container ${styles.faq}`} aria-labelledby="contact-faq-title"><div className={styles.heading}><p className={styles.eyebrow}>{copy.paragraph4}</p><h2 id="contact-faq-title"><BrandHeading text={copy.heading2} /></h2><p>{copy.paragraph5}</p><Link href="/services">{copy.linkText}</Link></div><div className={styles.questions}>{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
  </>;
}
