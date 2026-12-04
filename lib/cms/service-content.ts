import { servicePages, innerPageImages } from "@/lib/config";
import { serviceDetails } from "@/lib/service-details";
import {
  webDevelopmentDescription,
  webDevelopmentSections,
} from "@/lib/web-development-copy";
export const webContent = {
  title: servicePages[0].name,
  description: webDevelopmentDescription,
  sections: webDevelopmentSections,
};
export const serviceContent = servicePages
  .filter((service) => service.slug !== "web-development")
  .map((service) => ({
    id: service.slug,
    title: service.name,
    description: service.description,
    features: service.features,
    faqs: service.faqs,
    photo: innerPageImages[service.slug],
    details: serviceDetails[service.slug],
  }));
