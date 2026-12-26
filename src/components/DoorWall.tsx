import { useEffect, useRef } from 'react';
import { DOMAINS, type DomainRoomData } from '../data/portfolioData';
import { ArchitecturalDoor } from './ArchitecturalDoor';
import './DoorWall.css';

interface DoorWallProps {
  openingDomainId: DomainRoomData['id'] | null;
  onOpenDoor: (domainId: DomainRoomData['id']) => void;
}

export function DoorWall({ openingDomainId, onOpenDoor }: DoorWallProps) {
  const corridor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = corridor.current;
    if (!el || !openingDomainId) return;
    const root = document.documentElement;
    root.dataset.opening = 'true';
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const door = el.querySelector<HTMLElement>('.arch-door-slot.is-opening');
    if (door) el.style.transformOrigin = `${door.offsetLeft + door.offsetWidth / 2}px ${door.offsetTop + door.offsetHeight / 2}px`;
    const timer = window.setTimeout(() => el.classList.add('is-zooming'), 850);
    return () => { window.clearTimeout(timer); delete root.dataset.opening; };
  }, [openingDomainId]);

  return (
    <div className="door-wall-scene">
      <div className="door-wall-header reveal-up">
        <h2 className="door-wall-heading">Magic happens behind the doors</h2>
      </div>

      <div className="door-corridor" ref={corridor}>
        <div className="doors-row">
          {DOMAINS.map((domain, index) => (
            <ArchitecturalDoor
              key={domain.id}
              domain={domain}
              index={index}
              isOpening={openingDomainId === domain.id}
              isDimmed={openingDomainId !== null && openingDomainId !== domain.id}
              onOpen={onOpenDoor}
            />
          ))}
        </div>

        {/* Architectural Baseboard & Grounded Floor */}
        <div className="wall-baseboard" aria-hidden="true" />
        <div className="wall-floor" aria-hidden="true" />
      </div>
    </div>
  );
}
