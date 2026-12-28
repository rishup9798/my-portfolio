import type { CSSProperties } from 'react';
import type { ProjectItem } from '../data/portfolioData';

// what exists today; no metrics or business results
const OUTCOME: Record<string, string> = {
  'model-forge': 'Web studio with a public landing page.',
  'swiggy-foodpilot': 'Web app with sign-in and a chat concierge.',
  'shopmind-ai': 'Storefront and admin demo with simulated payments.',
  dhabaqueue: 'Staff dashboard and WhatsApp intake, with a demo mode.',
  opshandoff: 'Handover dashboard; not publicly deployed yet.',
  vexa: 'Android app covering the voice-to-verification flow.',
  'aks-project': 'Infrastructure and pipeline code in the repository.',
  'meal-planner': 'Flask app configured for Azure App Service.',
};

interface ProjectDisplayProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectDisplay({ project, index, onSelect }: ProjectDisplayProps) {
  return (
    <article className={`case ${index % 2 ? 'is-flipped' : ''} ${project.image ? '' : 'is-text'}`} style={{ '--i': index } as CSSProperties}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}>
      <div className="case-text">
        <div className="case-label"><span aria-hidden="true">{project.title[0]}</span>{project.category}</div>
        <h3>{project.title}</h3>
        <p>{project.shortDesc}</p>
        <dl className="case-story">
          <dt>Problem</dt><dd>{project.problem}</dd>
          <dt>Solution</dt><dd>{project.solution}</dd>
          <dt>Built with</dt><dd>{project.architecture}</dd>
          <dt>Outcome</dt><dd>{OUTCOME[project.id]}</dd>
        </dl>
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
      {project.image && (
      <div className="case-visual">
        <button type="button" className="case-browser" onClick={() => onSelect(project)} aria-label={`Inspect ${project.title}`}>
          <img loading="lazy" src={project.image} alt={`${project.title} preview`} />
        </button>
        {project.mobileImage && <img className="case-phone" src={project.mobileImage} alt={`${project.title} on a phone`} />}
      </div>
      )}
    </article>
  );
}
