import { site, socialLinks } from "@/lib/site";
export const defaults = {
  addressLabel: site.address.label,
  line1: site.address.line1,
  line2: site.address.line2,
  city: site.address.city,
  email: site.email,
  dubaiLabel: site.phones.dubai.label,
  dubaiPhone: site.phones.dubai.display,
  indiaLabel: site.phones.india.label,
  indiaPhone: site.phones.india.display,
  whatsappLabel: site.whatsapp.label,
  whatsappPhone:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || site.whatsapp.display,
  instagramUrl:
    socialLinks.find((link) => link.label === "Instagram")?.href || "",
  linkedinUrl:
    socialLinks.find((link) => link.label === "LinkedIn")?.href || "",
  behanceUrl: socialLinks.find((link) => link.label === "Behance")?.href || "",
};
