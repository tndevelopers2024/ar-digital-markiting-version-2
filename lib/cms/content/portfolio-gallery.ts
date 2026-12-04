import { portfolioProjects, portfolioCategories } from "@/lib/portfolio-data";
export const defaults = {
  heading: "Explore the Possibilities",
  paragraph:
    "Choose a category and open a concept to see the brief, approach, and deliverables. These are fictional sample projects, not completed client work or measured results. Real stock photographs illustrate each brief.",
  paragraph2: "Showing ",
  buttonText: "Explore concept",
  label: " · Concept study",
  subheading: "The brief",
  subheading2: "The approach",
  subheading3: "Planned deliverables",
  buttonText2: "Close",
  linkText: "Discuss your project",
  projects: portfolioProjects,
  categories: portfolioCategories,
} as const;
