import { config } from "@/lib/config";
export const defaults = {
  heading: "Client ",
  label: "Testimonials",
  paragraph: "Good work starts with listening and grows through collaboration.",
  paragraph2:
    "Explore perspectives on the experience of working with our team.",
  label2: "Preview review",
  reviews: config.testimonials.items,
} as const;
