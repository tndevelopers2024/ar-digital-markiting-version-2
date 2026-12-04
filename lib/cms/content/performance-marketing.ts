const title = "Performance Marketing";
const description =
  "Get your products or services in front of the right people through paid advertising. Our performance marketing services help businesses generate leads, attract customers and drive sales through Google and Meta Ads.";
const support = [
  [
    "Google Ads",
    "Reach people actively searching for your products or services through targeted Google Ads campaigns.",
  ],
  [
    "Meta Ads",
    "Connect with potential customers through Facebook and Instagram ads designed around your audience and campaign goals.",
  ],
  [
    "Campaign Optimisation",
    "Track campaign performance, review results, and make adjustments to improve lead quality and advertising spend.",
  ],
] as const;
const deliverables = [
  [
    "Campaign Strategy",
    "A plan covering campaign objectives, audience targeting, platforms, and budget allocation.",
  ],
  [
    "Ad Creatives & Copy",
    "Ad copy and creative assets tailored to your audience, platform, and campaign message.",
  ],
  [
    "Campaign Setup & Tracking",
    "Campaign configuration, conversion tracking, and the necessary checks before launch.",
  ],
  [
    "Performance Reporting",
    "Regular updates on campaign results, lead quality, and areas that need attention.",
  ],
] as const;
const steps = [
  [
    "Understand Your Goals",
    "We review your business, target audience, and objectives to identify the right advertising approach.",
  ],
  [
    "Plan & Launch",
    "We build your campaign, prepare the ad creatives, and set everything up for launch.",
  ],
  [
    "Monitor & Optimise",
    "We track results, assess what is working, and refine campaigns based on performance.",
  ],
  [
    "Review & Report",
    "You receive updates on campaign performance, spending, and the next steps.",
  ],
] as const;
export const defaults = {
  sections: [
    {
      id: "performance-support",
      heading: "How Can We Help?",
      description:
        "Choose the advertising support that fits your business goals. We plan campaigns around your audience, budget, and the results you want to achieve.",
      cards: support,
    },
    {
      id: "performance-deliverables",
      heading: "What Your Performance Marketing Campaign Includes",
      description:
        "Every marketing campaign starts with a plan. We define the scope, targets, and deliverables before your ads go live.",
      checklist: [
        "Defined campaign goals.",
        "Agreed advertising budget.",
        "Campaign tracking.",
      ],
      cards: deliverables,
    },
    {
      id: "performance-process",
      heading: "How We Manage Your Campaigns",
      cards: steps,
    },
  ],
  title,
  description,
} as const;
