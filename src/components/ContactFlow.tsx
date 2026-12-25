import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Mail } from 'lucide-react';
import './ContactFlow.css';

interface ContactFlowProps {
  flowOpen: boolean;
  onToggleFlow: (open: boolean) => void;
  onSeeWork: () => void;
}

const OPPORTUNITY_TYPES = [
  'Full-Time Software / AI Role',
  'AI / Generative AI Project',
  'Full-Stack & Backend Build',
  'Cloud & DevOps Collaboration',
];

const TIMELINES = [
  'Immediate',
  'Within 1 Month',
  '1–3 Months',
  'Flexible / Exploring',
];

export function ContactFlow({ flowOpen, onToggleFlow, onSeeWork }: ContactFlowProps) {
  const [step, setStep] = useState(1);
  const [opportunity, setOpportunity] = useState(OPPORTUNITY_TYPES[0]);
  const [description, setDescription] = useState('');
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [launched, setLaunched] = useState(false);

  const totalSteps = 5;

  const handleNext = () => {
    setError('');
    if (step === 2 && description.trim().length < 6) {
      setError('Please add a brief description of the role or project.');
      return;
    }
    if (step === 4) {
      if (!name.trim()) {
        setError('Please enter your name.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError('Please enter a valid email address.');
        return;
      }
    }
    setStep((s) => Math.min(totalSteps, s + 1));
  };

  const handleSubmitMailto = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${opportunity} — ${name}`);
    const body = encodeURIComponent(
      `Hi Rishu,\n\n` +
        `Opportunity Type: ${opportunity}\n` +
        `Timeline: ${timeline}\n` +
        `From: ${name} (${email})\n\n` +
        `Project / Role Description:\n${description}\n\n` +
        (message.trim() ? `Additional Message:\n${message}\n` : '')
    );
    window.location.href = `mailto:rishupandey9798@gmail.com?subject=${subject}&body=${body}`;
    setLaunched(true);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container reveal-up">
        <div className="contact-kicker">
          <span className="status-dot" aria-hidden="true" />
          <span>AVAILABLE FOR NEW WORK</span>
        </div>

        <h2 className="contact-heading">
          Need something built?
          <span className="contact-subline">Let&apos;s make it happen.</span>
        </h2>

        <p className="contact-support">
          I&apos;m interested in opportunities and collaborations involving AI,
          software development, and intelligent applications.
        </p>

        <div className="contact-cta-row">
          <button
            type="button"
            className="btn-pill-light"
            onClick={() => {
              onToggleFlow(true);
              setLaunched(false);
            }}
          >
            <span>Hire me</span>
            <span className="btn-circle" aria-hidden="true">
              <ArrowRight size={15} />
            </span>
          </button>
          <button type="button" className="btn-pill-dark" onClick={onSeeWork}>
            See my work
          </button>
        </div>

        {flowOpen && (
          <div className="contact-flow-card glass-panel" role="region" aria-label="Interactive inquiry form">
            <div className="flow-header">
              <div className="flow-step-indicator">
                <span>STEP {String(step).padStart(2, '0')} / 0{totalSteps}</span>
                <div className="flow-dots" aria-hidden="true">
                  {Array.from({ length: totalSteps }).map((_, i) => (
                    <span
                      key={i}
                      className={`flow-dot ${i + 1 <= step ? 'is-filled' : ''}`}
                    />
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="flow-close-link"
                onClick={() => onToggleFlow(false)}
              >
                Close
              </button>
            </div>

            <div className="flow-body" key={step}>
              {step === 1 && (
                <div>
                  <h3 className="flow-question">1. What kind of opportunity is this?</h3>
                  <div className="flow-options-grid">
                    {OPPORTUNITY_TYPES.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`flow-option-btn ${opportunity === opt ? 'is-selected' : ''}`}
                        onClick={() => setOpportunity(opt)}
                      >
                        <span>{opt}</span>
                        {opportunity === opt && <Check size={15} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="flow-question">2. Tell me about the role or project.</h3>
                  <textarea
                    className="flow-textarea"
                    rows={4}
                    placeholder="Share key goals, tech stack, or what you're building..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              )}

              {step === 3 && (
                <div>
                  <h3 className="flow-question">3. What is your target timeline?</h3>
                  <div className="flow-options-grid">
                    {TIMELINES.map((tl) => (
                      <button
                        key={tl}
                        type="button"
                        className={`flow-option-btn ${timeline === tl ? 'is-selected' : ''}`}
                        onClick={() => setTimeline(tl)}
                      >
                        <span>{tl}</span>
                        {timeline === tl && <Check size={15} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h3 className="flow-question">4. Where can I reach you?</h3>
                  <div className="flow-inputs-grid">
                    <label className="flow-field">
                      <span>Your Name</span>
                      <input
                        type="text"
                        placeholder="Alex Rivera"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>
                    <label className="flow-field">
                      <span>Email Address</span>
                      <input
                        type="email"
                        placeholder="alex@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div>
                  <h3 className="flow-question">5. Anything else to add?</h3>
                  <textarea
                    className="flow-textarea"
                    rows={3}
                    placeholder="Optional notes, links, or preferred interview times..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <div className="flow-summary glass-panel">
                    <div><strong>Type:</strong> {opportunity}</div>
                    <div><strong>Timeline:</strong> {timeline}</div>
                    <div><strong>From:</strong> {name} ({email})</div>
                  </div>
                  {launched && (
                    <p className="flow-launched-note">
                      Your email client has been opened with your inquiry pre-filled for{' '}
                      <a href="mailto:rishupandey9798@gmail.com">rishupandey9798@gmail.com</a>.
                    </p>
                  )}
                </div>
              )}

              {error && <p className="flow-error">{error}</p>}
            </div>

            <div className="flow-footer">
              <button
                type="button"
                className="btn-pill-dark"
                onClick={() => {
                  setError('');
                  setStep((s) => Math.max(1, s - 1));
                }}
                disabled={step === 1}
                style={{ opacity: step === 1 ? 0.35 : 1 }}
              >
                <ArrowLeft size={14} />
                <span>Back</span>
              </button>

              {step < totalSteps ? (
                <button
                  type="button"
                  className="btn-pill-light"
                  onClick={handleNext}
                >
                  <span>Continue</span>
                  <span className="btn-circle" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-pill-light"
                  onClick={handleSubmitMailto}
                >
                  <span>Send via Email</span>
                  <span className="btn-circle" aria-hidden="true">
                    <Mail size={14} />
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
