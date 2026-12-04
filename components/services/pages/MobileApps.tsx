import { defaults as copy } from "@/lib/cms/content/mobile-app-development-examples";
import { AppScreens } from "../ServiceDemos";
import { ServiceHeading, Journey } from "../ServiceParts";
export function AppArtwork(){return <AppScreens/>}
export function AppContent(){
return <><section className="bespoke-section section-container app-priorities"><ServiceHeading label="START WITH THE MOST USEFUL THING" title={copy.title}>{copy.description}</ServiceHeading><div className="app-task-stack"><article><div><h3>{copy.subheading}</h3><p>{copy.paragraph}</p></div></article><article><div><h3>{copy.subheading2}</h3><p>{copy.paragraph2}</p></div></article><article><div><h3>{copy.subheading3}</h3><p>{copy.paragraph3}</p></div></article></div></section><section className="bespoke-section section-container app-platforms"><div className="platform-note"><h2>{copy.heading}</h2><p>{copy.paragraph4}</p><div><span>{copy.label}</span><span>{copy.label2}</span><span>{copy.label3}</span></div></div><div><ServiceHeading label="READY FOR RELEASE" title={copy.title2}>{copy.description2}</ServiceHeading><Journey items={copy.items}/></div></section></>}
