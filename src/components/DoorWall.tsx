import { DOMAINS, type DomainRoomData } from '../data/portfolioData';
import { ArchitecturalDoor } from './ArchitecturalDoor';
import './DoorWall.css';

interface DoorWallProps {
  openingDomainId: DomainRoomData['id'] | null;
  onOpenDoor: (domainId: DomainRoomData['id']) => void;
}

export function DoorWall({ openingDomainId, onOpenDoor }: DoorWallProps) {
  return (
    <div className="door-wall-scene">
      <div className="door-wall-header reveal-up">
        <h2 className="door-wall-heading">Magic happens behind the doors</h2>
      </div>

      <div className="door-corridor">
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
