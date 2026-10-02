import type { Metadata } from "next";
import Photo from "@/components/Photo";
import CtaSection from "@/components/CtaSection";

// ABOUT PAGE  →  lamontdigital.com/about

export const metadata: Metadata = {
  title: "About",
  description:
    "Lamont Digital is a design-led digital agency combining UI/UX, modern development, AI integration and strategy.",
};

const principles = [
  {
    title: "Design First",
    text: "Every experience starts with the user. We focus on thoughtful interfaces, strong visual systems and intuitive experiences.",
  },
  {
    title: "Technology With Purpose",
    text: "From custom development to AI integration, we use technology where it creates real value — not simply because it's available.",
  },
  {
    title: "Built Around You",
    text: "We don't believe every business needs the same template, stack or solution. The product should reflect the company behind it.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ───────── INTRO ───────── */}
      <section className="page-hero container">
        <div className="about-intro">
          <div>
            <p className="eyebrow">About Lamont Digital</p>
            <h1 className="display">
              We Build Digital Experiences <span className="accent">With Intention.</span>
            </h1>
          </div>
          <p className="lead about-intro__text">
            Lamont Digital is a design-led digital agency creating websites, applications and digital
            solutions for businesses ready to grow. We combine thoughtful UI/UX, modern development, AI
            integration and strategy to create products that feel distinctive — not templated.
          </p>
        </div>
      </section>

      {/* ───────── PRINCIPLES ───────── */}
      <section className="container" aria-label="How we work">
        <div className="principles">
          {principles.map((p, i) => (
            <article
              key={p.title}
              className="principle"
              data-reveal
              style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
            >
              <span className="principle__num">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="principle__title">{p.title}</h2>
              <p className="principle__text">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ───────── OUR STORY ───────── */}
      <section className="section" aria-labelledby="story-title">
        <div className="container story">
          <Photo
            src="/images/about-hero.png"
            alt="The Lamont Digital studio"
            label="Studio photo"
            hint="/images/studio.jpg"
            className="story__photo"
            sizes="(max-width: 900px) 100vw, 55vw"
          />
          <div className="story__text" data-reveal>
            <p className="eyebrow">Our Story</p>
            <h2 id="story-title" className="h2">
              Built for businesses that deserve better than a template.
            </h2>
            {/* ✏️ Replace these paragraphs with your own story */}
            <p>
              Lamont Digital started with a simple observation: too many businesses end up with websites and
              tools that look like everyone else&apos;s and don&apos;t move the numbers that matter.
            </p>
            <p>
              We work as one small, focused team across strategy, design, development and marketing — so the
              thinking behind your brand carries all the way through to the product your customers use.
            </p>
          </div>
        </div>
      </section>

      {/* ───────── FOUNDER (kept intentionally small) ───────── */}
      <section className="container founder-wrap" aria-labelledby="founder-title">
        <div className="founder" data-reveal>
          <Photo
            src="/images/founder.jpg"
            alt="Nathaniel Coates, founder of Lamont Digital"
            label="Founder photo"
            hint="/images/founder.jpg"
            className="founder__photo"
            sizes="160px"
          />
          <div>
            <p className="eyebrow">Founded By</p>
            <h2 id="founder-title" className="founder__name">
              Nathaniel Coates
            </h2>
            <p className="founder__role">Founder, Lamont Digital</p>
            {/* ✏️ Optional: a sentence or two in your own words */}
            <p className="founder__bio">
              Nathaniel founded Lamont Digital to bring a more thoughtful, results-driven approach to how
              businesses design and build online.
            </p>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
