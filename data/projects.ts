/*
  PROJECTS — used on the Work page and the "Featured Work" section of the home page.

  ⚠️ These are SAMPLE projects so the layout has something to show.
  Replace them with your real work before launch (or delete the ones you don't need).

  How to add a real project:
  1. Put a screenshot in /public/images/projects/  (e.g. my-client.jpg, ~1600px wide)
  2. Copy one of the objects below and change the text
  3. Set image to "/images/projects/my-client.jpg"
     (leave image as "" and a styled placeholder is shown instead)
  4. Set link to the live site / case study URL, or "" to hide the button
*/

export type Category = "Websites" | "Apps" | "E-commerce" | "AI Integration" | "Branding";

export type Project = {
  name: string;
  client: string;
  category: Category;
  description: string;
  image: string; // path inside /public, or "" for a placeholder
  link: string; // live site or case study, or "" to hide "View Project"
  size: "large" | "small"; // large = wide card, small = narrow card
  featured: boolean; // true = also shown on the home page
};

// The filter buttons on the Work page (in this order)
export const categories: Array<"All" | Category> = [
  "All",
  "Websites",
  "Apps",
  "E-commerce",
  "AI Integration",
  "Branding",
];

export const projects: Project[] = [
  {
    name: "Elevate Design Studio",
    client: "Sample client",
    category: "Websites",
    description:
      "Portfolio website for an interior design studio, built to showcase projects and book consultations.",
    image: "/images/elevate.png",
    link: "",
    size: "large",
    featured: true,
  },
  {
    name: "Your Admissions Portfolio",
    client: "Client",
    category: "Websites",
    description:
      "Trusted Admissions Expertise with a Personal Touch,Guidance from a former New York City Director of Admissions, customized for your family.",
    image: "/images/your-admissions.png",
    link: "https://www.youradmissionsportfolio.com/",
    size: "large",
    featured: false,
  },
  {
    name: "Les Belle Fleurs",
    client: "Client",
    category: "E-commerce",
    description: "Floral e-commerce storefront with same-day delivery ordering and a warm, editorial feel.",
    image: "/images/les-belle.png",
    link: "https://les-belle-fleurs.vercel.app/",
    size: "large",
    featured: true,
  },
  {
    name: "Tyche",
    client: "Client",
    category: "Apps",
    description: "Social Betting app , controlled by you.",
    image: "/images/tyche.png",
    link: "https://jointyche.app",
    size: "small",
    featured: true,
  },
  {
    name: "Conex",
    client: "Lamont Digital",
    category: "Apps",
    description: "Free digital business cards — create, share and update your card from your phone.",
    image: "",
    link: "https://conex.cards/",
    size: "small",
    featured: false,
  },
  {
    name: "OpsFlow",
    client: "Sample client",
    category: "AI Integration",
    description:
      "AI-powered automation that routes requests, drafts replies and cuts busywork for an operations team.",
    image: "/images/ai-agents.png",
    link: "",
    size: "small",
    featured: false,
  },
  {
    name: "NovaTech",
    client: "Sample client",
    category: "Branding",
    description: "Brand identity and marketing website for a growing technology company.",
    image: "/images/brand.png",
    link: "",
    size: "small",
    featured: false,
  },
];
