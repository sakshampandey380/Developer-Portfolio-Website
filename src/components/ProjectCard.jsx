function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <p className="card-kicker">{project.type}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </div>

      <ul className="detail-list" aria-label={`${project.title} highlights`}>
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="pill-list" aria-label={`${project.title} tech stack`}>
        {project.stack.map((item) => (
          <span key={item} className="pill">
            {item}
          </span>
        ))}
      </div>

      <div className="project-links">
        <a href={project.repoUrl} target="_blank" rel="noreferrer">
          View code
        </a>
        <a href={project.liveUrl} target="_blank" rel="noreferrer">
          Live preview
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
