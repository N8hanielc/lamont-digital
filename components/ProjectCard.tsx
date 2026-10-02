import Photo from "./Photo";
import Icon from "./Icons";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  number: number; // shown as 01, 02, 03...
};

export default function ProjectCard({ project, number }: ProjectCardProps) {
  const num = String(number).padStart(2, "0");

  return (
    <article className={`project-card project-card--${project.size}`}>
      <Photo
        src={project.image}
        alt={`${project.name} — ${project.category} project`}
        label="Project screenshot"
        hint="/images/projects/…"
        className="project-card__media"
        sizes="(max-width: 760px) 100vw, 50vw"
      />
      <div className="project-card__shade" aria-hidden="true" />

      <div className="project-card__top">
        <p className="project-card__meta">
          {num} / {project.category}
        </p>
        <h3 className="project-card__name">{project.name}</h3>
        <p className="project-card__client">{project.client}</p>
      </div>

      <div className="project-card__bottom">
        <p className="project-card__desc">{project.description}</p>
        {project.link ? (
          <a
            href={project.link}
            className="project-card__btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View project: ${project.name}`}
          >
            View Project <Icon name="arrow" size={14} />
          </a>
        ) : (
          <span className="project-card__soon">Case study coming soon</span>
        )}
      </div>
    </article>
  );
}
