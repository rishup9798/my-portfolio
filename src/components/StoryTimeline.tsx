import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { STORY_TIMELINE } from '../data/portfolioData';
import './StoryTimeline.css';

// photos belong to the timeline entry with this period
const PHOTO_PERIOD = 'FEB 2026 – MAR 2026';
const PHOTOS = [
  { file: 'marsh', label: 'Marsh', alt: 'Rishu and a colleague at the Marsh National Safety Week 2026 stall', caption: 'At the Marsh National Safety Week 2026 stall, inviting people to try the activities.' },
  { file: 'voltas-briefing', label: 'Voltas briefing', alt: 'Rishu explaining a safety activity at Voltas', caption: 'Explaining a safety activity at Voltas.' },
  { file: 'voltas-session', label: 'Voltas session', alt: 'A National Safety Month session at Voltas', caption: 'A National Safety Month session at Voltas.' },
  { file: 'ampin', label: 'Ampin', alt: 'Rishu at the Ampin National Safety Month stall', caption: 'On site at the Ampin safety stall, walking people through the challenge.' },
];

function StoryPhotos({ className, photo, onPick }: { className: string; photo: number; onPick: (i: number) => void }) {
  return (
    <div className={`story-photos ${className}`} onClick={(e) => e.stopPropagation()}>
      <figure style={{ backgroundImage: `url(/images/story/${PHOTOS[photo].file}.jpg)` }}>
        {PHOTOS.map((p, i) => (
          <img key={p.file} src={`/images/story/${p.file}.jpg`} alt={p.alt} className={i === photo ? 'is-shown' : ''} aria-hidden={i !== photo} />
        ))}
      </figure>
      <p>{PHOTOS[photo].caption}</p>
      <div className="story-thumbs">
        {PHOTOS.map((p, i) => (
          <button type="button" key={p.file} onClick={() => onPick(i)} aria-pressed={i === photo} aria-label={`Show photo: ${p.label}`}>
            <img src={`/images/story/${p.file}.jpg`} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function StoryTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  const [photo, setPhoto] = useState(0);

  // the active entry is the last one whose top has passed 45% of the screen
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let idx = 0;
      itemRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) idx = i;
      });
      setActiveIdx(idx);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);


  const enter = () => {
    const el = itemRefs.current[activeIdx];
    if (!el) return;
    jumpTo(activeIdx);
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    el.classList.remove('is-entered');
    void el.offsetWidth; // restart the highlight
    el.classList.add('is-entered');
  };

  const current = STORY_TIMELINE[activeIdx];
  const hasPhotos = current.period === PHOTO_PERIOD;
  const progressPct = ((activeIdx + 1) / STORY_TIMELINE.length) * 100;

  const jumpTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(STORY_TIMELINE.length - 1, idx));
    const el = itemRefs.current[clamped];
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3, behavior: 'smooth' });
  };

  return (
    <section id="story" className="story-section">
      <div className="story-container">
        <div className={`story-left-sticky ${hasPhotos ? 'has-photos' : ''}`}>
          <div className="story-kicker">
            <span className="kicker-diamond" aria-hidden="true">◆</span>
            <span>My story</span>
          </div>

          <h2 className="story-heading">Let&apos;s go back in time.</h2>

          <div className="story-when" key={activeIdx} aria-live="polite">
            <div className="story-year-display">{current.year}</div>
            <div className="story-meta-period">{current.period}</div>
          </div>

          <button type="button" className="story-enter" onClick={enter} aria-label={`Click to enter the ${current.year} chapter, ${current.period}`}>
            Click to enter <span aria-hidden="true">→</span>
          </button>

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
          <StoryPhotos className={`is-panel ${hasPhotos ? 'is-on' : ''}`} photo={photo} onPick={setPhoto} />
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
                {entry.period === PHOTO_PERIOD && (
                  <StoryPhotos className="is-inline is-on" photo={photo} onPick={setPhoto} />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
