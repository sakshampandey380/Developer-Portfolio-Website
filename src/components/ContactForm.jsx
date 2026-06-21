import { useState } from 'react';

const initialFormState = {
  name: '',
  email: '',
  projectType: '',
  message: '',
};

function validateForm(values) {
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const errors = {};

  if (trimmedName.length < 2) {
    errors.name = 'Please enter at least 2 characters for your name.';
  }

  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 20) {
    errors.message = 'Please write a short message with at least 20 characters.';
  }

  return errors;
}

function ContactForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: undefined,
    }));

    setIsSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSubmitted(false);
      return;
    }

    setFormData(initialFormState);
    setIsSubmitted(true);
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name ? (
            <p id="name-error" className="form-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="form-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="projectType">Project type</label>
        <select
          id="projectType"
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
        >
          <option value="">Select an option</option>
          <option value="portfolio">Portfolio website</option>
          <option value="landing-page">Landing page</option>
          <option value="react-feature">React feature work</option>
          <option value="general">General inquiry</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="6"
          value={formData.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : 'message-help'}
        />
        <p id="message-help" className="form-help">
          Share the kind of work, timeline, or question you have in mind.
        </p>
        {errors.message ? (
          <p id="message-error" className="form-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button type="submit" className="button-primary">
        Send message
      </button>

      {isSubmitted ? (
        <p className="form-success" role="status">
          Thanks for reaching out. This placeholder form now shows a success
          state, and you can connect it to your preferred email or backend
          service before deployment.
        </p>
      ) : null}
    </form>
  );
}

export default ContactForm;
