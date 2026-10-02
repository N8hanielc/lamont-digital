import Link from "next/link";
import Button from "@/components/Button";
import Photo from "@/components/Photo";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import CtaSection from "@/components/CtaSection";
import Icon from "@/components/Icons";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { proofPoints } from "@/data/site";

// HOME PAGE  →  lamontdigital.com/

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="hero">
        {/* Hero photo: add /public/images/hero.jpg then set src="/images/hero.jpg" */}
        <Photo
          src="/images/hero.png"
          alt="Lamont Digital studio workspace"
          label="Hero photo"
          hint="/images/hero.jpg"
          className="hero__photo"
          priority
        />
        <div className="hero__shade" aria-hidden="true" />

        <div className="container hero__content">
          <p className="eyebrow">Digital Solutions</p>
          <h1 className="display hero__title">
            Digital Experiences <br />
            Built <span className="accent">Different.</span>
          </h1>
          <p className="lead hero__lead">
            Websites, applications, AI integrations and marketing built around real business goals — not just
            templates.
          </p>
          <div className="hero__actions">
            <Button href="/contact">Start a Project</Button>
            <Button href="/work" variant="outline">
              View Our Work
            </Button>
          </div>
        </div>
      </section>

      {/* ───────── PROOF STRIP (edit in data/site.ts) ───────── */}
      <section className="container proof" aria-label="Why Lamont Digital">
        <ul className="proof__list" data-reveal>
          {proofPoints.map((p) => (
            <li key={p.label} className="proof__item">
              <span className="proof__value">{p.value}</span>
              <span className="proof__label">{p.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── SERVICES ───────── */}
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Our Services</p>
              <h2 id="services-title" className="h2">
                What We Do
              </h2>
            </div>
            <Link href="/contact" className="text-link">
              Discuss your project <Icon name="arrow" size={16} />
            </Link>
          </div>

          <div className="services-grid">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FEATURED WORK (projects with featured: true) ───────── */}
      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Featured Work</p>
              <h2 id="featured-title" className="h2">
                Selected Projects
              </h2>
            </div>
            <Link href="/work" className="text-link">
              View all work <Icon name="arrow" size={16} />
            </Link>
          </div>

          <div className="featured-grid" data-reveal>
            {featured.map((project) => (
              <ProjectCard key={project.name} project={project} number={projects.indexOf(project) + 1} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
