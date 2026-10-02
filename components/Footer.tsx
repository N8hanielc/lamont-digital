import Link from "next/link";
import Wordmark from "./Wordmark";
import { site } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Wordmark />
          <p className="footer__tagline">
            Websites, apps, AI integrations and marketing — designed with intention, built to perform.
          </p>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <p className="footer__heading">Explore</p>
          <Link href="/">Home</Link>
          <Link href="/work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <div className="footer__col">
          <p className="footer__heading">Contact</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>{site.location}</span>
        </div>

        <div className="footer__col">
          <p className="footer__heading">Follow</p>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {year} Lamont Digital. All rights reserved.</span>
        <span>Designed &amp; built in-house.</span>
      </div>
    </footer>
  );
}
