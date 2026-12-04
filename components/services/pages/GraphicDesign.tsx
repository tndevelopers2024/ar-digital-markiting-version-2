import { defaults as copy } from "@/lib/cms/content/graphic-design-examples";
import { PaletteStudio } from "../ServiceDemos";
import { ServiceHeading } from "../ServiceParts";
export function DesignArtwork(){return <PaletteStudio/>}
export function DesignContent(){
return <><section className="bespoke-section section-container"><ServiceHeading label="ONE IDENTITY. EVERYWHERE IT APPEARS." title={copy.title}>{copy.description}</ServiceHeading><div className="design-deliverables"><article className="design-business-card"><span>{copy.label}</span><strong>{copy.emphasis}<span>®</span></strong><p>{copy.paragraph}<br/>{copy.paragraph2}</p></article><article className="design-social-card"><span>{copy.label2}</span><h3>{copy.subheading}<br/>{copy.subheading2}</h3><p>{copy.paragraph3}</p></article><article className="design-guide-card"><span>{copy.label3}</span><div className="guide-type">{copy.text}</div><div className="guide-lines"><i/><i/><i/></div><p>{copy.paragraph4}</p></article></div><p className="demo-caption">{copy.paragraph5}</p></section></>}
