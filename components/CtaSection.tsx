import Button from "./Button";

/* The big "Ready to Build What's Next?" band used at the bottom of pages. */

export default function CtaSection() {
  return (
    <section className="cta section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta__panel" data-reveal>
          <p className="eyebrow">Let&apos;s work together</p>
          <h2 id="cta-title" className="cta__title">
            Ready to Build <span className="accent">What&apos;s Next?</span>
          </h2>
          <p className="cta__text">
            Tell us about your business and what you want to build. We&apos;ll come back with ideas, a clear
            plan and honest timelines.
          </p>
          <div className="cta__actions">
            <Button href="/contact">Start a Project</Button>
            <Button href="/work" variant="outline">
              View Our Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
