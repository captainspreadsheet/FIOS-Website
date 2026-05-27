'use client';

import { useState, type FormEvent } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const inquiryOptions = ['The Eye', 'The Look', 'Creative OS', 'World Built', 'Other'];

const pageWrap: React.CSSProperties = {
  backgroundColor: 'var(--cream)',
  minHeight: '100vh',
};

const heroSection: React.CSSProperties = {
  padding:
    'clamp(120px, 12vw, 160px) clamp(24px, 5vw, 80px) clamp(60px, 8vw, 80px)',
  borderBottom: '1px solid rgba(134, 124, 74, 0.35)',
};

const kickerStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: 'var(--olive)',
  margin: '0 0 16px',
};

const heroHeading: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 400,
  fontSize: 'clamp(48px, 7vw, 80px)',
  color: 'var(--burgundy)',
  lineHeight: 1,
  letterSpacing: '-1px',
  margin: 0,
};

export default function Contact() {
  useScrollReveal();

  const [formState, setFormState] = useState<'idle' | 'success'>('idle');
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [shake, setShake] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const newErrors: Record<string, boolean> = {};

    if (!formData.get('firstName')) newErrors.firstName = true;
    if (!formData.get('lastName')) newErrors.lastName = true;
    if (!formData.get('email')) newErrors.email = true;
    if (!formData.get('message')) newErrors.message = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }

    setErrors({});

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        inquiryType: formData.getAll('inquiryType'),
        message: formData.get('message'),
      }),
    });

    if (response.ok) setFormState('success');
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%',
    border: 'none',
    borderBottom: `1px solid ${
      errors[field] ? 'var(--muted-red)' : 'rgba(134, 124, 74, 0.35)'
    }`,
    background: 'transparent',
    fontFamily: 'var(--font-body)',
    fontWeight: 400,
    fontSize: 16,
    color: 'var(--near-black)',
    padding: '12px 0',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  });

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-body)',
    fontWeight: 700,
    fontSize: 14,
    letterSpacing: '2px',
    textTransform: 'uppercase',
    color: 'var(--olive)',
    display: 'block',
    marginBottom: 8,
  };

  return (
    <main style={pageWrap}>
      <div style={heroSection}>
        <p className="hero-tagline" style={kickerStyle}>
        Figure It Out With Fia
        </p>

        <h1 className="hero-name" style={heroHeading}>
          Contact
        </h1>
      </div>

      <section style={{ borderTop: '1px solid rgba(134, 124, 74, 0.35)' }}>
        <div className="flex flex-col lg:flex-row">
          <div
            className="lg:w-[45%] animate-slide-left"
            style={{
              background:
                'radial-gradient(circle at top left, rgba(134, 124, 74, 0.16) 0%, rgba(54, 31, 28, 0) 38%), var(--near-black)',
              padding: 'clamp(80px, 10vw, 120px) clamp(24px, 5vw, 60px)',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(32px, 4vw, 48px)',
                color: 'var(--cream)',
                lineHeight: 1.1,
                margin: 0,
                marginBottom: 40,
              }}
            >
              Get in Touch
            </h2>

            <div style={{ marginBottom: 32 }}>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: 'var(--khaki)',
                  margin: 0,
                  marginBottom: 8,
                }}
              >
                Email
              </p>

              <a
                href="mailto:hello@fiahoustonhamilton.com"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  fontSize: 18,
                  color: 'var(--cream)',
                  textDecoration: 'none',
                }}
              >
                hello@fiahoustonhamilton.com
              </a>
            </div>

            <div style={{ marginBottom: 40 }}>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: 'var(--khaki)',
                  margin: 0,
                  marginBottom: 8,
                }}
              >
                Location
              </p>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  fontSize: 18,
                  color: 'var(--cream)',
                  margin: 0,
                }}
              >
                Newquay, Cornwall - working globally
              </p>
            </div>

            <div>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: 'var(--khaki)',
                  margin: 0,
                  marginBottom: 16,
                }}
              >
                Follow
              </p>

              <div className="flex items-center" style={{ gap: 16 }}>
                <a
                  href="https://instagram.com/figureitoutwithfia"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--cream)', opacity: 0.75, transition: 'opacity 0.2s ease' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                </a>

                <a
                  href="https://linkedin.com/in/fia-houston-hamilton-430098353"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener"
                  style={{ color: 'var(--cream)', opacity: 0.75, transition: 'opacity 0.2s ease' }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>

                <a
                  href="https://figureitoutwithfia.substack.com"
                  aria-label="Substack"
                  target="_blank"
                  rel="noopener"
                  style={{ color: 'var(--cream)', opacity: 0.75, transition: 'opacity 0.2s ease' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                    <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div
            className="lg:w-[55%] animate-slide-right stagger-5"
            style={{
              backgroundColor: 'var(--cream)',
              padding: 'clamp(80px, 10vw, 120px) clamp(24px, 5vw, 60px)',
            }}
          >
            {formState === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center" style={{ minHeight: 300 }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 24 }}>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontSize: 32,
                    color: 'var(--burgundy)',
                    margin: 0,
                    marginBottom: 12,
                  }}
                >
                  Message Sent
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: 16,
                    color: 'var(--near-black)',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  Thank you for reaching out. I will be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={shake ? 'shake' : ''}>
                {['firstName', 'lastName', 'email'].map((field) => (
                  <div key={field} style={{ marginBottom: 24 }}>
                    <label style={labelStyle}>
                      {field === 'firstName'
                        ? 'FIRST NAME'
                        : field === 'lastName'
                          ? 'LAST NAME'
                          : 'EMAIL'}
                    </label>

                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      name={field}
                      placeholder={
                        field === 'firstName'
                          ? 'Your first name'
                          : field === 'lastName'
                            ? 'Your last name'
                            : 'your@email.com'
                      }
                      style={inputStyle(field)}
                      onFocus={(e) => {
                        e.currentTarget.style.borderBottomColor = 'var(--olive)';
                      }}
                      onBlur={(e) => {
                        if (!errors[field]) {
                          e.currentTarget.style.borderBottomColor = 'rgba(134, 124, 74, 0.35)';
                        }
                      }}
                    />
                  </div>
                ))}

                <div style={{ marginBottom: 24 }}>
                  <label style={{ ...labelStyle, marginBottom: 12 }}>
                    ENQUIRY TYPE
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 12 }}>
                    {inquiryOptions.map((option) => (
                      <label key={option} className="flex items-center cursor-pointer" style={{ gap: 10 }}>
                        <input
                          type="checkbox"
                          name="inquiryType"
                          value={option}
                          style={{ width: 20, height: 20, accentColor: 'var(--burgundy)' }}
                        />

                        <span
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontWeight: 400,
                            fontSize: 16,
                            color: 'var(--near-black)',
                          }}
                        >
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={labelStyle}>
                    MESSAGE
                  </label>

                  <textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    rows={4}
                    style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 120 }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderBottomColor = 'var(--olive)';
                    }}
                    onBlur={(e) => {
                      if (!errors.message) {
                        e.currentTarget.style.borderBottomColor = 'rgba(134, 124, 74, 0.35)';
                      }
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    backgroundColor: 'var(--burgundy)',
                    color: 'var(--cream)',
                    borderRadius: 100,
                    padding: '16px 48px',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 500,
                    fontSize: 16,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  SUBMIT
                </button>

                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    fontSize: 14,
                    color: 'var(--near-black)',
                    opacity: 0.6,
                    marginTop: 16,
                  }}
                >
                  Discovery calls are for serious enquiries. I do not give quotes over DM.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}