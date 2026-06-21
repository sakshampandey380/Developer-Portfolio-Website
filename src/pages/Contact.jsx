import ContactForm from '../components/ContactForm.jsx';
import { portfolioProfile } from '../data/portfolio.js';

function Contact() {
  return (
    <div className="page-stack">
      <section className="panel page-hero">
        <p className="eyebrow">Contact</p>
        <h1>Let&apos;s connect</h1>
        <p className="lead">
          This page combines direct contact details, profile links, and a simple
          inquiry form. Replace the placeholders with your own preferred contact
          channels before sharing the project with recruiters or clients.
        </p>
      </section>

      <section className="contact-layout">
        <div className="panel contact-panel">
          <p className="card-kicker">Direct contact</p>
          <div className="contact-methods">
            <article>
              <h2>Email</h2>
              <a href={`mailto:${portfolioProfile.email}`}>{portfolioProfile.email}</a>
            </article>
            <article>
              <h2>Location</h2>
              <p>{portfolioProfile.location}</p>
            </article>
            <article>
              <h2>Availability</h2>
              <p>{portfolioProfile.availability}</p>
            </article>
            <article>
              <h2>Profiles</h2>
              <div className="inline-links">
                <a href={portfolioProfile.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={portfolioProfile.linkedinUrl} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </article>
          </div>
        </div>

        <section className="panel form-panel" aria-labelledby="contact-form-title">
          <p className="card-kicker">Message form</p>
          <h2 id="contact-form-title">Send a project inquiry</h2>
          <p>
            This form currently handles validation and success feedback on the
            frontend. You can later connect it to Formspree, EmailJS, or your
            own backend if you want live submissions.
          </p>
          <ContactForm />
        </section>
      </section>
    </div>
  );
}

export default Contact;
