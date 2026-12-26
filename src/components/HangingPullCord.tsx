import { useState } from 'react';
import './HangingPullCord.css';

interface HangingPullCordProps {
  lampOn: boolean;
  onToggleLamp: () => void;
}

export function HangingPullCord({ lampOn, onToggleLamp }: HangingPullCordProps) {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    onToggleLamp();
    window.setTimeout(() => setPulled(false), 1600);
  };

  return (
    <button
      type="button"
      className={`pull-cord-anchor ${pulled ? 'is-pulled' : ''} ${lampOn ? 'is-lit' : ''}`}
      onClick={handlePull}
      aria-label={lampOn ? 'Switch to dark theme' : 'Switch to light theme'}
      title={lampOn ? 'Dark theme' : 'Light theme'}
    >
      <span className="pull-cord-line" aria-hidden="true" />
      <span className="pull-cord-collar" aria-hidden="true" />
      <span className="pull-cord-wood" aria-hidden="true" />
    </button>
  );
}
