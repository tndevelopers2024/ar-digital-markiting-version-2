import { config } from "@/lib/config";
export const defaults = {
  linkText: "Contact our team",
  linkText2: "Home",
  paragraph: " All rights reserved.",
  footer: {
    message: config.footer.message,
    ctaHeading: config.footer.ctaHeading,
    ctaDescription: config.footer.ctaDescription,
    ctaAction: config.footer.ctaAction,
    companyLabel: config.footer.companyLabel,
    buildLabel: config.footer.buildLabel,
    growLabel: config.footer.growLabel,
    links: config.footer.links,
    copyright: config.footer.copyright,
    location: config.footer.location,
  },
  wordmark: config.wordmark,
} as const;
