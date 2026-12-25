import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { DomainRoomData } from '../data/portfolioData';
import './Navigation.css';

interface NavigationProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onSelectDomain: (domainId: DomainRoomData['id']) => void;
}

export function Navigation({
  activeSection,
  onNavigateSection,
  onSelectDomain,
}: NavigationProps) {
  const [now, setNow] = useState(() => new Date());
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const timeString = now
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toLowerCase()
    .replace(/\s+/g, '');

  const dateString = now.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleLinkClick = (action: () => void) => {
    setMobileOpen(false);
    action();
  };

  return (
    <header className="top-nav-wrap">
      <nav className="top-nav" aria-label="Primary Navigation">
        <button
          type="button"
          className="nav-mobile-toggle glass-panel"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          <span>Menu</span>
        </button>

        <div className="nav-links-desktop">
          <button
            type="button"
            className={`nav-item ${activeSection === 'hero' ? 'is-active' : ''}`}
            onClick={() => onNavigateSection('hero')}
          >
            Home
          </button>
          <button
            type="button"
            className={`nav-item ${activeSection === 'ai-ml' ? 'is-active' : ''}`}
            onClick={() => onSelectDomain('ai-ml')}
          >
            AI &amp; Machine Learning
          </button>
          <button
            type="button"
            className={`nav-item ${activeSection === 'genai-software' ? 'is-active' : ''}`}
            onClick={() => onSelectDomain('genai-software')}
          >
            Generative AI &amp; Software
          </button>
          <button
            type="button"
            className={`nav-item ${activeSection === 'cloud-devops' ? 'is-active' : ''}`}
            onClick={() => onSelectDomain('cloud-devops')}
          >
            Cloud &amp; DevOps
          </button>
          <button
            type="button"
            className={`nav-item ${activeSection === 'story' ? 'is-active' : ''}`}
            onClick={() => onNavigateSection('story')}
          >
            My Story
          </button>
          <button
            type="button"
            className={`nav-item ${activeSection === 'contact' ? 'is-active' : ''}`}
            onClick={() => onNavigateSection('contact')}
          >
            Contact
          </button>
        </div>

        <div className="nav-time-pill glass-panel" aria-label="Local time and date">
          <span className="time-label">Local time</span>
          <span className="time-value">{timeString}</span>
          <span className="time-sep" aria-hidden="true">·</span>
          <span className="date-value">{dateString}</span>
        </div>
      </nav>

      {mobileOpen && (
        <div className="nav-mobile-drawer glass-panel" role="dialog" aria-label="Mobile Navigation">
          <button type="button" onClick={() => handleLinkClick(() => onNavigateSection('hero'))}>
            Home
          </button>
          <button type="button" onClick={() => handleLinkClick(() => onSelectDomain('ai-ml'))}>
            AI &amp; Machine Learning
          </button>
          <button type="button" onClick={() => handleLinkClick(() => onSelectDomain('genai-software'))}>
            Generative AI &amp; Software
          </button>
          <button type="button" onClick={() => handleLinkClick(() => onSelectDomain('cloud-devops'))}>
            Cloud &amp; DevOps
          </button>
          <button type="button" onClick={() => handleLinkClick(() => onNavigateSection('story'))}>
            My Story
          </button>
          <button type="button" onClick={() => handleLinkClick(() => onNavigateSection('contact'))}>
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
