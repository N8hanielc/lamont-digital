import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icons";
import { site } from "@/data/site";

// CONTACT PAGE  →  lamontdigital.com/contact
// Email, booking link, socials and the form service are set in data/site.ts

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with Lamont Digital — websites, apps, AI integration and digital marketing.",
};

export default function ContactPage() {
  const bookingHref = site.bookingUrl || `mailto:${site.email}?subject=${encodeURIComponent("Book a call")}`;

  return (
    <section 
    className="page-hero container contact"
  style={{
    backgroundImage:
      "linear-gradient(rgba(5, 10, 20, 0.78), rgba(5, 10, 20, 0.78)), url('/images/contact-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
      <div className="contact__intro">
        <p className="eyebrow">Let&apos;s Connect</p>
        <h1 className="display">
          Ready to Build
          <br />
          <span className="accent">What&apos;s Next?</span>
        </h1>
        <p className="lead">
          Whether you need a website, an app, a marketing strategy or an AI integration, we&apos;d love to
          hear about your project. Let&apos;s turn your ideas into real results.
        </p>

        <ul className="contact-list">
          <li>
            <span className="contact-list__icon">
              <Icon name="mail" />
            </span>
            <div>
              <p className="contact-list__label">Email</p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </li>
          <li>
            <span className="contact-list__icon">
              <Icon name="calendar" />
            </span>
            <div>
              <p className="contact-list__label">Book a Call</p>
              <a
                href={bookingHref}
                {...(site.bookingUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                Schedule a free consultation
              </a>
            </div>
          </li>
          <li>
            <span className="contact-list__icon">
              <Icon name="pin" />
            </span>
            <div>
              <p className="contact-list__label">Based In</p>
              <span>{site.location}</span>
            </div>
          </li>
          <li>
            <span className="contact-list__icon">
              <Icon name="share" />
            </span>
            <div>
              <p className="contact-list__label">Follow</p>
              <div className="contact-list__socials">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </li>
        </ul>
      </div>

      <div className="contact__form">
        <ContactForm />
      </div>
    </section>
  );
}
