import type { CSSProperties } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDisplayProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectDisplay({ project, index, onSelect }: ProjectDisplayProps) {
  return (
    <article className={`case ${index % 2 ? 'is-flipped' : ''}`} style={{ '--i': index } as CSSProperties}>
      <div className="case-text">
        <div className="case-label"><span aria-hidden="true">{project.title[0]}</span>{project.category}</div>
        <h3>{project.title}</h3>
        <p>{project.shortDesc}</p>
        <p className="case-problem"><b>Problem.</b> {project.problem}</p>
        <div className="project-stack-row">
          {project.techStack.map((tech) => <span key={tech} className="project-tech-tag">{tech}</span>)}
        </div>
        <div className="project-card-actions">
          <button type="button" className="btn-pill-dark" onClick={() => onSelect(project)}>Case study</button>
          {project.liveUrl && <a className="project-ext-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>}
          {project.githubUrl
            ? <a className="project-ext-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
            : <span className="case-private">Code not public</span>}
        </div>
      </div>
      <div className="case-visual">
        <button type="button" className="case-browser" onClick={() => onSelect(project)} aria-label={`Inspect ${project.title}`}>
          <img src={project.image} alt={`${project.title} preview`} />
        </button>
        {project.mobileImage && <img className="case-phone" src={project.mobileImage} alt={`${project.title} on a phone`} />}
      </div>
    </article>
  );
}
