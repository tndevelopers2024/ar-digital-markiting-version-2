import { config } from "@/lib/config";
import { serviceLinks } from "./services";
export const defaults = {
  links: config.navigation,
  contact: config.booking,
  services: serviceLinks,
};
