import { useEffect, useRef } from 'react';
import './HangingPullCord.css';

interface HangingPullCordProps {
  lampOn: boolean;
  onToggleLamp: () => void;
}

const N = 16;
const X = 110;

export function HangingPullCord({ lampOn, onToggleLamp: onToggle }: HangingPullCordProps) {
  const path = useRef<SVGPathElement>(null);
  const knob = useRef<HTMLButtonElement>(null);
  const sim = useRef<{ kick: (vx: number, vy: number) => void; drag: (p: { x: number; y: number } | null) => void } | null>(null);
  const press = useRef<{ x: number; y: number; moved: boolean; pulled: boolean } | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    // Verlet rope: every point keeps its momentum, then segment lengths are relaxed
    const len = window.innerWidth <= 640 ? 92 : 180;
    const seg = len / (N - 1);
    const pts = Array.from({ length: N }, (_, i) => ({ x: X, y: i * seg, px: X, py: i * seg }));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hold: { x: number; y: number } | null = null;
    let frame = 0;
    let calm = 0;

    const draw = () => {
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 0; i < N - 1; i++) {
        const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(N - 1, i + 2)];
        d += ` C ${b.x + (c.x - a.x) / 6} ${b.y + (c.y - a.y) / 6} ${c.x - (e.x - b.x) / 6} ${c.y - (e.y - b.y) / 6} ${c.x} ${c.y}`;
      }
      path.current?.parentElement?.querySelectorAll('path').forEach((p) => p.setAttribute('d', d));
      const end = pts[N - 1];
      if (knob.current) {
        const prev = pts[N - 3];
        const tilt = Math.atan2(prev.x - end.x, end.y - prev.y);
        knob.current.style.transform = `translate(${end.x - X}px, ${end.y - len}px) rotate(${tilt}rad)`;
      }
    };

    const step = () => {
      pts.forEach((p, i) => {
        if (i === 0) return;
        const vx = (p.x - p.px) * 0.975, vy = (p.y - p.py) * 0.975;
        p.px = p.x; p.py = p.y;
        p.x += vx; p.y += vy + 0.55;
      });
      for (let k = 0; k < 14; k++) {
        if (hold) { pts[N - 1].x = hold.x; pts[N - 1].y = hold.y; }
        for (let i = 0; i < N - 1; i++) {
          const a = pts[i], b = pts[i + 1];
          const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy) || 1;
          const f = ((dist - seg) / dist) * 0.5;
          const fixedA = i === 0, fixedB = hold !== null && i + 1 === N - 1;
          if (!fixedA) { a.x += dx * f * (fixedB ? 2 : 1); a.y += dy * f * (fixedB ? 2 : 1); }
          if (!fixedB) { b.x -= dx * f * (fixedA ? 2 : 1); b.y -= dy * f * (fixedA ? 2 : 1); }
        }
      }
      draw();
      const speed = pts.reduce((sum, p) => sum + Math.abs(p.x - p.px) + Math.abs(p.y - p.py), 0);
      calm = !hold && speed < 0.25 ? calm + 1 : 0;
      frame = calm > 40 ? 0 : requestAnimationFrame(step);
    };
    const wake = () => { calm = 0; if (!frame) frame = requestAnimationFrame(step); };

    sim.current = {
      kick: (vx, vy) => {
        if (still) return;
        pts.forEach((p, i) => { p.px -= (vx * i) / N; p.py -= (vy * i) / N; });
        wake();
      },
      drag: (p) => { hold = p; wake(); },
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  const local = (x: number, y: number) => {
    const box = path.current!.ownerSVGElement!.getBoundingClientRect();
    return { x: x - box.left, y: y - box.top };
  };

  return (
    <div className="rope">
      <svg width="220" height="340" viewBox="0 0 220 340" aria-hidden="true">
        <path ref={path} className="rope-line" />
        <path className="rope-braid" />
        <path className="rope-cross" />
        <path className="rope-shine" />
      </svg>
      <button
        ref={knob}
        type="button"
        className="pull-cord-anchor"
        aria-label={lampOn ? 'Switch to dark theme' : 'Switch to light theme'}
        aria-pressed={lampOn}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          press.current = { x: e.clientX, y: e.clientY, moved: false, pulled: false };
          dragged.current = false;
        }}
        onPointerMove={(e) => {
          const s = press.current;
          if (!s) return;
          if (Math.hypot(e.clientX - s.x, e.clientY - s.y) > 6) s.moved = dragged.current = true;
          if (s.moved) sim.current?.drag(local(e.clientX, e.clientY));
          if (e.clientY - s.y > 45) s.pulled = true;
        }}
        onPointerUp={() => {
          if (press.current?.pulled) onToggle();
          press.current = null;
          sim.current?.drag(null);
        }}
        onPointerCancel={() => { press.current = null; sim.current?.drag(null); }}
        onClick={() => {
          if (dragged.current) { dragged.current = false; return; }
          sim.current?.kick(9, 7);
          onToggle();
        }}
      />
    </div>
  );
}
