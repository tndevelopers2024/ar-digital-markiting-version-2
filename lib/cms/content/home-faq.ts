import { config } from "@/lib/config";
export const defaults = {
  heading: "Frequently Asked ",
  label: "Questions",
  paragraph: "Find clear answers about our services and how we work.",
  paragraph2: "Here’s what to know before starting your project.",
  questions: config.faq.items,
  contact: config.faq.contact,
  action: config.faq.action,
} as const;
