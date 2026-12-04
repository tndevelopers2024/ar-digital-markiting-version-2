import { serviceCardImages } from "@/lib/config";
const services = [
  {
    name: "Search Engine Optimisation (SEO)",
    description:
      "Our SEO services improve your website’s search visibility through keyword research, on-page optimisation, and quality backlinks, helping potential customers find your business when they need it.",
    slug: "search-engine-optimisation",
    image: {
      src: "/images/services/seo-search.jpg",
      alt: "Google search engine displayed on a screen",
    },
  },
  {
    name: "Performance Marketing",
    description:
      "Get your products or services in front of the right people through paid advertising. Our performance marketing services help businesses generate leads, attract customers, and drive sales through Google and Meta Ads.",
    slug: "performance-marketing",
    image: {
      src: "/images/services/campaign-performance.jpg",
      alt: "Performance graph displayed on a laptop",
    },
  },
  {
    name: "Social Media Marketing",
    description:
      "We manage social media marketing with content that reflects your brand, connects with your audience, and builds an active online presence through organic posts and paid campaigns.",
    slug: "social-media-marketing",
    image: {
      src: "/images/services/social-apps.jpg",
      alt: "Social media applications displayed on a smartphone",
    },
  },
  {
    name: "Content Marketing",
    description:
      "We create content that gives your audience a reason to engage, from informative blog writing to email marketing that keeps your brand relevant beyond the first interaction.",
    slug: "content-marketing",
    image: serviceCardImages["digital-marketing"],
  },
  {
    name: "Website Design & Development",
    description:
      "Our website development combines thoughtful design, smooth navigation, and functionality to give visitors a better experience and support business goals.",
    slug: "web-development",
    image: serviceCardImages["web-development"],
  },
  {
    name: "Graphic Design & Branding",
    description:
      "A strong brand goes beyond an appealing logo. We combine graphic design, brand strategy, and visual identity to give your business a distinct and consistent presence.",
    slug: "graphic-design",
    image: serviceCardImages["graphic-design"],
  },
];
// The services shown in the header menu and footer: the same six as the Services page.
export const serviceLinks = services.map(({ name, slug }) => ({ name, slug }));
export const marketingServiceSlugs = [
  "search-engine-optimisation",
  "performance-marketing",
  "social-media-marketing",
  "content-marketing",
];
export const defaults = {
  seoTitle: "Our Services",
  seoDescription:
    "Explore our website, design, app, marketing, AI, and testing services. Find the right support for your business.",
  shareDescription:
    "Design, development, and digital marketing for your business.",
  title: "Our Services",
  description:
    "Need a digital marketing partner? Let's discuss your goals and the right digital marketing strategy.",
  breadcrumbs: [{ label: "Services" }],
  primaryActionLabel: "Contact our team",
  heading: "Find Your Service",
  label: " ways we can help",
  label2: "Explore service",
  heading2: "Not Sure Where to Start?",
  paragraph:
    "Tell us what you want to improve. We’ll help you choose the next step.",
  buttonText: "Tell us about your business",
  services,
} as const;
