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
    window.setTimeout(() => setPulled(false), 380);
  };

  return (
    <button
      type="button"
      className={`pull-cord-anchor ${pulled ? 'is-pulled' : ''} ${lampOn ? 'is-lit' : ''}`}
      onClick={handlePull}
      aria-label={lampOn ? 'Dim studio ambient light' : 'Warm studio ambient light'}
      title={lampOn ? 'Dim ambient light' : 'Warm ambient light'}
    >
      <span className="pull-cord-line" aria-hidden="true" />
      <span className="pull-cord-collar" aria-hidden="true" />
      <span className="pull-cord-wood" aria-hidden="true" />
    </button>
  );
}
