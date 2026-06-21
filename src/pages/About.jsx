import { portfolioProfile } from '../data/portfolio.js';

function About() {
  return (
    <div className="page-stack">
      <section className="panel page-hero">
        <p className="eyebrow">About</p>
        <h1>Who I am and how I approach front-end work</h1>
        <p className="lead">
          This page is written to sound like a genuine junior developer profile
          while still leaving room for your own background, interests, and goals
          before final submission.
        </p>
      </section>

      <section className="panel section-block split-section">
        <div>
          <h2>Professional summary</h2>
          {portfolioProfile.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="info-card">
          <p className="card-kicker">Current direction</p>
          <ul className="detail-list">
            <li>Building stronger React applications with reusable components.</li>
            <li>Improving accessibility and semantic HTML in each project.</li>
            <li>Creating portfolio work that feels practical, credible, and well structured.</li>
          </ul>
        </div>
      </section>

      <section className="panel section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What I value</p>
            <h2>Principles I want my work to reflect</h2>
          </div>
        </div>

        <div className="info-grid">
          {portfolioProfile.principles.map((item) => (
            <article key={item} className="info-card">
              <h3>{item}</h3>
              <p>
                Replace this supporting text with a short example from your own
                coursework, personal projects, internship work, or freelance
                experience.
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
