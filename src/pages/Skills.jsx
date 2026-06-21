import SkillBadge from '../components/SkillBadge.jsx';
import { skillGroups } from '../data/skills.js';

function Skills() {
  return (
    <div className="page-stack">
      <section className="panel page-hero">
        <p className="eyebrow">Skills</p>
        <h1>Core skills, tools, and workflow strengths</h1>
        <p className="lead">
          This page groups the technologies and habits that support my current
          frontend work. The content is intentionally simple to update as your
          tools improve and your confidence grows with new projects.
        </p>
      </section>

      <section className="skills-grid">
        {skillGroups.map((group) => (
          <article key={group.title} className="panel skill-panel">
            <p className="card-kicker">{group.title}</p>
            <h2>{group.description}</h2>
            <div className="badge-row">
              {group.items.map((item) => (
                <SkillBadge key={item} label={item} />
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Skills;
