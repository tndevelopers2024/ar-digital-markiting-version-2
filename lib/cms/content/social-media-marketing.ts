const title = "Social Media Marketing";
const description =
  "Your social media presence should give people a reason to follow, engage, and learn more about your business. Our SEO services improve your website’s search visibility through keyword research, on-page optimisation, and quality backlinks, helping potential customers find your business when they need it.";
export const defaults = {
  sections: [
    {
      id: "social-support",
      heading: "How We Can Help",
      description:
        "Choose the social media support that fits your business goals. From managing your pages to running social media ads, we plan the work around your audience and brand.",
      cards: [
        [
          "Social Media Management",
          "Keep your social media pages active with regular posts, relevant content, and consistent communication.",
        ],
        [
          "Social Media Strategy",
          "Plan what to post, which platforms to focus on, and how to reach the audience you want to connect with.",
        ],
        [
          "Social Media Advertising",
          "Reach potential customers through targeted Facebook and Instagram ads that promote your products, services, and offers.",
        ],
        [
          "Content Creation & Creatives",
          "Get social media posts, captions, graphics, and videos that reflect your brand and keep your content relevant.",
        ],
      ],
    },
    {
      id: "social-deliverables",
      heading: "What Your Social Media Marketing Includes",
      description:
        "Every social media marketing strategy starts with an understanding of your brand, audience, and goals. We agree on the content, platforms, and deliverables before work begins.",
      checklist: [
        "Agreed content plan.",
        "Defined posting schedule.",
        "Regular performance updates.",
      ],
      cards: [
        [
          "Content Calendar",
          "A planned schedule of posts based on your brand, audience, and upcoming campaigns.",
        ],
        [
          "Social Media Creatives & Copy",
          "Post designs, captions, and other content to match your brand's voice and the chosen platforms.",
        ],
        [
          "Page Management",
          "Post scheduling, publishing, and routine page management to keep your social media presence consistent.",
        ],
        [
          "Performance Reports",
          "Updates on reach, engagement, audience growth, and campaign results to understand what is working.",
        ],
      ],
    },
    {
      id: "social-process",
      heading: "How We Manage Your Social Media",
      cards: [
        [
          "Understand Your Brand",
          "We learn about your business, audience, existing social media presence, and marketing goals.",
        ],
        [
          "Plan Your Content",
          "We develop a social media promotion strategy with content themes, post ideas, and a publishing schedule.",
        ],
        [
          "Create & Publish",
          "We prepare the creatives and captions, then schedule and publish content as agreed.",
        ],
        [
          "Review & Improve",
          "We review engagement and page performance to identify what your audience responds to and what can be improved.",
        ],
      ],
    },
  ],
  title,
  description,
} as const;
