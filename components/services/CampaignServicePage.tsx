import { PageHero } from "@/components/pages/PageHero";
import { BrandHeading } from "@/components/ui/BrandHeading";

type CampaignSection = {
  id: string;
  heading: string;
  description?: string;
  checklist?: readonly string[];
  cards: readonly (readonly [string, string])[];
};

export function CampaignServicePage({ title, description, imageKey, sections }: {
  title: string;
  description: string;
  imageKey: string;
  sections: readonly CampaignSection[];
}) {
  return (
    <>
      <PageHero
        imageKey={imageKey}
        title={title}
        description={description}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: title }]}
        primaryActionLabel="Contact our team"
        hideSecondaryAction
      />
      {sections.map(({ id, heading, description, checklist, cards }) => (
        <section key={id} className="bespoke-section section-container" aria-labelledby={id}>
          <div className="bespoke-heading">
            <h2 id={id}><BrandHeading text={heading} /></h2>
            {description && <p>{description}</p>}
            {checklist && <ul>{checklist.map(item => <li key={item}>{item}</li>)}</ul>}
          </div>
          <div className="service-scope-grid">
            {cards.map(([title, copy]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
