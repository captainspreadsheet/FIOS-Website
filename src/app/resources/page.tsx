'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';

// ─── Page layout ──────────────────────────────────────────────────────────────

const pageWrap: React.CSSProperties = {
  backgroundColor: 'var(--cream)',
  minHeight: '100vh',
};

const heroSection: React.CSSProperties = {
  padding: 'clamp(120px, 12vw, 160px) clamp(24px, 5vw, 80px) clamp(60px, 8vw, 80px)',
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
  lineHeight: 1.0,
  letterSpacing: '-1px',
  margin: '0 0 20px',
};

const heroSubtitle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 400,
  fontSize: 'clamp(15px, 1.4vw, 18px)',
  color: 'var(--near-black)',
  lineHeight: 1.65,
  margin: 0,
  maxWidth: 480,
  opacity: 0.85,
};

const gridSection: React.CSSProperties = {
  padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)',
};

// ─── Card styles ──────────────────────────────────────────────────────────────

const cardWrap: React.CSSProperties = {
  backgroundColor: 'var(--cream)',
  border: '1px solid rgba(134, 124, 74, 0.28)',
  borderRadius: 24,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
};

const cardImgWrap: React.CSSProperties = {
  width: '100%',
  aspectRatio: '4 / 3',
  overflow: 'hidden',
  flexShrink: 0,
};

const cardImg: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  display: 'block',
};

const cardBody: React.CSSProperties = {
  padding: '24px 24px 28px',
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
};

const cardTopRow: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: 16,
};

const cardKicker: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 10,
  letterSpacing: '2.5px',
  textTransform: 'uppercase',
  color: 'var(--olive)',
};

const pricePaid: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 12,
  letterSpacing: '1px',
  backgroundColor: 'var(--burgundy)',
  color: 'var(--cream)',
  padding: '4px 12px',
  borderRadius: 4,
  flexShrink: 0,
};

const priceFree: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 12,
  letterSpacing: '1px',
  border: '1px solid var(--olive)',
  color: 'var(--olive)',
  padding: '4px 12px',
  borderRadius: 4,
  flexShrink: 0,
};

const cardTitle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 400,
  fontSize: 'clamp(22px, 2.2vw, 28px)',
  color: 'var(--burgundy)',
  lineHeight: 1.05,
  letterSpacing: '-0.3px',
  margin: '0 0 6px',
};

const cardType: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 10,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: 'var(--olive)',
  margin: '0 0 16px',
};

const cardDesc: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 400,
  fontSize: 14,
  color: 'var(--near-black)',
  lineHeight: 1.75,
  margin: '0 0 24px',
  flex: 1,
  opacity: 0.82,
};

const cardCTA: React.CSSProperties = {
  display: 'block',
  textAlign: 'center',
  backgroundColor: 'var(--burgundy)',
  color: 'var(--cream)',
  padding: '14px 20px',
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 11,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  textDecoration: 'none',
  borderRadius: 6,
  marginTop: 'auto',
};

// ─── Products data ────────────────────────────────────────────────────────────

const products = [
  {
    kicker: 'Beta Access',
    price: '£47',
    isPaid: true,
    title: 'Pocket DoP',
    type: 'Custom GPT',
    desc: 'Stop generating. Start directing. One image becomes a complete campaign without skipping the entire creative process.',
    cta: 'Get Beta Access →',
    href: 'https://create.fiahoustonhamilton.com/products/pocket-dop-page',
    img: '/images/resources-pocketdop.png',
    alt: 'Pocket DoP - Director of Photography GPT',
  },
  {
    kicker: 'Free Email Course',
    price: 'Free',
    isPaid: false,
    title: 'See. Think. Make.',
    type: '5-Part Series',
    desc: "Five emails. Go from 'this could be anyone's' to content that's unmistakably you. Build the thinking behind the work, not just the workflow.",
    cta: 'Start the Course →',
    href: 'https://create.fiahoustonhamilton.com/see-think-make',
    img: '/images/resources-seethinkmake.png',
    alt: 'See. Think. Make. - Email Course',
  },
  {
    kicker: 'Free Resource',
    price: 'Free',
    isPaid: false,
    title: 'Cinematic AI Guide',
    type: 'PDF Guide',
    desc: 'You have good taste. Now learn how to use it. Find out why your AI visuals feel flat and the one thing that fixes it.',
    cta: 'Get the Guide →',
    href: 'https://create.fiahoustonhamilton.com/cinematic-ai-guide',
    img: '/images/portfolio/actionfia1.png',
    alt: 'Cinematic AI Guide',
  },
  {
    kicker: 'Free Guide',
    price: 'Free',
    isPaid: false,
    title: 'Clone Yourself',
    type: 'AI Twin Workflow',
    desc: 'Exactly how I clone myself with just one photo. Quick-start guide to building your AI twin in exchange for 30 seconds of your time.',
    cta: 'Get the Guide →',
    href: 'https://create.fiahoustonhamilton.com/clone-yourself',
    img: '/images/resources-clone-yourself.png',
    alt: 'Clone Yourself - AI Twin Guide',
  },
];

const staggerClasses = ['', 'stagger-1', 'stagger-2', 'stagger-3'];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ResourcesPage() {
  useScrollReveal();

  return (
    <div style={pageWrap}>

      {/* Hero */}
      <div style={heroSection}>
        <p className="hero-tagline" style={kickerStyle}>
          Figure It Out With Fia
        </p>
        <h1 className="hero-name" style={heroHeading}>
          Resources
        </h1>
      </div>

      {/* Card grid */}
      <div style={gridSection}>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ gap: 20, alignItems: 'stretch' }}
        >
          {products.map((p, i) => (
            <div
              key={p.title}
              className={`animate-on-scroll ${staggerClasses[i]}`}
              style={cardWrap}
            >
              {/* Image */}
              <div style={cardImgWrap}>
                <img src={p.img} alt={p.alt} style={cardImg} />
              </div>

              {/* Copy */}
              <div style={cardBody}>
                <div style={cardTopRow}>
                  <span style={cardKicker}>{p.kicker}</span>
                  <span style={p.isPaid ? pricePaid : priceFree}>{p.price}</span>
                </div>

                <h2 style={cardTitle}>{p.title}</h2>
                <p style={cardType}>{p.type}</p>
                <p style={cardDesc}>{p.desc}</p>

                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={cardCTA}
                >
                  {p.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}