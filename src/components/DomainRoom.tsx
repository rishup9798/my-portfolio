import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { DomainRoomData, ProjectItem } from '../data/portfolioData';
import { GlassSkillPanel } from './GlassSkillPanel';
import { ProjectDisplay } from './ProjectDisplay';
import './DomainRoom.css';

interface DomainRoomProps {
  domain: DomainRoomData;
  onBackToDoors: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function DomainRoom({
  domain,
  onBackToDoors,
  onSelectProject,
}: DomainRoomProps) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-in')),
      { threshold: 0.15 },
    );
    list.current?.querySelectorAll('.case').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [domain.id]);

  return (
    <div
      className="domain-room"
      style={{
        ['--room-glow' as string]: domain.ambientGlow,
        ['--room-accent' as string]: domain.accentColor,
      }}
    >
      <div className="room-ambient-spotlight" aria-hidden="true" />

      <div className="room-container">
        <div className="room-top-bar">
          <button
            type="button"
            className="btn-pill-dark back-doors-btn"
            onClick={onBackToDoors}
          >
            <ArrowLeft size={15} />
            <span>Back to the doors</span>
          </button>

          <span className="room-badge">ROOM 0{domain.doorNumber} / 03</span>
        </div>

        <header className="room-header">
          <h2 className="room-heading">{domain.roomHeading}</h2>
          <p className="room-description">{domain.description}</p>
        </header>

        <div className="case-list" ref={list}>
          {domain.projects.map((project, idx) => (
            <ProjectDisplay key={project.id} project={project} index={idx} onSelect={onSelectProject} />
          ))}
        </div>

        <GlassSkillPanel skills={domain.skills} />
      </div>
    </div>
  );
}
