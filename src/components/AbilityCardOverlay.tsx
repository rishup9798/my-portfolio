import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import './AbilityCardOverlay.css';

interface AbilityCardOverlayProps {
  open: boolean;
  onClose: () => void;
}

// selfRating: your own score from 1 to 5. Leave at 0 to hide it.
const ABILITIES = [
  { role: 'AI / ML Engineer', projects: 3, selfRating: 0, strengths: 'Python · scikit-learn · CrewAI · MCP' },
  { role: 'Full-Stack Developer', projects: 3, selfRating: 0, strengths: 'React · TypeScript · Kotlin' },
  { role: 'Backend Engineer', projects: 3, selfRating: 0, strengths: 'FastAPI · Node.js · PostgreSQL · MongoDB' },
  { role: 'Cloud & DevOps Engineer', projects: 2, selfRating: 0, strengths: 'Azure · Terraform · Kubernetes · GitHub Actions' },
];

export function AbilityCardOverlay({ open, onClose }: AbilityCardOverlayProps) {
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') { e.preventDefault(); close.current?.focus(); }
    };
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    close.current?.focus();
    return () => {
      window.removeEventListener('keydown', key);
      document.body.style.overflow = '';
      before?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="ability-overlay" role="dialog" aria-modal="true" aria-label="Ability card" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button ref={close} type="button" className="ability-close" onClick={onClose} aria-label="Close"><X size={18} /></button>
      <div className="ability-card">
        <img src="/images/me.jpg" alt="Rishu" />
        <div className="ability-body">
          <h2>RISHU</h2>
          <p>AI, full-stack and cloud developer</p>
          <ul>
            {ABILITIES.map((a) => (
              <li key={a.role}>
                <strong>{a.role}</strong>
                <span>{a.strengths}</span>
                <div className="ability-bar"><i style={{ width: `${(a.projects / 3) * 100}%` }} /></div>
                <em>{a.projects} projects here{a.selfRating > 0 && ` · self-assessed ${a.selfRating}/5`}</em>
              </li>
            ))}
          </ul>
          <small>Bars show how many portfolio projects back each role. They are not a skill score.</small>
        </div>
      </div>
    </div>
  );
}
