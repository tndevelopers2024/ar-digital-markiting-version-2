import { defaults as copy } from "@/lib/cms/content/team-roles";
import { Section } from "@/components/ui/Section";

export function Team() {
  const { roles } = copy;

 return <Section id="team" className="team section-container batch-section"><div className="section-heading" data-reveal><div><h2 id="team-heading">{copy.heading}<br/><span>{copy.label}</span></h2></div></div><div className="production-roles">{roles.map(([role,title,description])=><article key={role}><span>{role}</span><h3>{title}</h3><p>{description}</p></article>)}</div></Section>;
}
