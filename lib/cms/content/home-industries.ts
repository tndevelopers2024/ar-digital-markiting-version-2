import { config } from "@/lib/config";
const stories = [
  {
    headline: "From first look to next purchase.",
    copy: "Help shoppers discover your products, feel confident in their choice, and find a reason to come back.",
    focus: [
      "Product storytelling",
      "Shopping experiences",
      "Customer retention",
    ],
    alt: "Clothing and merchandise displayed in a retail store",
  },
  {
    headline: "Turn curiosity into a new chapter.",
    copy: "Make your courses easier to discover and help future learners understand where their next step could take them.",
    focus: ["Course discovery", "Enrolment journeys", "Useful content"],
    alt: "Students collaborating around a laptop in a library",
  },
  {
    headline: "Make the first step feel easier.",
    copy: "Bring clarity to your services with approachable content and simple journeys from an initial question to an enquiry.",
    focus: ["Service information", "Local visibility", "Appointment enquiries"],
    alt: "Bright reception area inside a healthcare facility",
  },
  {
    headline: "Let your spaces tell their story.",
    copy: "Show the details that make a project different and connect interested people with the information they need.",
    focus: [
      "Project showcases",
      "Location storytelling",
      "Qualified enquiries",
    ],
    alt: "Modern residential property beside a swimming pool",
  },
  {
    headline: "Give them a taste before they arrive.",
    copy: "Capture the atmosphere, share what makes your place special, and make planning a visit feel effortless.",
    focus: ["Menu & venue content", "Local discovery", "Reservation journeys"],
    alt: "Restaurant interior with dining tables and warm lighting",
  },
  {
    headline: "Make your expertise easy to choose.",
    copy: "Explain the value of your work, answer the questions that matter, and create a confident first impression.",
    focus: ["Clear positioning", "Thoughtful websites", "Lead generation"],
    alt: "Modern office towers viewed from street level",
  },
];
export const defaults = {
  paragraph: "Different worlds. Shared ambition.",
  heading: "Your industry.",
  label: "Our next possibility.",
  paragraph2:
    "Every business has its own world. We get to know yours, then shape the design, content, and brand voice around it with the right digital marketing approach.",
  paragraph3: "Don’t see your industry?",
  linkText: "Let’s find your direction.",
  paragraph4: "Built around your audience",
  linkText2: "Let’s talk about your business",
  industries: config.industries.items,
  stories,
} as const;
