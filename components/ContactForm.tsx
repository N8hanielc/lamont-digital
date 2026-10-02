"use client";

import { useState } from "react";
import Icon from "./Icons";
import { site } from "@/data/site";

/*
  CONTACT FORM
  ------------
  No server needed. How submissions are handled depends on data/site.ts:

  • formEndpoint is ""  → the visitor's email app opens with the message
                           pre-filled, addressed to site.email.
  • formEndpoint is set → the form is sent to that service (Formspree,
                           Web3Forms, etc.) and a thank-you message appears.
*/

const projectTypes = [
  "Website",
  "Web or Mobile App",
  "E-commerce",
  "AI Integration",
  "Digital Marketing",
  "UI/UX Design",
  "Something else",
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Option A: no form service yet → open the visitor's email app
    if (!site.formEndpoint) {
      const subject = `New project inquiry — ${data.get("projectType") || "General"}`;
      const body =
        `Name: ${data.get("name")}\n` +
        `Email: ${data.get("email")}\n` +
        `Project type: ${data.get("projectType")}\n\n` +
        `${data.get("message")}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    // Option B: send to a form service (Formspree, Web3Forms, ...)
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-card form-card--done" role="status">
        <h2 className="form-card__title">Thanks — message received.</h2>
        <p>We&apos;ll get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <p className="form-card__status">
        <span className="dot" aria-hidden="true" /> New projects welcome
      </p>

      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="projectType">Project type</label>
        <div className="select-wrap">
          <select id="projectType" name="projectType" defaultValue="" required>
            <option value="" disabled>
              Select a service
            </option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} placeholder="Tell us about your project…" required />
      </div>

      <button type="submit" className="btn btn--primary btn--block" disabled={status === "sending"}>
        <span>{status === "sending" ? "Sending…" : "Send Message"}</span>
        <span className="btn__arrow">
          <Icon name="arrow" size={16} />
        </span>
      </button>

      {status === "error" && (
        <p className="form-card__error" role="alert">
          Something went wrong. Please email us directly at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
    </form>
  );
}
