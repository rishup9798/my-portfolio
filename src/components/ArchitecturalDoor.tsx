import type { DomainRoomData } from '../data/portfolioData';
import './ArchitecturalDoor.css';

interface ArchitecturalDoorProps {
  domain: DomainRoomData;
  isOpening: boolean;
  isDimmed: boolean;
  index: number;
  onOpen: (domainId: DomainRoomData['id']) => void;
}

const DOOR_INFO = {
  'ai-ml': ['AI & Machine Learning', 'From raw data to explained predictions', ['Data checks and preprocessing', 'Model training and evaluation', 'SHAP explainability', 'Computer vision with OpenCV']],
  'genai-software': ['Generative AI & Software', 'LLM features inside working products', ['Multi-agent workflows with CrewAI', 'Tool calling over MCP', 'Structured outputs', 'FastAPI and React applications']],
  'cloud-devops': ['Cloud & DevOps', 'Ship it, watch it, recover it', ['Terraform on Azure', 'Kubernetes and Helm', 'GitHub Actions pipelines', 'Prometheus and Grafana']],
} as const;

export function ArchitecturalDoor({
  domain,
  isOpening,
  isDimmed,
  index,
  onOpen,
}: ArchitecturalDoorProps) {
  return (
    <div
      className={`arch-door-slot ${isOpening ? 'is-opening' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
      style={{ animationDelay: `${index * 110}ms` }}
    >
      <button
        type="button"
        className="arch-door-button"
        onClick={() => onOpen(domain.id)}
        aria-label={`Open ${domain.doorTitle} door`}
      >
        {/* Outer Arched Charcoal Frame */}
        <div className="door-outer-frame">
          {/* Interior Darkness Revealed Behind Door */}
          <div
            className="door-interior-void"
            style={{
              background: `radial-gradient(ellipse at 50% 42%, ${domain.ambientGlow} 0%, #090808 72%)`,
            }}
            aria-hidden="true"
          />

          {/* Hinged Physical Door Leaf */}
          <div
            className="door-leaf"
            style={{
              backgroundColor: domain.doorBaseColor,
              ['--door-highlight' as string]: domain.doorHighlightColor,
            }}
          >
            {/* Vertical Fluted Wood Texture */}
            <div className="door-fluting" aria-hidden="true" />
            <div className="door-recessed-panel" aria-hidden="true" />

            {/* Left-Side Brass Hinges */}
            <span className="door-hinge hinge-top" aria-hidden="true" />
            <span className="door-hinge hinge-mid" aria-hidden="true" />
            <span className="door-hinge hinge-bot" aria-hidden="true" />

            {/* Brushed Gold Nameplate (ONLY Domain Title) */}
            <div className="door-nameplate">
              <span className="plate-rivet tl" aria-hidden="true" />
              <span className="plate-rivet tr" aria-hidden="true" />
              <span className="plate-rivet bl" aria-hidden="true" />
              <span className="plate-rivet br" aria-hidden="true" />
              <span className="door-nameplate-text">{domain.doorTitle}</span>
            </div>

            {/* Brushed Gold Handle & Keyhole */}
            <div className="door-hardware" aria-hidden="true">
              <div className="door-handle-plate">
                <span className="door-lever" />
              </div>
              <div className="door-keyhole-plate">
                <span className="door-keyhole-slot" />
              </div>
            </div>
          </div>
        </div>

        {/* Hover Prompt Pill */}
        <span className="door-hover-pill glass-panel" aria-hidden="true">
          Click to enter
        </span>
      </button>
      <div className="door-info">
        <h3>{DOOR_INFO[domain.id][0]}</h3>
        <p>{DOOR_INFO[domain.id][1]}</p>
        <ul>{DOOR_INFO[domain.id][2].map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  );
}
