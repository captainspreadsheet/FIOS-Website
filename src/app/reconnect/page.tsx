'use client';

import { useState } from 'react';

export default function ReconnectPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        tags: ['reconnect waitlist'],
        source: 'Reconnect',
      }),
    });

    if (response.ok) setSubmitted(true);
    setLoading(false);
  };

  return (
    <div
      style={{
        background:
          'radial-gradient(circle at top, rgba(134, 124, 74, 0.18) 0%, rgba(54, 31, 28, 0) 38%), var(--near-black)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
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
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'var(--khaki)',
            margin: 0,
            animation: 'heroFadeIn 0.8s ease-out 0.1s both',
          }}
        >
          COMING SOON
        </p>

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
          Reconnect
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            fontSize: 'clamp(16px, 1.5vw, 18px)',
            color: 'var(--cream)',
            opacity: 0.82,
            lineHeight: 1.6,
            margin: 0,
            maxWidth: 480,
            animation: 'heroFadeUpSmall 0.7s ease-out 0.6s both',
          }}
        >
A modern creative recovery cohort for ambitious people who&apos;ve lost momentum.

Twelve weeks of reflective practice designed to help you reconnect with your creativity and build meaningful work in the digital age.
Leave your email and I’ll let you know when doors open.
        </p>

        {submitted ? (
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 20,
              color: 'var(--khaki)',
              margin: 0,
              animation: 'heroFadeUpSmall 0.7s ease-out both',
            }}
          >
            You&apos;re on the list.
          </p>
        ) : (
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
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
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
              disabled={loading}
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
                cursor: loading ? 'wait' : 'pointer',
                width: '100%',
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? 'JOINING...' : 'JOIN THE WAITLIST'}
            </button>
          </form>
        )}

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
    </div>
  );
}