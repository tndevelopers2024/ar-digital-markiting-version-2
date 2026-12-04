import { config } from "./config";

export function serviceSchema(name: string, description: string, path: string) {
  return { "@context": "https://schema.org", "@type": "Service", name, description, url: `${config.url}${path}`, provider: { "@type": "Organization", name: config.name, url: config.url } };
}

// Mirrors the visible breadcrumb trail. The current page has no link, and
// schema.org lets the last item leave out its URL.
export function breadcrumbSchema(crumbs: readonly { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href ? { item: new URL(crumb.href, config.url).href } : {}),
    })),
  };
}
