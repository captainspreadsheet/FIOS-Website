'use client';

import Archive from '@/sections/Archive';

// TODO: embed Substack RSS feed — replace Archive section with live feed
// Substack publication URL: [add your Substack URL here]

export default function BlogPage() {
  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>
      <div
        style={{
          backgroundColor: 'var(--near-black)',
          paddingTop: 'clamp(120px, 12vw, 160px)',
          paddingBottom: 'clamp(60px, 8vw, 100px)',
          paddingLeft: 'clamp(24px, 5vw, 80px)',
          paddingRight: 'clamp(24px, 5vw, 80px)',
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
            marginBottom: 16,
            animation: 'heroFadeIn 0.8s ease-out 0.1s both',
          }}
        >
          SUBSTACK
        </p>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(48px, 7vw, 80px)',
            color: 'var(--cream)',
            lineHeight: 1.0,
            letterSpacing: '-1px',
            margin: 0,
            animation: 'heroFadeUp 1s ease-out 0.3s both',
          }}
        >
          Figure It Out with Fia
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontStyle: 'italic',
            fontSize: 'clamp(16px, 2vw, 22px)',
            color: 'var(--cream)',
            opacity: 0.72,
            margin: 0,
            marginTop: 16,
            animation: 'heroFadeIn 0.8s ease-out 0.6s both',
          }}
        >
          Thinking out loud.
        </p>
      </div>

      <div
        style={{
          animation: 'heroFadeUpSmall 0.8s ease-out 0.7s both',
        }}
      >
        <Archive />
      </div>
    </div>
  );
}