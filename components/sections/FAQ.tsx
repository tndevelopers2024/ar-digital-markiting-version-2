import { defaults as copy } from "@/lib/cms/content/home-faq";
import Link from "next/link";

import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
export function FAQ() {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: copy.questions.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };
  return <Section id="faq" className="faq section-container batch-section"><JsonLd data={schema}/><div className="faq-layout"><div className="faq-intro" data-reveal><h2 id="faq-heading">{copy.heading}<span>{copy.label}</span></h2><p className="section-description">{copy.paragraph}<br className="description-break"/>{" "}{copy.paragraph2}</p><div className="faq-contact"><p>{copy.contact}</p><Link href="/contact">{copy.action}</Link></div></div><Accordion items={copy.questions} openOnHover/></div></Section>;
}
