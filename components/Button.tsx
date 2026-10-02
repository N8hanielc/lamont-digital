import Link from "next/link";
import Icon from "./Icons";

/*
  Reusable button-styled link.
  <Button href="/contact">Start a Project</Button>            → solid cobalt
  <Button href="/work" variant="outline">View Our Work</Button> → outlined
*/

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  arrow?: boolean; // show the → arrow (on by default)
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: ButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const classes = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="btn__arrow">
          <Icon name="arrow" size={16} />
        </span>
      )}
    </>
  );

  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
