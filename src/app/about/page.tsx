'use client';

const pageStyle: React.CSSProperties = {
  background:
    'radial-gradient(circle at top right, rgba(134, 124, 74, 0.16) 0%, rgba(54, 31, 28, 0) 36%), var(--near-black)',
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  padding: 'clamp(100px, 10vw, 140px) clamp(32px, 5vw, 80px)',
};

const wrapperStyle: React.CSSProperties = {
  maxWidth: 1440,
  margin: '0 auto',
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: 'clamp(40px, 6vw, 80px)',
};

const textColStyle: React.CSSProperties = {
  flex: 1,
};

const headingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 400,
  fontSize: 'clamp(48px, 6vw, 90px)',
  color: 'var(--cream)',
  lineHeight: 0.9,
  letterSpacing: '-2px',
  margin: 0,
  marginBottom: 40,
};

const kickerStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 700,
  fontSize: 13,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  color: 'var(--khaki)',
  margin: '0 0 24px',
};

const paraStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 400,
  fontSize: 'clamp(15px, 1.4vw, 17px)',
  color: 'var(--cream)',
  opacity: 0.82,
  lineHeight: 1.75,
  margin: '0 0 20px',
};

const ctaStyle: React.CSSProperties = {
  display: 'inline-block',
  backgroundColor: 'var(--blush)',
  color: 'var(--burgundy)',
  borderRadius: 100,
  padding: '16px 48px',
  fontFamily: 'var(--font-body)',
  fontWeight: 500,
  fontSize: 14,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  textDecoration: 'none',
  marginTop: 40,
  border: '1px solid rgba(212, 202, 146, 0.35)',
};

const photoColStyle: React.CSSProperties = {
  width: 'clamp(280px, 30vw, 420px)',
  flexShrink: 0,
};

const photoStyle: React.CSSProperties = {
  width: '100%',
  aspectRatio: '3/4',
  objectFit: 'cover',
  objectPosition: 'center top',
  borderRadius: 24,
  display: 'block',
  border: '1px solid rgba(212, 202, 146, 0.35)',
};

export default function AboutPage() {
  return (
    <div style={pageStyle}>
      <div style={wrapperStyle}>

        <div style={textColStyle}>
          <p
            style={{
              ...kickerStyle,
              animation: 'heroFadeIn 0.8s ease-out 0.1s both',
            }}
          >
            The person behind it
          </p>

          <h1
            style={{
              ...headingStyle,
              animation: 'heroFadeUp 1s ease-out 0.3s both',
            }}
          >
            Hi,<br />I&apos;m Fia.
          </h1>

          <p
            style={{
              ...paraStyle,
              animation: 'heroFadeUpSmall 0.7s ease-out 0.6s both',
            }}
          >
            I&apos;ve lived multiple lives. My career history alone looks like the opening credits to Star Wars. Over the past 15+ years, I&apos;ve worked across multiple industries collecting nuggets along the way but the most important thing you need to know about me is that I dream big.
          </p>

          <p
            style={{
              ...paraStyle,
              animation: 'heroFadeUpSmall 0.7s ease-out 0.8s both',
            }}
          >
            The idea comes first, we then figure out how to make it happen.
          </p>

          <p
            style={{
              ...paraStyle,
              animation: 'heroFadeUpSmall 0.7s ease-out 1s both',
            }}
          >
            In my spare time I enjoy making things - I can whip up a 2 piece suit over a weekend. I enjoy cups of tea and witnessing people dare to dream.
          </p>

          <p
            style={{
              ...paraStyle,
              margin: 0,
              animation: 'heroFadeIn 0.7s ease-out 1.2s both',
            }}
          >
            Who I actually am evolves on a regular basis and that&apos;s the way I like it.
          </p>

          <a
            href="https://api.satorifunnels.co/widget/booking/21R8kadGlSMjq822SjpN"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              ...ctaStyle,
              animation: 'heroFadeUpSmall 0.7s ease-out 1.4s both',
            }}
          >
            Book A Call
          </a>
        </div>

        <div
          style={{
            ...photoColStyle,
            animation: 'heroFadeIn 1s ease-out 0.5s both',
          }}
        >
          <img src="/images/aboutme.png" alt="Fia Houston-Hamilton" style={photoStyle} />
        </div>

      </div>
    </div>
  );
}