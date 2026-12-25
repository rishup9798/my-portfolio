import type { DomainRoomData } from '../data/portfolioData';

interface GlassSkillPanelProps {
  skills: DomainRoomData['skills'];
}

export function GlassSkillPanel({ skills }: GlassSkillPanelProps) {
  return (
    <aside className="room-skills-panel glass-panel" aria-label="Domain Technical Skills">
      <div className="skills-panel-header">
        <span className="skills-kicker">CAPABILITIES &amp; STACK</span>
      </div>
      <div className="skills-groups">
        {skills.map((group) => (
          <div key={group.group} className="skills-group">
            <h3 className="skills-group-title">{group.group}</h3>
            <div className="skills-list">
              {group.items.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
