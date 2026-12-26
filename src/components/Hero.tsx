import { ArrowDown, ArrowRight } from 'lucide-react';
import { FoldingRoleCalendar } from './FoldingRoleCalendar';
import { InteractivePortrait } from './InteractivePortrait';
import './Hero.css';

interface HeroProps {
  onHireMe: () => void;
  onSeeWork: () => void;
  onOpenAbilityCard: () => void;
}

export function Hero({ onHireMe, onSeeWork, onOpenAbilityCard }: HeroProps) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-kicker">
            <span className="kicker-diamond" aria-hidden="true">◆</span>
            <span>AI &amp; SOFTWARE DEVELOPER</span>
          </div>

          <h1 className="hero-headline">
            Hi, I&apos;m RISHU.
            <span className="hero-subline">I build intelligent digital experiences.</span>
          </h1>

          <FoldingRoleCalendar />

          <div className="hero-actions">
            <button type="button" className="btn-pill-light" onClick={onHireMe}>
              <span>Hire me</span>
              <span className="btn-circle" aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </button>
            <button type="button" className="btn-pill-dark" onClick={onSeeWork}>
              See my work
            </button>
            <a className="btn-pill-dark" href="/Rishu-Resume.pdf" download="Rishu-Resume.pdf">Download resume</a>
          </div>
        </div>

        <div className="hero-right">
          <InteractivePortrait onOpenAbilityCard={onOpenAbilityCard} />
        </div>
      </div>

      <div className="hero-bottom-bar">
        <span className="hero-status">AVAILABLE FOR WORK</span>
        <button type="button" className="hero-scroll-cue" onClick={onSeeWork}>
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={13} />
        </button>
      </div>
    </section>
  );
}
