import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setSuccess(true);
  };

  if (success) {
    return (
      <div data-testid="newsletter-success">
        Thanks for subscribing! 🎉
      </div>
    );
  }

  return (
    <form data-testid="newsletter-form" onSubmit={handleSubmit}>
      <input
        type="email"
        data-testid="newsletter-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        type="submit"
        data-testid="newsletter-submit"
      >
        Subscribe
      </button>

      {error && (
        <p data-testid="newsletter-error">{error}</p>
      )}
    </form>
  );
}
