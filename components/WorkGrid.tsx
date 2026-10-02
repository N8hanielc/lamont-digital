"use client";

import { useState } from "react";
import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { projects, categories } from "@/data/projects";

/* The filter buttons + asymmetrical project grid on the Work page. */

export default function WorkGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter ${active === cat ? "is-active" : ""}`}
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="work-grid" key={active}>
          {visible.map((project) => (
            <ProjectCard key={project.name} project={project} number={projects.indexOf(project) + 1} />
          ))}
        </div>
      ) : (
        <p className="work-empty">
          No {active.toLowerCase()} projects to show yet —{" "}
          <Link href="/contact">yours could be the first</Link>.
        </p>
      )}
    </>
  );
}
