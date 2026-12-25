import { useEffect, useRef, useState } from 'react';
import './InteractivePortrait.css';

interface InteractivePortraitProps {
  onOpenAbilityCard: () => void;
}

export function InteractivePortrait({ onOpenAbilityCard }: InteractivePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 50, y: 55, active: false });
  const currentRef = useRef({ x: 50, y: 55, opacity: 0 });
  const rafRef = useRef<number | null>(null);
  const [maskStyle, setMaskStyle] = useState({ x: 50, y: 55, opacity: 0 });

  useEffect(() => {
    const animate = () => {
      const target = targetRef.current;
      const cur = currentRef.current;
      const targetOpacity = target.active ? 1 : 0;

      cur.x += (target.x - cur.x) * 0.16;
      cur.y += (target.y - cur.y) * 0.16;
      cur.opacity += (targetOpacity - cur.opacity) * 0.12;

      if (
        Math.abs(target.x - cur.x) > 0.05 ||
        Math.abs(target.y - cur.y) > 0.05 ||
        Math.abs(targetOpacity - cur.opacity) > 0.005
      ) {
        setMaskStyle({ x: cur.x, y: cur.y, opacity: cur.opacity });
      }
      rafRef.current = window.requestAnimationFrame(animate);
    };

    rafRef.current = window.requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    targetRef.current = { x, y, active: true };
  };

  return (
    <div className="portrait-stage">
      <div
        ref={containerRef}
        className="portrait-container"
        onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
        onMouseEnter={(e) => updatePointer(e.clientX, e.clientY)}
        onMouseLeave={() => {
          targetRef.current.active = false;
        }}
        onTouchStart={(e) => {
          if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchEnd={() => {
          targetRef.current.active = false;
        }}
      >
        <img
          src="/images/me.jpg"
          alt="Rishu — AI & Software Developer"
          className="portrait-img portrait-grayscale"
          draggable={false}
        />

        <div
          className="portrait-maroon-layer"
          aria-hidden="true"
          style={{
            opacity: maskStyle.opacity,
            WebkitMaskImage: `radial-gradient(circle 195px at ${maskStyle.x}% ${maskStyle.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.72) 42%, rgba(0,0,0,0) 78%)`,
            maskImage: `radial-gradient(circle 195px at ${maskStyle.x}% ${maskStyle.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.72) 42%, rgba(0,0,0,0) 78%)`,
          }}
        >
          <img
            src="/images/me.jpg"
            alt=""
            className="portrait-img portrait-maroon-img"
            draggable={false}
          />
          <div className="portrait-maroon-tint" />
        </div>

        <div className="portrait-blend-mask" aria-hidden="true" />
      </div>

      <button
        type="button"
        className="ability-card-trigger glass-panel"
        onClick={onOpenAbilityCard}
      >
        My Ability Card
      </button>
    </div>
  );
}
