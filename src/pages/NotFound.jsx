import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="panel not-found-panel">
      <p className="eyebrow">404</p>
      <h1>That page is not available.</h1>
      <p className="lead">
        The link may be outdated, or the page may not exist yet. Use the
        navigation to continue browsing the portfolio.
      </p>
      <div className="hero-actions">
        <Link to="/" className="button-primary">
          Back to home
        </Link>
        <Link to="/projects" className="button-secondary">
          View projects
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
