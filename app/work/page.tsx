import type { Metadata } from "next";
import WorkGrid from "@/components/WorkGrid";
import CtaSection from "@/components/CtaSection";

// WORK PAGE  →  lamontdigital.com/work
// Projects are edited in data/projects.ts

export const metadata: Metadata = {
  title: "Work",
  description: "Selected websites, apps, e-commerce, AI integration and branding projects by Lamont Digital.",
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero container">
        <div className="page-hero__grid">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h1 className="display">
              Projects That Create
              <br />
              <span className="accent">Real Impact.</span>
            </h1>
          </div>
          <p className="lead page-hero__aside">
            A selection of websites, apps and digital experiences built for forward-thinking businesses.
          </p>
        </div>
      </section>

      <section className="container work" aria-label="Projects">
        <WorkGrid />
      </section>

      <CtaSection />
    </>
  );
}
