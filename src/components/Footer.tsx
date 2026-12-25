import { ArrowUp } from 'lucide-react';
import type { DomainRoomData } from '../data/portfolioData';
import './Footer.css';

interface FooterProps {
  onSelectDomain: (domainId: DomainRoomData['id']) => void;
  onNavigateSection: (sectionId: string) => void;
  onBackToTop: () => void;
}

export function Footer({
  onSelectDomain,
  onNavigateSection,
  onBackToTop,
}: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div className="footer-col">
            <h3 className="footer-col-title">WORK</h3>
            <div className="footer-links-grid">
              <button type="button" onClick={() => onSelectDomain('ai-ml')}>
                AI &amp; Machine Learning
              </button>
              <button type="button" onClick={() => onSelectDomain('genai-software')}>
                Generative AI &amp; Software
              </button>
              <button type="button" onClick={() => onSelectDomain('cloud-devops')}>
                Cloud &amp; DevOps
              </button>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">NAVIGATE</h3>
            <div className="footer-links-stack">
              <button type="button" onClick={() => onNavigateSection('hero')}>
                Home
              </button>
              <button type="button" onClick={() => onNavigateSection('story')}>
                My Story
              </button>
              <button type="button" onClick={() => onNavigateSection('contact')}>
                Contact
              </button>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">STATUS</h3>
            <div className="footer-links-stack">
              <span>Open to opportunities</span>
              <span>AI and software development</span>
              <span className="footer-muted">India · IST (UTC+5:30)</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; 2026 RISHU. Designed and built by Rishu Kumari.
          </p>

          <div className="footer-social">
            <a
              href="https://github.com/rishup9798"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/rishu-pandey-290159376"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <button type="button" className="footer-top-btn" onClick={onBackToTop}>
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
