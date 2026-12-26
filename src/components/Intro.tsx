import { useEffect, useState } from 'react';
import './Intro.css';

const CARDS = ['Rishu', 'AI / ML Development', 'Full-Stack Development', 'Cloud & DevOps', 'Software Engineering'];

export function Intro() {
  const [done, setDone] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [leaving, setLeaving] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (done) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 2800);
      setCount(Math.round((1 - (1 - p) ** 2) * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else setLeaving(true);
    };
    frame = requestAnimationFrame(tick);
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setLeaving(true);
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', key);
      document.body.style.overflow = '';
    };
  }, [done]);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setDone(true), 800);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (done) return null;
  return (
    <div className={`intro ${leaving ? 'is-leaving' : ''}`}>
      <span className="intro-brand">RISHU · Portfolio</span>
      <button type="button" className="intro-skip" onClick={() => setLeaving(true)} autoFocus>Skip intro</button>
      <ul className="intro-stack">
        {CARDS.map((label, i) => (
          <li key={label} style={{ animationDelay: `${0.15 + i * 0.3}s`, zIndex: i }}>{label}</li>
        ))}
      </ul>
      <div className="intro-count">
        <small>Opening the studio</small>
        <strong>{String(count).padStart(3, '0')}</strong>
      </div>
      <div className="intro-bar"><i style={{ width: `${count}%` }} /></div>
    </div>
  );
}
