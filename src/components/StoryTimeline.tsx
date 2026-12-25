import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { STORY_TIMELINE } from '../data/portfolioData';
import './StoryTimeline.css';

export function StoryTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.1 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = STORY_TIMELINE[activeIdx];
  const progressPct = ((activeIdx + 1) / STORY_TIMELINE.length) * 100;

  const jumpTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(STORY_TIMELINE.length - 1, idx));
    setActiveIdx(clamped);
    itemRefs.current[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="story" className="story-section">
      <div className="story-container">
        <div className="story-left-sticky">
          <div className="story-kicker">
            <span className="kicker-diamond" aria-hidden="true">◆</span>
            <span>My story</span>
          </div>

          <h2 className="story-heading">Let&apos;s go back in time.</h2>

          <div className="story-year-display" key={current.year + activeIdx}>
            {current.year}
          </div>

          <div className="story-meta-period">{current.period}</div>

          <div className="story-progress-row">
            <span className="story-counter">
              {String(activeIdx + 1).padStart(2, '0')} / {String(STORY_TIMELINE.length).padStart(2, '0')}
            </span>
            <div className="story-progress-track" aria-hidden="true">
              <div
                className="story-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="story-step-controls">
              <button
                type="button"
                className="story-nav-btn glass-panel"
                onClick={() => jumpTo(activeIdx - 1)}
                disabled={activeIdx === 0}
                aria-label="Previous milestone"
              >
                <ChevronUp size={15} />
              </button>
              <button
                type="button"
                className="story-nav-btn glass-panel"
                onClick={() => jumpTo(activeIdx + 1)}
                disabled={activeIdx === STORY_TIMELINE.length - 1}
                aria-label="Next milestone"
              >
                <ChevronDown size={15} />
              </button>
            </div>
          </div>
        </div>

        <div className="story-right-timeline">
          <div className="timeline-vertical-line" aria-hidden="true" />
          {STORY_TIMELINE.map((entry, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={`${entry.year}-${entry.role}`}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-index={idx}
                className={`timeline-entry ${isActive ? 'is-active' : ''}`}
                onClick={() => jumpTo(idx)}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-period">{entry.period}</div>
                <h3 className="timeline-role">{entry.role}</h3>
                <div className="timeline-subtitle">{entry.subtitle}</div>
                <ul className="timeline-bullets">
                  {entry.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
