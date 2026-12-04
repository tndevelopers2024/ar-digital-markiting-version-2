import { defaults as copy } from "@/lib/cms/content/home-reasons";
import { Section } from "@/components/ui/Section";

export function WhyChooseUs() {
  const { reasons } = copy;

  return (
    <Section id="why-us" className="section-container batch-section">
      <div className="centered-heading" data-reveal>
        <h2 id="why-us-heading">{copy.heading}<span>{copy.label}</span></h2>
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
