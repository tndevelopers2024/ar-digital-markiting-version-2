import { readSiteSettings } from "./settings";
export async function contactDetails() {
  const data = await readSiteSettings();
  const phone = (label: string, display: string) => ({
    label,
    display,
    href: "tel:" + display.replace(/[^+\d]/g, ""),
  });
  const number = data.whatsappPhone.replace(/\D/g, "");
  return {
    email: data.email,
    address: {
      label: data.addressLabel,
      line1: data.line1,
      line2: data.line2,
      city: data.city,
      full: [data.line1, data.line2, data.city].filter(Boolean).join(", "),
    },
    phones: {
      dubai: phone(data.dubaiLabel, data.dubaiPhone),
      india: phone(data.indiaLabel, data.indiaPhone),
    },
    whatsapp: {
      label: data.whatsappLabel,
      display: data.whatsappPhone,
      number,
      href: `https://wa.me/${number}?text=${encodeURIComponent("Hi AR Digital Marketing, I’d like to discuss a project.")}`,
    },
    profiles: [
      { label: "Instagram", href: data.instagramUrl },
      { label: "LinkedIn", href: data.linkedinUrl },
      { label: "Behance", href: data.behanceUrl },
    ].filter((link) => link.href),
  };
}
