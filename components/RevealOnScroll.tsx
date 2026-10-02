"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
  Gives any element with the attribute  data-reveal  a gentle fade-up
  the first time it scrolls into view. Put <RevealOnScroll /> once in the layout.
  Respects the "reduce motion" accessibility setting (see globals.css).
*/

export default function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)");

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
