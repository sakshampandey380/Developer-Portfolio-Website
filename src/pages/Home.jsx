import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import SkillBadge from '../components/SkillBadge.jsx';
import { portfolioProfile } from '../data/portfolio.js';
import { projects } from '../data/projects.js';
import { skillGroups } from '../data/skills.js';

const featuredProjects = projects.slice(0, 3);
const featuredSkills = skillGroups.flatMap((group) => group.items).slice(0, 8);

function Home() {
  return (
    <div className="page-stack">
      <section className="panel hero">
        <div className="hero-copy">
          <p className="eyebrow">Developer Portfolio Website</p>
          <h1>{portfolioProfile.heroTitle}</h1>
          <p className="lead">{portfolioProfile.summary}</p>

          <div className="hero-actions">
            <Link to="/projects" className="button-primary">
              View projects
            </Link>
            <a
              href={portfolioProfile.resumeHref}
              className="button-secondary"
              download
            >
              Download resume placeholder
            </a>
          </div>

          <div className="social-links" aria-label="Social profile links">
            <a href={portfolioProfile.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={portfolioProfile.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${portfolioProfile.email}`}>Email</a>
          </div>
        </div>

        <aside className="hero-card" aria-label="Quick professional summary">
          <p className="card-kicker">Quick overview</p>
          <ul className="stat-list">
            {portfolioProfile.heroStats.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </li>
            ))}
          </ul>
          <div className="availability-card">
            <p>{portfolioProfile.availability}</p>
            <span>{portfolioProfile.location}</span>
          </div>
        </aside>
      </section>

      <section className="panel section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured work</p>
            <h2>Selected projects</h2>
          </div>
          <Link to="/projects" className="text-link">
            See all projects
          </Link>
        </div>

        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="panel section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Skill snapshot</p>
            <h2>Tools and strengths I rely on most</h2>
          </div>
          <Link to="/skills" className="text-link">
            Explore skills
          </Link>
        </div>

        <div className="badge-row">
          {featuredSkills.map((skill) => (
            <SkillBadge key={skill} label={skill} />
          ))}
        </div>
      </section>

      <section className="panel split-section">
        <div>
          <p className="eyebrow">About me</p>
          <h2>Short professional summary</h2>
          <p>
            This portfolio is designed to highlight practical frontend work,
            steady learning, and clean project structure. The goal is to show
            both the final UI and the way I organize components, routing, and
            content as I keep building stronger real-world habits.
          </p>
          <Link to="/about" className="text-link">
            Read more about my background
          </Link>
        </div>

        <div className="principles-card">
          <p className="card-kicker">Working principles</p>
          <ul className="detail-list">
            {portfolioProfile.principles.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Home;
