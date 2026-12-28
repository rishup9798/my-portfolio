import { useEffect } from 'react';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import './ProjectDetail.css';

interface ProjectDetailProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-detail-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div className="project-detail-shell">
        <div className="project-detail-topbar">
          <button
            type="button"
            className="btn-pill-dark"
            onClick={onClose}
          >
            <ArrowLeft size={15} />
            <span>Back to projects</span>
          </button>

          <div className="project-detail-links">
            {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-dark"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-light"
              >
                <span>Live Demo</span>
                <span className="btn-circle" aria-hidden="true">
                  <ExternalLink size={14} />
                </span>
              </a>
            )}
          </div>
        </div>

        <article className="project-detail-body glass-panel">
          <header className="project-detail-header">
            <span className="project-detail-cat">{project.category}</span>
            <h2 className="project-detail-title">{project.title}</h2>
            <p className="project-detail-overview">{project.overview}</p>
          </header>

          {project.image && (
            <div className="project-detail-hero-img">
              <img src={project.image} alt={project.title} />
            </div>
          )}

          <div className="project-detail-grid">
            <div className="detail-block">
              <h3>The Problem</h3>
              <p>{project.problem}</p>
            </div>
            <div className="detail-block">
              <h3>The Solution</h3>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="project-detail-grid">
            <div className="detail-block">
              <h3>Key Features</h3>
              <ul className="detail-features-list">
                {project.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
            <div className="detail-block">
              <h3>Architecture &amp; Stack</h3>
              <p className="detail-arch">{project.architecture}</p>
              <div className="detail-tech-chips">
                {project.techStack.map((tech) => (
                  <span key={tech} className="project-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
