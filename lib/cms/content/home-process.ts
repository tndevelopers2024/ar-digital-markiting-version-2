const steps = [
  {
    label: "UNDERSTAND YOUR AUDIENCE",
    detail: "Audience research · Channel audit",
    icon: "chat",
    about: {
      title: "Find the opportunity.",
      description:
        "We review your business goals, audience, website, and current channels to understand where customers find you and where opportunities are missed.",
    },
    homepage: {
      title: "Understand your audience",
      description:
        "We review your business goals, audience, website, and current channels to understand where customers find you and where opportunities are missed, using our digital marketing expertise to identify areas for improvement.",
    },
  },
  {
    label: "BUILD THE CAMPAIGN",
    detail: "Channel strategy · Campaign creative",
    icon: "plan",
    about: {
      title: "Launch with purpose.",
      description:
        "We bring the right channels, creative, landing pages, and tracking into a focused campaign plan, with a budget and priorities agreed together.",
    },
    homepage: {
      title: "Build the campaign",
      description:
        "We bring the right channels, creative, landing pages, and tracking together using our digital marketing strategy, with a focused campaign plan, agreed budget, and clear priorities.",
    },
  },
  {
    label: "MEASURE AND OPTIMISE",
    detail: "Conversion tracking · Clear reporting",
    icon: "launch",
    about: {
      title: "Learn. Refine. Grow.",
      description:
        "We review traffic, enquiries, and lead quality, then test and refine your campaigns. Clear reporting helps you understand the next decision.",
    },
    homepage: {
      title: "Measure and optimise",
      description:
        "We review traffic, enquiries, and lead quality, then test and refine your campaigns. Our performance marketing expertise and clear reporting help you understand results and take the appropriate decisions.",
    },
  },
];
export const defaults = {
  heading: "How We ",
  label: "Work",
  paragraph:
    "From understanding your audience to improving your next campaign.",
  paragraph2: "A clear process that keeps your business goals in view.",
  introduction:
    "From understanding your audience to improving your next campaign, our digital marketing services keep your business goals in view.",
  steps,
} as const;
