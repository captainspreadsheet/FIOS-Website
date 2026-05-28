'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';

const pageWrap: React.CSSProperties = { backgroundColor: 'var(--cream)', minHeight: '100vh' };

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
  lineHeight: 1, letterSpacing: '-1px', margin: 0,
};

const serviceCta: React.CSSProperties = {
  display: 'inline-block', alignSelf: 'flex-start',
  backgroundColor: 'var(--burgundy)', color: 'var(--cream)',
  borderRadius: 100, padding: '16px 40px', fontFamily: 'var(--font-body)',
  fontWeight: 500, fontSize: 16, letterSpacing: '2px',
  textTransform: 'uppercase', textDecoration: 'none',
};

const twoColWrap: React.CSSProperties = {
  display: 'flex', gap: 60, alignItems: 'center', flexWrap: 'wrap',
};

const copyCol: React.CSSProperties = {
  flex: 1, minWidth: 300, display: 'flex', flexDirection: 'column', gap: 24,
};

const calendarCol: React.CSSProperties = { flex: 1, minWidth: 300 };

const iframeStyle: React.CSSProperties = {
  width: '100%', border: 'none', overflow: 'hidden', minHeight: 900, display: 'block',
};

const eyebrowStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14,
  letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--olive)', margin: 0, marginBottom: 12,
};

const titleRowStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'baseline', gap: 24, flexWrap: 'wrap',
};

const titleStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)', fontWeight: 400,
  fontSize: 'clamp(36px, 5vw, 64px)', color: 'var(--burgundy)',
  lineHeight: 1, letterSpacing: '-0.5px', margin: 0,
};

const priceStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 24, color: 'var(--olive)',
};

const descStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontWeight: 400,
  fontSize: 'clamp(16px, 1.5vw, 18px)', color: 'var(--near-black)', lineHeight: 1.6, margin: 0,
};

const listStyle: React.CSSProperties = {
  listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12,
};

const listItemStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 16,
  color: 'var(--near-black)', lineHeight: 1.6, paddingLeft: 20, position: 'relative',
};

const listBulletStyle: React.CSSProperties = {
  position: 'absolute', left: 0, color: 'var(--olive)', fontWeight: 700,
};

// ─── The Eye photo styles ─────────────────────────────────────────────────────

const eyePhotoCol: React.CSSProperties = {
  width: 'clamp(280px, 28vw, 400px)',
  flexShrink: 0,
};

const eyePhotoStyle: React.CSSProperties = {
  width: '100%',
  aspectRatio: '3/4',
  objectFit: 'cover',
  objectPosition: 'center top',
  borderRadius: 24,
  display: 'block',
  border: '1px solid rgba(134, 124, 74, 0.22)',
};

// ─── Services data ────────────────────────────────────────────────────────────

const serviceDetails = [
  {
    id: 'the-eye',
    title: 'The Eye',
    eyebrow: 'FREE BRAND AUDIT',
    price: 'Free',
    description: 'A free 30-minute call with an external creative director perspective on your brand. You have taste, you have ideas, you have probably been at this for a while. The problem is that none of it quite hangs together yet - and you are not sure why. That is what this session is for.',
    includes: [
      '30-minute video call',
      'External review of your brand presence and positioning',
      'Honest human assessment - no generic AI responses',
      'Clear direction on what to prioritise next',
    ],
    cta: 'Book The Eye',
    href: 'https://create.fiahoustonhamilton.com/the-eye-audit',
  },
  {
    id: 'the-look',
    title: 'The Look',
    eyebrow: 'DONE-FOR-YOU CONTENT',
    price: 'Custom Scope',
    description: 'Done-for-you content creation and creative direction for brands, founders, and creators who want a more cinematic, cohesive, and recognisable online presence.',
    includes: [
      'AI Twin builds',
      'Campaign visuals',
      'Social media and marketing assets',
      'Creative direction',
      'Launch content',
      'Short-form video content',
    ],
    cta: 'View Selected Work',
    href: '/selectedwork',
  },
  {
    id: 'creative-os',
    title: 'Creative OS',
    eyebrow: 'STRATEGY CALL + BUILD',
    price: '£150',
    description: 'A 60-minute working session for founders with a specific problem to solve. Unlike the audit, you come with something concrete - a workflow that is broken, a content system that is not converting, an AI tool you cannot get to work. We solve it together in the session and you leave with a written action plan. From there you can choose to have it built out or take it away yourself.',
    includes: [
      '60-minute working strategy session',
      'Written action plan delivered after the call',
      'Custom AI systems and GPT development',
      'Content ecosystem and execution support',
      'Workflow design and bottleneck removal',
      'Personalised systems built around how you naturally work',
    ],
    cta: '',
    href: '',
  },
  {
    id: 'world-built',
    title: 'Your World, Built',
    eyebrow: 'CREATIVE ECOSYSTEM',
    price: 'Investment from £2,500',
    description: 'Your World, Built is a guided creative incubation process for founders trying to close the gap between what they imagine and what currently exists. Together, we clarify your positioning, creative identity, aesthetic language, and business direction - then build the systems, content ecosystem, and brand world needed to release it into the real world with momentum.',
    includes: [
      'Identity, positioning, and creative direction',
      'Visual worldbuilding across every touchpoint',
      'Content ecosystem and platform strategy',
      'AI-assisted creative systems and workflows',
      'Launch assets and experimentation framework',
      'Feedback analysis and iteration support',
    ],
    cta: 'Start a Conversation',
    href: '/contact',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  useScrollReveal();

  return (
    <div style={pageWrap}>
      <div style={heroSection}>
        <p className="hero-tagline" style={kickerStyle}>Figure It Out With Fia</p>
        <h1 className="hero-name" style={heroHeading}>Services</h1>
      </div>

      <div style={{ maxWidth: 1440, margin: '0 auto', padding: 'clamp(80px, 10vw, 120px) 40px' }}>
        {serviceDetails.map((service, index) => (
          <div
            key={service.id}
            className="animate-on-scroll"
            style={{
              display: 'flex', flexDirection: 'column', gap: 32,
              paddingTop: index > 0 ? 'clamp(60px, 8vw, 100px)' : 0,
              paddingBottom: 'clamp(60px, 8vw, 100px)',
              borderBottom: index < serviceDetails.length - 1 ? '1px solid rgba(134, 124, 74, 0.28)' : 'none',
            }}
          >

            {/* ── The Eye: copy left, photo right ── */}
            {service.id === 'the-eye' ? (
              <div style={twoColWrap}>
                <div style={copyCol}>
                  <div className="animate-slide-left">
                    <p style={eyebrowStyle}>{service.eyebrow}</p>
                    <div style={titleRowStyle}>
                      <h2 style={titleStyle}>{service.title}</h2>
                      <span style={priceStyle}>{service.price}</span>
                    </div>
                  </div>
                  <div className="animate-on-scroll stagger-1" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                    <p style={descStyle}>{service.description}</p>
                    <ul style={listStyle}>
                      {service.includes.map((item) => (
                        <li key={item} style={listItemStyle}>
                          <span style={listBulletStyle}>-</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a className="animate-scale-up stagger-2" href={service.href} target="_blank" rel="noopener" style={serviceCta}>
                      {service.cta}
                    </a>
                  </div>
                </div>
                <div className="animate-slide-right stagger-1" style={eyePhotoCol}>
                  <img
                    src="/images/services-theeyepage.webp"
                    alt="The Eye - Brand Audit"
                    style={eyePhotoStyle}
                  />
                </div>
              </div>

            ) : service.id === 'creative-os' ? (

              /* ── Creative OS: copy left, calendar right ── */
              <div style={twoColWrap}>
                <div style={copyCol}>
                  <div>
                    <p style={eyebrowStyle}>{service.eyebrow}</p>
                    <div style={titleRowStyle}>
                      <h2 style={titleStyle}>{service.title}</h2>
                      <span style={priceStyle}>{service.price}</span>
                    </div>
                  </div>
                  <p style={descStyle}>{service.description}</p>
                  <ul style={listStyle}>
                    {service.includes.map((item) => (
                      <li key={item} style={listItemStyle}>
                        <span style={listBulletStyle}>-</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={calendarCol}>
                  <iframe
                    src="https://api.satorifunnels.co/widget/booking/8JCcaXGqR5PhH529QSOL"
                    style={iframeStyle}
                    scrolling="no"
                    id="8JCcaXGqR5PhH529QSOL_1779867609631"
                  />
                </div>
              </div>

            ) : (

              /* ── The Look + World Built: standard layout ── */
              <>
                <div className="animate-slide-left">
                  <p style={eyebrowStyle}>{service.eyebrow}</p>
                  <div style={titleRowStyle}>
                    <h2 style={titleStyle}>{service.title}</h2>
                    <span style={priceStyle}>{service.price}</span>
                  </div>
                </div>

                <div className="animate-on-scroll stagger-1" style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 800 }}>
                  <p style={descStyle}>{service.description}</p>
                  <ul style={listStyle}>
                    {service.includes.map((item) => (
                      <li key={item} style={listItemStyle}>
                        <span style={listBulletStyle}>-</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {service.id === 'world-built' && (
                    <div className="animate-on-scroll stagger-2" style={{ marginTop: 8, paddingTop: 40, borderTop: '1px solid rgba(134, 124, 74, 0.28)', display: 'flex', flexDirection: 'column', gap: 32 }}>
                      <div>
                        <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 12, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--olive)', margin: '0 0 8px' }}>PHASE 01</p>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--burgundy)', margin: '0 0 12px' }}>Identity & Direction</h3>
                        <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.7, color: 'var(--near-black)', margin: 0 }}>Clarify who you are, what you actually want to build, how you want to be perceived, and what makes your work emotionally resonant.</p>
                      </div>
                      <div>
                        <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 12, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--olive)', margin: '0 0 8px' }}>PHASE 02</p>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--burgundy)', margin: '0 0 12px' }}>Worldbuilding</h3>
                        <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.7, color: 'var(--near-black)', margin: 0 }}>Build the visual identity, creative systems, platform ecosystem, launch assets, and content infrastructure needed to support the work long-term.</p>
                      </div>
                      <div>
                        <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 12, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--olive)', margin: '0 0 8px' }}>PHASE 03</p>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--burgundy)', margin: '0 0 12px' }}>Release & Experimentation</h3>
                        <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.7, color: 'var(--near-black)', margin: 0 }}>Launch into the real world, test what resonates, analyse feedback, refine what works, and evolve the system through experimentation rather than theory alone.</p>
                      </div>
                    </div>
                  )}

                  {service.cta && (
                    <a className="animate-scale-up stagger-2" href={service.href} style={serviceCta}>
                      {service.cta}
                    </a>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}