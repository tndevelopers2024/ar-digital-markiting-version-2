import type { Metadata } from "next";
import { config } from "./config";
// Next replaces (not merges) the layout's openGraph when a page sets its own,
// so every page repeats the site name, type and the default share image
// (app/opengraph-image.tsx).
export const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: config.title };
export function pageMetadata(title:string,description:string,path:string):Metadata {
 const fullTitle = `${title} | ${config.name}`;
 return {title:fullTitle,description,alternates:{canonical:path},openGraph:{title:fullTitle,description,url:path,siteName:config.name,locale:"en_US",type:"website",images:[shareImage]},twitter:{card:"summary_large_image",title:fullTitle,description,images:[shareImage]}};
}
