import { useEffect } from 'react';
import { X } from 'lucide-react';
import { DarkSoulsHoloCard } from '../shaders/dark-souls-holo-card/DarkSoulsHoloCard';
import '../shaders/threeui.css';
import './AbilityCardOverlay.css';

interface AbilityCardOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function AbilityCardOverlay({ open, onClose }: AbilityCardOverlayProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="ability-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Rishu's 3D Holographic Ability Card"
    >
      {/* Exact untouched ThreeUI Ashen One Holographic Card */}
      <div className="ability-card-scene">
        <DarkSoulsHoloCard variant="ashen-one" />
      </div>

      {/* Safe Companion Identity Layer (non-blocking) */}
      <div className="ability-chrome">
        <div className="ability-identity glass-panel">
          <img
            src="/images/me.jpg"
            alt="Rishu"
            className="ability-identity-avatar"
          />
          <div className="ability-identity-meta">
            <div className="ability-identity-name">RISHU</div>
            <div className="ability-identity-role">AI &amp; GENERATIVE AI DEVELOPER</div>
            <div className="ability-identity-sub">
              FULL-STACK &nbsp;|&nbsp; BACKEND &nbsp;|&nbsp; CLOUD &amp; DEVOPS
            </div>
            <div className="ability-skills">Projects using: Python 5 · React 4 · FastAPI 3 · CrewAI 1 · Terraform 1</div>
          </div>
        </div>

        <button
          type="button"
          className="ability-close-btn glass-panel"
          onClick={onClose}
          aria-label="Close ability card"
        >
          <X size={16} />
          <span>Close</span>
        </button>
      </div>
    </div>
  );
}
