import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';
import './Newsletter.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!validEmail) {
      setError('Please enter a valid email address.');
      setSubmitted(false);
      return;
    }

    setError('');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="section newsletter" aria-labelledby="newsletter-heading">
      <div className="container">
        <div className="newsletter__card">
          <div className="newsletter__copy">
            <span className="eyebrow">Private Journal (Demo UI)</span>
            <h2 id="newsletter-heading" className="newsletter__title">
              Seasonal lookbooks &amp; showroom previews.
            </h2>
            <p className="newsletter__subtitle">
              Receive curated interior stories, timber care guides, and new collection previews.
              This is a frontend demo form — no emails are stored or transmitted.
            </p>
          </div>

          <div className="newsletter__form-wrap">
            <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                  if (submitted) setSubmitted(false);
                }}
                aria-invalid={Boolean(error)}
                className="newsletter__input"
              />
              <Button type="submit" variant="primary" size="md">
                Subscribe
              </Button>
            </form>

            {error && (
              <p className="newsletter__feedback newsletter__feedback--error" role="alert">
                {error}
              </p>
            )}

            {submitted && (
              <p className="newsletter__feedback newsletter__feedback--success" role="status">
                <CheckCircle2 size={16} />
                <span>
                  Demo confirmation: validation passed! In a live site, this would subscribe you
                  to the showroom journal.
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
