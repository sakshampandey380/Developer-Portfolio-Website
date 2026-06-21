import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/projects.js';

function Projects() {
  return (
    <div className="page-stack">
      <section className="panel page-hero">
        <p className="eyebrow">Projects</p>
        <h1>Projects that show practical front-end skills</h1>
        <p className="lead">
          These entries are realistic placeholders for personal, freelance, or
          academic work. Update the titles, links, and summaries with your own
          strongest projects so the page reflects what you have genuinely built.
        </p>
      </section>

      <section className="panel section-block">
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;
