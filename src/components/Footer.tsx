'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--cream)', borderTop: '1px solid var(--burgundy)' }}>
      <div
        className="mx-auto flex flex-col md:flex-row items-center justify-between"
        style={{ maxWidth: 1440, padding: 'clamp(24px, 3vw, 40px) 40px', gap: 20 }}
      >
        <Link href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <img src="/logo.svg" alt="Fia Houston-Hamilton" style={{ height: 40 }} />
        </Link>

        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 13, color: 'var(--burgundy)', opacity: 0.6, margin: '0 0 4px' }}>
            &copy; 2026 Figure It Out with Fia. All rights reserved.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 13, color: 'var(--burgundy)', opacity: 0.6, margin: 0 }}>
            <a href="https://create.fiahoustonhamilton.com/privacy-policy-863448" target="_blank" rel="noopener" style={{ color: 'var(--burgundy)', textDecoration: 'underline' }}>Privacy Policy</a>
            {' '}|{' '}
            <a href="https://create.fiahoustonhamilton.com/terms-and-conditions" target="_blank" rel="noopener" style={{ color: 'var(--burgundy)', textDecoration: 'underline' }}>Terms</a>
          </p>
        </div>

        <div className="flex items-center" style={{ gap: 16, flexShrink: 0 }}>
          <a href="https://instagram.com/figureitoutwithfia" aria-label="Instagram" target="_blank" rel="noopener"
            style={{ color: 'var(--burgundy)', opacity: 0.6, transition: 'opacity 0.2s ease' }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = '1'; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = '0.6'; }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="https://linkedin.com/in/fia-houston-hamilton-430098353" aria-label="LinkedIn" target="_blank" rel="noopener"
            style={{ color: 'var(--burgundy)', opacity: 0.6, transition: 'opacity 0.2s ease' }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = '1'; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = '0.6'; }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a href="https://figureitoutwithfia.substack.com" aria-label="Substack" target="_blank" rel="noopener"
            style={{ color: 'var(--burgundy)', opacity: 0.6, transition: 'opacity 0.2s ease' }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = '1'; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = '0.6'; }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
              <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}