const title = "Search Engine Optimisation (SEO)";
const description =
  "Getting your website to appear in search results takes more than adding keywords to a page. Our SEO services focus on improving your website's content, structure and search visibility to help potential customers find your business organically.";
export const defaults = {
  sections: [
    {
      id: "seo-support",
      heading: "How We Can Help",
      description:
        "Choose the SEO support that fits your website and business goals. We look at what your audience searches for and identify areas where your website can perform better.",
      cards: [
        [
          "SEO Keyword Analysis",
          "Find relevant search terms your potential customers use, helping shape your website content and SEO strategy around their search intent.",
        ],
        [
          "On-Page SEO",
          "Improve website pages through relevant keywords, headings, content, internal links, and meta descriptions to make them easier for search engines to understand.",
        ],
        [
          "Off-Page SEO",
          "Build your website's credibility through relevant backlinks and other activities that strengthen its presence across the web.",
        ],
        [
          "Backlink Building",
          "Earn quality backlinks from relevant websites to support your website's authority and organic search performance.",
        ],
      ],
    },
    {
      id: "seo-deliverables",
      heading: "What Your SEO Project Includes",
      description:
        "Every SEO project starts with an understanding of your website, current search performance, and business goals. We agree on the priorities and deliverables before work begins.",
      checklist: [
        "Defined SEO priorities.",
        "Relevant target keywords.",
        "Regular performance updates.",
      ],
      cards: [
        [
          "Keyword Research",
          "An analysis of relevant search terms, competition, and search intent to identify opportunities for your website.",
        ],
        [
          "On-Page Optimisation",
          "Updates to website content, headings, page titles, meta descriptions and internal links based on SEO requirements.",
        ],
        [
          "Off-Page Optimisation",
          "Backlink opportunities and link-building activities to improve your website's credibility.",
        ],
        [
          "SEO Reporting",
          "Updates on keyword rankings, organic traffic and website performance, with areas to focus on next.",
        ],
      ],
    },
    {
      id: "seo-process",
      heading: "How We Manage Your SEO",
      cards: [
        [
          "Understand Your Website",
          "We review your website, business goals, existing content, and current search visibility.",
        ],
        [
          "Research & Plan",
          "We conduct SEO keyword analysis and identify the pages and areas that need attention.",
        ],
        [
          "Optimise & Build",
          "We work on on-page SEO, improve website content, and carry out off-page activities based on the agreed plan.",
        ],
        [
          "Track & Improve",
          "We monitor search performance, review the results, and identify further opportunities to improve your website's visibility.",
        ],
      ],
    },
  ],
  title,
  description,
} as const;
