import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDisplayProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectDisplay({ project, index, onSelect }: ProjectDisplayProps) {
  const isReversed = index % 2 === 1;

  return (
    <article
      className={`room-project-card glass-panel ${isReversed ? 'is-reversed' : ''}`}
      style={{ animationDelay: `${160 + index * 110}ms` }}
    >
      <div className="project-card-content">
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.shortDesc}</p>

        <div className="project-stack-row">
          {project.techStack.slice(0, 5).map((tech) => (
            <span key={tech} className="project-tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          <button
            type="button"
            className="btn-pill-dark project-open-btn"
            onClick={() => onSelect(project)}
          >
            <span>Explore Case Study</span>
            <ArrowUpRight size={15} />
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-ext-link"
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>

      <button
        type="button"
        className="project-visual-frame"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.title}
          className="project-visual-img"
          loading="lazy"
        />
        <span className="project-visual-vignette" aria-hidden="true" />
      </button>
    </article>
  );
}
