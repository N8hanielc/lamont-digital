import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="page-hero container not-found">
      <p className="eyebrow">404</p>
      <h1 className="display">
        This page <span className="accent">doesn&apos;t exist.</span>
      </h1>
      <p className="lead">The link may be broken, or the page may have moved.</p>
      <Button href="/">Back to Home</Button>
    </section>
  );
}
