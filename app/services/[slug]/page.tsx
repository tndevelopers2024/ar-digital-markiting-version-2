import { CampaignServicePage } from "@/components/services/CampaignServicePage";
import { webContent, serviceContent } from "@/lib/cms/service-content";
import { BrandHeading } from "@/components/ui/BrandHeading";
import { PageHero } from "@/components/pages/PageHero";
import { PageImage } from "@/components/pages/PageImage";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { servicePages, siteFeatures } from "@/lib/config";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { ServiceDetails } from "@/components/services/ServiceDetails";
import { serviceExperiences } from "@/components/services/ServiceExperience";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMetadata } from "@/lib/page-metadata";
import { serviceSchema } from "@/lib/structured-data";
type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() { return siteFeatures.servicePages ? servicePages.map(service=>({slug:service.slug})) : []; }
export const dynamicParams = false;
export async function generateMetadata({params}:Props):Promise<Metadata> {
  if (!siteFeatures.servicePages) notFound();
  const {slug}=await params; const service=servicePages.find(item=>item.slug===slug); if(!service) notFound();
  const content = slug === "web-development" ? webContent : serviceContent.find(entry => entry.id === slug)!;
  const {title, description} = content;
  return pageMetadata(title, description, `/services/${slug}`);
}
export default async function ServicePage({params}:Props) {
  if (!siteFeatures.servicePages) notFound();
  const {slug}=await params; const service=servicePages.find(item=>item.slug===slug); if(!service) notFound();
  const content = slug === "web-development" ? webContent : serviceContent.find(entry => entry.id === slug)!;
  const {title, description} = content;
  const structuredData = <JsonLd data={serviceSchema(title, description, `/services/${slug}`)}/>;

  if ("sections" in content) {
    return (
      <>
        {structuredData}
        <CampaignServicePage title={title} description={description} imageKey={slug} sections={content.sections} />
      </>
    );
  }

  const experience=serviceExperiences[service.slug];
  const {Content}=experience;
  const isGraphicDesign = service.slug === "graphic-design";
  const related=experience.related.map(slug=>servicePages.find(item=>item.slug===slug)!);
  return <div className={`bespoke-page bespoke-${experience.layout}`}>{structuredData}
    <PageHero imageKey={slug} title={title} description={description} primaryActionLabel={isGraphicDesign ? "Contact our team" : undefined} hideSecondaryAction={isGraphicDesign} breadcrumbs={[{label:"Services",href:"/services"},{label:title}]}/>
    <PageImage imageKey={service.slug} photo={content.photo}/>
    <section id="service-details" className="bespoke-section section-container" aria-labelledby="service-scope-heading"><div className="bespoke-heading"><h2 id="service-scope-heading"><BrandHeading text={isGraphicDesign ? "Our Graphic Design & Branding Services" : "How We Can Help"}/></h2><p>{isGraphicDesign ? "Choose the graphic design, branding, and digital marketing support that fits your priorities. We agree on the deliverables, timeline, and responsibilities before work begins, keeping your brand strategy aligned with your business goals." : "Choose the support that fits your priorities. We agree on the deliverables, timeline, and responsibilities before work begins."}</p></div><div className="service-scope-grid">{content.features.map(feature=><article key={feature.title}><h3>{feature.title}</h3><p>{feature.description}</p></article>)}</div></section>
    <Content/>
    <ServiceDetails slug={service.slug} details={content.details} />
    <section className="service-faq section-container" aria-labelledby="service-faq-heading"><div className="service-page-section-heading"><h2 id="service-faq-heading"><BrandHeading text="Frequently Asked Questions"/></h2><p>Need more details? <Link href="/contact">Talk to our team</Link></p></div><Accordion items={content.faqs} openOnHover/></section>
    <section className="service-related section-container" aria-labelledby="related-heading"><div className="service-list-header"><h2 id="related-heading"><BrandHeading text="Related Services"/></h2><Link href="/services">All services</Link></div><div className="service-related-grid">{related.map(item=><Link key={item.slug} href={`/services/${item.slug}`}><h3>{item.name}</h3></Link>)}</div></section>
    <section className="service-page-cta section-container"><h2><BrandHeading text={experience.cta}/></h2><p>Tell us what you have in mind. We’ll help turn it into a clear plan.</p><Button href="/contact">{experience.button}</Button></section>
  </div>;
}
