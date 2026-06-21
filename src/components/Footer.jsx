import { portfolioProfile } from '../data/portfolio.js';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-title">{portfolioProfile.name}</p>
          <p className="footer-copy">
            Portfolio website built with React, Vite, and React Router to present
            projects, skills, and contact details across dedicated pages.
          </p>
        </div>

        <div className="footer-links" aria-label="External profile links">
          <a href={portfolioProfile.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={portfolioProfile.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${portfolioProfile.email}`}>Email</a>
        </div>
      </div>

      <div className="footer-meta">
        <span>{portfolioProfile.availability}</span>
        <span>Update the placeholder details before submission.</span>
      </div>
    </footer>
  );
}

export default Footer;
