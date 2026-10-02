import type { IconName } from "@/components/Icons";

/*
  SERVICES — shown in the "What We Do" section on the home page.
  Change the text freely. "icon" must be one of the names in components/Icons.tsx.
*/

export type Service = {
  icon: IconName;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: "code",
    title: "Web Development",
    description: "Fast, responsive websites built for performance, search visibility and growth.",
  },
  {
    icon: "phone",
    title: "Mobile & Web Apps",
    description: "Scalable applications that solve real problems for your team and your customers.",
  },
  {
    icon: "megaphone",
    title: "Digital Marketing",
    description: "SEO optimization, Meta ads, and digital strategy that help your business get found, attract the right audience, and generate inquiries.",
  },
  {
    icon: "spark",
    title: "AI Integration",
    description: "Automated workflows and AI features that save time and unlock new possibilities.",
  },
  {
    icon: "pen",
    title: "UI/UX Design",
    description: "User-centered interfaces and visual systems that feel considered, not templated.",
  },
];
