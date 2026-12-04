export const defaults = {
  items: [
    {
      slug: "seo",
      name: "Search Engine Optimisation (SEO)",
      description:
        "Technical SEO, useful content, and local visibility that help the right people discover your business.",
    },
    {
      slug: "ads",
      name: "Performance Marketing",
      description:
        "Focused paid campaigns, audience targeting, and creative testing built around qualified enquiries.",
    },
    {
      slug: "branding",
      name: "Social Media Marketing",
      description:
        "A clear content strategy, consistent publishing, and community conversations that build recognition.",
    },
    {
      slug: "apps",
      name: "Graphic Design & Branding",
      description:
        "Brand strategy, visual identity and graphic design that make your business recognisable.",
    },
    {
      slug: "content",
      name: "Content Marketing",
      description:
        "Blog writing, email marketing and ad creatives that keep your brand relevant and your audience engaged.",
    },
    {
      slug: "automation",
      name: "Web Development",
      description:
        "Custom website design, web development and landing pages built around your business needs.",
    },
  ],
  images: {
    seo: {
      src: "/images/services/seo-search.jpg",
      alt: "Google search engine displayed on a screen",
    },
    ads: {
      src: "/images/services/campaign-performance.jpg",
      alt: "Performance graph displayed on a laptop",
    },
    branding: {
      src: "/images/services/social-apps.jpg",
      alt: "Social media applications displayed on a smartphone",
    },
    apps: {
      src: "/images/inner-premium/web-development.webp",
      alt: "Responsive website on a laptop and phone",
    },
    content: {
      src: "/images/services/video-editing.jpg",
      alt: "Video editing timeline displayed on a studio monitor",
    },
    automation: {
      src: "/images/home/analytics.webp",
      alt: "Marketing analytics reports and dashboards",
    },
  },
  heading: "Digital Marketing Solutions for ",
  label: "your Growth",
  paragraph:
    "Find your audience. Earn their attention. Make it easier to choose you.",
  paragraph2:
    "Connected marketing services, built around your next business goal.",
  linkText: "Explore our full range of services",
  cardLinkText: "Explore service",
  cardContactText: "Ask about this service",
} as const;
