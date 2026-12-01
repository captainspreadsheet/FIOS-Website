'use client';

import { useState } from 'react';
import { contactLimits } from '@/lib/contact-form';

const paragraphStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 400,
  fontSize: 'clamp(16px, 1.5vw, 18px)',
  color: 'var(--cream)',
  opacity: 0.82,
  lineHeight: 1.6,
  margin: 0,
};

export default function FluentPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || loading || submitted) return;

    const formNote = new FormData(event.currentTarget).get('formNote');
    setLoading(true);
    setNotice('');

    try {
      const response = await fetch('/api/contact/fluent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, formNote }),
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail('');
      } else if (response.status === 429) {
        setNotice('Too many attempts. Please wait a minute and try again.');
      } else if (response.status === 400) {
        setNotice('Please check your email address and try again.');
      } else {
        setNotice('You could not join the waitlist. Please try again.');
      }
    } catch {
      setNotice('You could not join the waitlist. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        background:
          'radial-gradient(circle at top, rgba(134, 124, 74, 0.18) 0%, rgba(54, 31, 28, 0) 38%), var(--near-black)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 64,
        paddingBottom: 80,
        paddingLeft: 'clamp(24px, 5vw, 80px)',
        paddingRight: 'clamp(24px, 5vw, 80px)',
      }}
    >
      <div
        style={{
          maxWidth: 600,
          width: '100%',
          marginTop: 'auto',
          marginBottom: 'auto',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(48px, 8vw, 80px)',
            color: 'var(--cream)',
            lineHeight: 1.0,
            letterSpacing: '-1px',
            margin: 0,
            animation: 'heroFadeUp 1s ease-out 0.3s both',
          }}
        >
          Fluent
        </h1>

        <div
          style={{
            maxWidth: 480,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            animation: 'heroFadeUpSmall 0.7s ease-out 0.6s both',
          }}
        >
          <p style={paragraphStyle}>
            Most AI courses teach you how to create using the tools that exist today. Which is fine until the tools change. And they will.
          </p>

          <p style={paragraphStyle}>
            Fluent is a tool-agnostic AI course. It teaches the methodology, not the manual. You&apos;ll learn to create whatever you can dream and adapt the moment the industry updates, because you&apos;ll understand the thinking underneath the tools, not just the tools themselves.
          </p>

          <p style={paragraphStyle}>
            If Fluent has done its job, you&apos;ll never need to buy anything from me, or anyone, ever again.
          </p>

          <p style={paragraphStyle}>
            It might also be so good that you still want to.
          </p>

          <p style={paragraphStyle}>
            It is currently in beta testing. You&apos;ll hear from me when the next cohort goes live. Once, not daily.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            width: '100%',
            maxWidth: 400,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            animation: 'heroFadeUpSmall 0.7s ease-out 0.8s both',
          }}
        >
          <div hidden>
            <input type="text" name="formNote" tabIndex={-1} autoComplete="off" />
          </div>
          <input
            type="email"
            maxLength={contactLimits.email}
            name="email"
            aria-label="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="your@email.com"
            required
            disabled={loading || submitted}
            style={{
              width: '100%',
              border: 'none',
              borderBottom: '1px solid rgba(212, 202, 146, 0.45)',
              background: 'transparent',
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 16,
              color: 'var(--cream)',
              padding: '12px 0',
              outline: 'none',
              textAlign: 'center',
            }}
          />

          <button
            type="submit"
            disabled={loading || submitted}
            style={{
              backgroundColor: 'var(--blush)',
              color: 'var(--burgundy)',
              borderRadius: 100,
              padding: '16px 40px',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: 16,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              border: '1px solid rgba(212, 202, 146, 0.35)',
              cursor: loading || submitted ? 'default' : 'pointer',
              width: '100%',
              opacity: loading || submitted ? 0.7 : 1,
            }}
          >
            {loading ? 'Joining...' : 'Join the waitlist'}
          </button>
          {notice && <p role="alert" style={paragraphStyle}>{notice}</p>}
        </form>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontStyle: 'italic',
            fontSize: 14,
            color: 'var(--cream)',
            opacity: 0.6,
            margin: 0,
            animation: 'heroFadeIn 0.7s ease-out 1s both',
          }}
        >
          No spam. Just a heads up when doors open.
        </p>
      </div>
    </main>
  );
}
