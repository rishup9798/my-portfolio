import { useEffect, useRef, useState } from 'react';
import { ROLES } from '../data/portfolioData';
import './FoldingRoleCalendar.css';

const RING_COUNT = 13;

export function FoldingRoleCalendar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flippingIndex, setFlippingIndex] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const flipTimeoutRef = useRef<number | null>(null);

  const nextIndex = (currentIndex + 1) % ROLES.length;

  const triggerFlip = () => {
    if (flippingIndex !== null) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCurrentIndex((prev) => (prev + 1) % ROLES.length);
      return;
    }

    setFlippingIndex(currentIndex);
    flipTimeoutRef.current = window.setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % ROLES.length);
      setFlippingIndex(null);
    }, 620);
  };

  useEffect(() => {
    timerRef.current = window.setInterval(triggerFlip, 3400);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (flipTimeoutRef.current) window.clearTimeout(flipTimeoutRef.current);
    };
  });

  const formatPageNum = (idx: number) =>
    `${String(idx + 1).padStart(2, '0')} / ${String(ROLES.length).padStart(2, '0')}`;

  const activeUnderneath = flippingIndex !== null ? nextIndex : currentIndex;

  return (
    <div
      className="calendar-stage"
      onClick={triggerFlip}
      role="button"
      tabIndex={0}
      aria-label={`Current role: ${ROLES[currentIndex]}. Click to flip to next role.`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerFlip();
        }
      }}
    >
      <div className="calendar-desk">
        {/* Spiral Wire Binding Rings */}
        <div className="calendar-rings" aria-hidden="true">
          {Array.from({ length: RING_COUNT }).map((_, i) => (
            <div key={i} className="calendar-ring-unit">
              <span className="ring-wire" />
              <span className="ring-hole" />
            </div>
          ))}
        </div>

        {/* Thick Layered Paper Stack */}
        <div className="calendar-stack-edge edge-3" aria-hidden="true" />
        <div className="calendar-stack-edge edge-2" aria-hidden="true" />
        <div className="calendar-stack-edge edge-1" aria-hidden="true" />

        {/* Base Visible Page */}
        <div className="calendar-page calendar-page-base">
          <div className="calendar-page-grain" aria-hidden="true" />
          <div className="calendar-role-text">{ROLES[activeUnderneath]}</div>
          <div className="calendar-page-counter">{formatPageNum(activeUnderneath)}</div>
        </div>

        {/* Flipping Top Page */}
        {flippingIndex !== null && (
          <div className="calendar-page calendar-page-flip is-flipping" aria-hidden="true">
            <div className="calendar-page-front">
              <div className="calendar-page-grain" />
              <div className="calendar-role-text">{ROLES[flippingIndex]}</div>
              <div className="calendar-page-counter">{formatPageNum(flippingIndex)}</div>
            </div>
            <div className="calendar-page-back" />
          </div>
        )}
      </div>
    </div>
  );
}
