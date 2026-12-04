const title = "Content Marketing";
const description =
  "Good content gives people useful information about your business and helps them make informed decisions. Our content marketing services cover blog writing, email marketing, and ad creatives that speak to your audience and support your marketing goals.";
export const defaults = {
  sections: [
    {
      id: "content-support",
      heading: "How We Can Help",
      description:
        "Choose the content support that fits your business needs. From informative blogs to promotional emails and ad creatives, we create content based on your brand and audience.",
      cards: [
        [
          "Blog Writing",
          "Publish well-researched blogs that answer customer questions, cover relevant topics, and support your website's SEO.",
        ],
        [
          "Email Marketing",
          "Keep your audience informed with emails that share updates, promote offers, and bring customers back to your business.",
        ],
        [
          "Ad Creatives & Copy",
          "Get campaign visuals and persuasive copy that communicate your offer and encourage people to take action.",
        ],
      ],
    },
    {
      id: "content-deliverables",
      heading: "What Your Content Marketing Project Includes",
      description:
        "Every content project starts with a clear brief. We agree on the topics, formats, timelines, and deliverables before the work begins.",
      checklist: [
        "Agreed content topics.",
        "Defined deliverables.",
        "Scope for feedback and revisions.",
      ],
      cards: [
        [
          "Content Planning",
          "Topics and content ideas selected around your business, audience, and marketing goals.",
        ],
        [
          "Content Creation",
          "Original blog articles, email copy, and ad creatives developed for their intended platforms.",
        ],
        [
          "Content Review",
          "A review of the content for accuracy, tone, readability, and alignment with your brief.",
        ],
        [
          "Final Deliverables",
          "Approved content shared in the agreed formats, ready for publishing or use in your campaigns.",
        ],
      ],
    },
    {
      id: "content-process",
      heading: "How We Manage Your Content Projects",
      cards: [
        [
          "Understand Your Business",
          "We learn about your brand, audience, offerings, and what you want your content to achieve.",
        ],
        [
          "Plan the Content",
          "We finalise topics, formats and timelines based on your requirements.",
        ],
        [
          "Create & Review",
          "Our team develops the content and shares it with you for feedback and approval.",
        ],
        [
          "Finalise & Deliver",
          "We make the agreed changes and share the final content, ready for use.",
        ],
      ],
    },
  ],
  title,
  description,
} as const;
