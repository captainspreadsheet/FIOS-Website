'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';

const pageWrap: React.CSSProperties = {
  backgroundColor: 'var(--cream)',
  minHeight: '100vh',
};

const heroSection: React.CSSProperties = {
  padding: 'clamp(120px, 12vw, 160px) clamp(24px, 5vw, 80px) clamp(60px, 8vw, 80px)',
  borderBottom: '1px solid rgba(134, 124, 74, 0.35)',
};

const kickerStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 13,
  letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--olive)', margin: '0 0 16px',
};

const heroHeading: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 400,
  fontSize: 'clamp(48px, 7vw, 80px)', color: 'var(--burgundy)',
  lineHeight: 1.0, letterSpacing: '-1px', margin: 0,
};

const projectSection: React.CSSProperties = {
  padding: 'clamp(80px, 8vw, 120px) clamp(24px, 5vw, 80px)',
  borderBottom: '1px solid rgba(134, 124, 74, 0.28)',
};

const projectLabel: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 11,
  letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--olive)',
  margin: '0 0 12px',
};

const projectTitle: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 400,
  fontSize: 'clamp(32px, 4vw, 56px)', color: 'var(--burgundy)',
  lineHeight: 1.0, letterSpacing: '-0.5px', margin: '0 0 32px',
};

const projectDesc: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontWeight: 400,
  fontSize: 'clamp(15px, 1.4vw, 17px)', color: 'var(--near-black)',
  lineHeight: 1.75, margin: '0 0 20px',
};

const ctaDark: React.CSSProperties = {
  display: 'inline-block', backgroundColor: 'var(--burgundy)', color: 'var(--cream)',
  borderRadius: 100, padding: '14px 36px', fontFamily: 'var(--font-body)',
  fontWeight: 500, fontSize: 13, letterSpacing: '2px',
  textTransform: 'uppercase', textDecoration: 'none',
};

const ctaLight: React.CSSProperties = {
  display: 'inline-block', backgroundColor: 'var(--blush)', color: 'var(--burgundy)',
  borderRadius: 100, padding: '16px 48px', fontFamily: 'var(--font-body)',
  fontWeight: 500, fontSize: 13, letterSpacing: '2px',
  textTransform: 'uppercase', textDecoration: 'none',
};

const mediaImg: React.CSSProperties = {
  width: '100%',
  height: '100%',
  borderRadius: 24,
  display: 'block',
  objectFit: 'cover',
  border: '1px solid rgba(134, 124, 74, 0.18)',
};

const mediaVid: React.CSSProperties = {
  width: '100%',
  height: '100%',
  borderRadius: 24,
  display: 'block',
  objectFit: 'cover',
  border: '1px solid rgba(134, 124, 74, 0.18)',
};

const mediaWrap169: React.CSSProperties = {
  width: '100%',
  aspectRatio: '16/9',
  borderRadius: 24,
  overflow: 'hidden'
};

const mediaWrapPortrait: React.CSSProperties = {
  width: '100%',
  aspectRatio: '3/4',
  borderRadius: 24,
  overflow: 'hidden'
};

const flexImgWrap: React.CSSProperties = {
  overflow: 'hidden',
  borderRadius: 24,
};

const ctaBlock: React.CSSProperties = {
  padding: 'clamp(80px, 8vw, 120px) clamp(24px, 5vw, 80px)',
  textAlign: 'center',
  backgroundColor: 'var(--near-black)',
};

const ctaBlockHeading: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 400,
  fontStyle: 'italic',
  fontSize: 'clamp(24px, 3vw, 40px)',
  color: 'var(--cream)',
  margin: '0 0 32px',
};

export default function SelectedWorkPage() {
  useScrollReveal();

  return (
    <div style={pageWrap}>

      {/* Hero */}
      <div style={heroSection}>
        <p className="hero-tagline" style={kickerStyle}>
        Figure It Out With Fia
        </p>

        <h1 className="hero-name" style={heroHeading}>
          Selected Work
        </h1>
      </div>

      {/* FIOS Hair Ritual */}
      <div style={projectSection}>
        <div className="flex flex-col lg:flex-row" style={{ gap: 16, marginBottom: 16 }}>
          <div className="lg:w-[50%] animate-slide-left">
            <div style={mediaWrapPortrait}>
              <video autoPlay muted loop playsInline style={mediaVid}>
                <source src="/images/portfolio/haircarebottlewater.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          <div className="lg:w-[50%] animate-slide-right stagger-1">
            <div style={mediaWrapPortrait}>
              <img
                src="/images/portfolio/HaircareBrief-9.webp"
                alt="FIOS Hair Ritual brief"
                style={mediaImg}
              />
            </div>
          </div>
        </div>

        <div
          className="flex flex-col lg:flex-row"
          style={{ gap: 60, alignItems: 'center', marginTop: 16 }}
        >
          <div className="lg:w-[50%] animate-scale-up">
            <img
              src="/images/portfolio/FIOSHairOil9Grid.webp"
              alt="FIOS Hair Ritual campaign"
              style={{ ...mediaImg, height: 'auto' }}
            />
          </div>

          <div className="lg:w-[50%] animate-on-scroll stagger-2">
            <p style={projectLabel}>Campaign Concepts / AI Production</p>

            <h2 style={projectTitle}>FIOS - The Original Hair Ritual</h2>

            <p style={projectDesc}>
              A full brand identity and campaign concept developed from brief to final asset library.
              The challenge was to make AI-produced imagery feel photographed - warm, material,
              and grounded in the ritual itself rather than the aesthetics of modern beauty.
            </p>

            <p style={projectDesc}>
              All imagery was art-directed to brief and produced using AI generation workflows,
              then refined individually to preserve texture, maintain consistent light,
              and ensure the work reads as photographed rather than rendered.
            </p>

            <a href="/contact" style={ctaDark}>
              Enquire about branding and campaign work
            </a>
          </div>
        </div>
      </div>

      {/* Clinicare */}
      <div style={projectSection}>
        <div
          className="flex flex-col lg:flex-row-reverse"
          style={{ gap: 60, alignItems: 'center' }}
        >
          <div className="lg:w-[55%] animate-slide-right">
            <img
              src="/images/portfolio/clinicare9grid.webp"
              alt="Clinicare Cinematic UGC"
              style={{ ...mediaImg, height: 'auto' }}
            />

            <div className="animate-scale-up stagger-1" style={{ marginTop: 16 }}>
              <div style={mediaWrap169}>
                <video autoPlay muted loop playsInline style={mediaVid}>
                  <source src="/images/portfolio/clinicaremusicvideo.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>

          <div className="lg:w-[45%] animate-slide-left stagger-2">
            <p style={projectLabel}>Cinematic UGC / AI Production</p>

            <h2 style={projectTitle}>Clinicare - Cinematic UGC</h2>

            <p style={projectDesc}>
              UGC works because it&apos;s real. The format signals authenticity - a real person,
              a real routine, a genuine recommendation. Most AI content loses that the moment
              it prioritises aesthetics over reality.
            </p>

            <p style={projectDesc}>
              This is UGC, elevated. Campaign quality visuals created by a real person
              who loves your product.
            </p>

            <a href="/contact" style={ctaDark}>
              Enquire about UGC and Brand Partnerships with The Look
            </a>
          </div>
        </div>
      </div>

      {/* Figure It Out Series */}
      <div style={projectSection}>
        <div
          className="flex flex-col lg:flex-row"
          style={{ gap: 60, alignItems: 'stretch' }}
        >

          {/* LEFT IMAGES */}
          <div
            className="lg:w-[50%] flex flex-col"
            style={{ gap: 16 }}
          >
            <div className="animate-slide-left" style={flexImgWrap}>
              <img
                src="/images/portfolio/actionfia1.webp"
                alt="Figure It Out"
                style={mediaImg}
              />
            </div>

            <div className="animate-slide-left stagger-1" style={flexImgWrap}>
              <img
                src="/images/portfolio/actionfia2.webp"
                alt="Figure It Out"
                style={mediaImg}
              />
            </div>
          </div>

          {/* RIGHT COPY + WIDE IMAGE */}
          <div
            className="lg:w-[50%] flex flex-col"
            style={{ justifyContent: 'space-between' }}
          >
            <div className="animate-slide-right">
              <p style={projectLabel}>AI-Native Content IP</p>

              <h2 style={projectTitle}>Figure It Out - The Series</h2>

              <p style={projectDesc}>
                A video game-style narrative series built entirely through AI production.
                Each episode follows a consistent AI twin across environments, storylines,
                and formats. The social mechanics are built into the concept - audience
                participation and retention designed in from the start.
              </p>

              <p style={projectDesc}>
                Most branded content is made once and retired. This is designed to compound.
                A consistent AI twin means new episodes, new environments, and new product
                integrations can be produced without filming.
              </p>
            </div>

            <div className="animate-scale-up stagger-2" style={{ marginTop: 32 }}>
              <img
                src="/images/portfolio/fiowide.webp"
                alt="Figure It Out Wide"
                style={mediaImg}
              />
            </div>
          </div>
        </div>

        {/* FULL WIDTH VIDEO */}
        <div className="animate-on-scroll stagger-3" style={{ marginTop: 24 }}>
          <div style={mediaWrap169}>
            <video autoPlay muted loop playsInline style={mediaVid}>
              <source src="/images/portfolio/fiovideo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>

      {/* Closing CTA */}
      <div style={ctaBlock}>
        <p className="animate-on-scroll" style={ctaBlockHeading}>Not sure where to start?</p>

        <a
          className="animate-scale-up stagger-1"
          href="https://api.satorifunnels.co/widget/booking/21R8kadGlSMjq822SjpN"
          target="_blank"
          rel="noopener noreferrer"
          style={ctaLight}
        >
          Book A Call
        </a>
      </div>

    </div>
  );
}