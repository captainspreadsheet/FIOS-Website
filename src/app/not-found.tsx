import type React from 'react';
import Link from 'next/link';

const pageStyle: React.CSSProperties = {
  backgroundColor: 'var(--cream)',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 'clamp(80px, 10vw, 120px) clamp(24px, 5vw, 80px)',
};

const innerStyle: React.CSSProperties = {
  maxWidth: 600,
  textAlign: 'center',
};

const kickerStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: 'var(--olive)',
  margin: '0 0 24px',
  display: 'block',
};

const headingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 400,
  fontSize: 'clamp(80px, 14vw, 160px)',
  color: 'var(--burgundy)',
  lineHeight: 0.9,
  letterSpacing: '-4px',
  margin: '0 0 32px',
};

const bodyStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 400,
  fontSize: 'clamp(16px, 1.5vw, 18px)',
  color: 'var(--near-black)',
  lineHeight: 1.7,
  margin: '0 0 48px',
  opacity: 0.8,
};

const ctaStyle: React.CSSProperties = {
  display: 'inline-block',
  backgroundColor: 'var(--burgundy)',
  color: 'var(--cream)',
  borderRadius: 100,
  padding: '16px 48px',
  fontFamily: 'var(--font-body)',
  fontWeight: 500,
  fontSize: 13,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  textDecoration: 'none',
};

export default function NotFound() {
  return (
    <div style={pageStyle}>
      <div style={innerStyle}>
        <span style={kickerStyle}>Figure It Out With Fia</span>
        <h1 style={headingStyle}>404</h1>
        <p style={bodyStyle}>
          This page doesn&apos;t exist. Either the link is broken or it never did.
          Either way - ordinary isn&apos;t in your vocabulary, so let&apos;s get you somewhere useful.
        </p>
        <Link href="/" style={ctaStyle}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}