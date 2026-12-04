import { Experience } from "@/components/ui/Experience";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Industries } from "@/components/sections/Industries";
import { GrowthBanner } from "@/components/sections/GrowthBanner";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { Insights } from "@/components/sections/Insights";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { config } from "@/lib/config";
import { defaults } from "@/lib/cms/content/home-hero";
import { contactDetails } from "@/lib/cms/contacts";
export function generateMetadata() {
  const { seoTitle: title, seoDescription: description } = defaults;
  return {title,description,openGraph:{title,description,url:config.url,siteName:config.name,locale:"en_US",type:"website"},twitter:{card:"summary_large_image" as const,title,description}};
}
export default async function Home() {
  const {email} = await contactDetails();
  const {seoDescription} = defaults;
  const organization = { "@context": "https://schema.org", "@type": "Organization", name: config.name, url: config.url, ...(email ? {email} : {}), description: seoDescription, knowsAbout: config.services };
  return <><JsonLd data={organization}/><Experience/><Navbar/><main id="main" className="homepage"><Hero/><Services/><WhyChooseUs/><About/><HowWeWork homepage/><Industries/><Testimonials/><FAQ/><Insights/><GrowthBanner/><FinalCTA/></main><Footer showInvitation={false}/></>;
}
