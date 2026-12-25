import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import './CookieConsent.css';

const CONSENT_KEY = 'rishu_portfolio_consent';

interface CookieConsentProps {
  showBackToTop: boolean;
  onBackToTop: () => void;
}

export function CookieConsent({ showBackToTop, onBackToTop }: CookieConsentProps) {
  const [choice, setChoice] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(CONSENT_KEY);
    } catch {
      return null;
    }
  });
  const [showDetails, setShowDetails] = useState(false);

  const handleDecision = (value: 'accepted' | 'declined') => {
    setChoice(value);
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  useEffect(() => {
    if (showDetails) {
      const t = window.setTimeout(() => setShowDetails(false), 6000);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [showDetails]);

  return (
    <>
      {choice === null && (
        <div
          className="cookie-pill glass-panel"
          role="dialog"
          aria-label="Cookie and preference notice"
        >
          <div className="cookie-text">
            <span>May I remember your preferences? It uses local storage. </span>
            <button
              type="button"
              className="cookie-details-btn"
              onClick={() => setShowDetails((prev) => !prev)}
            >
              Details
            </button>
            {showDetails && (
              <p className="cookie-details-note">
                Only stores your consent choice locally in your browser. No third-party ad tracking.
              </p>
            )}
          </div>
          <div className="cookie-actions">
            <button
              type="button"
              className="cookie-btn-decline"
              onClick={() => handleDecision('declined')}
            >
              No thanks
            </button>
            <button
              type="button"
              className="cookie-btn-allow"
              onClick={() => handleDecision('accepted')}
            >
              Allow
            </button>
          </div>
        </div>
      )}

      {showBackToTop && (
        <button
          type="button"
          className="floating-top-btn"
          onClick={onBackToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      )}
    </>
  );
}
