import { Section } from "@/components/ui/Section";

const reasons = [
  {
    title: "Strategic Digital Marketing Expertise",
    description: "We bring together creativity, data analysis, and digital marketing expertise and build strategies that align with your business goals.",
  },
  {
    title: "End-to-End Digital Marketing Services",
    description: "Our digital agency offers a range of services, including SEO, performance marketing, and social media marketing, all under one roof.",
  },
  {
    title: "Results-Driven Digital Agency",
    description: "As a digital marketing company, we focus on generating quality leads, improving conversions, and maximising ROI to deliver the best outcome.",
  },
  {
    title: "Strategies Tailored for Your Business",
    description: "We create customised marketing strategies based on your industry, audience, and business objectives to help you achieve your goals.",
  },
  {
    title: "Your Growth is our Priority",
    description: "As a top digital marketing agency in Mumbai, our team works to build a stronger digital presence and build a customer base for your business growth.",
  },
];

export function WhyChooseUs() {
  return (
    <Section id="why-us" className="section-container batch-section">
      <div className="centered-heading" data-reveal>
        <h2 id="why-us-heading">Why Choose <span>AR Digital?</span></h2>
      </div>
      <div className="why-us-grid">
        {reasons.map(({ title, description }) => (
          <article key={title} data-reveal>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
