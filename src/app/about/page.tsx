'use client';

const pageStyle: React.CSSProperties = {
  background:
    'radial-gradient(circle at top right, rgba(134, 124, 74, 0.16) 0%, rgba(54, 31, 28, 0) 36%), var(--near-black)',
  minHeight: '100vh',
  padding: 'clamp(100px, 10vw, 140px) clamp(32px, 5vw, 80px) clamp(60px, 8vw, 80px)',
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

const headingStyle: React.CSSProperties = {
  fontFamily: 'var(--font-display)',
  fontWeight: 400,
  fontSize: 'clamp(48px, 6vw, 90px)',
  color: 'var(--cream)',
  lineHeight: 0.9,
  letterSpacing: '-2px',
  margin: 0,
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
  whiteSpace: 'nowrap',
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

function DiscoveryCallLink({ introduction = false }: { introduction?: boolean }) {
  return (
    <a
      href="https://api.satorifunnels.co/widget/booking/21R8kadGlSMjq822SjpN"
      target="_blank"
      rel="noopener"
      style={introduction ? { ...ctaStyle, marginTop: 0 } : ctaStyle}
      className={introduction ? undefined : 'motion-safe:animate-[heroFadeUpSmall_0.7s_ease-out_1.4s_both]'}
    >
      Book A Call
    </a>
  );
}

export default function AboutPage() {
  return (
    <div style={pageStyle}>
      <div
        className="grid gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-x-[clamp(40px,6vw,80px)]"
        style={{ maxWidth: 1440, margin: '0 auto', width: '100%' }}
      >
        <div>
          <p style={{ ...kickerStyle, animation: 'heroFadeIn 0.8s ease-out 0.1s both' }}>
            The person behind it
          </p>

          <div className="flex flex-wrap items-center gap-x-10 gap-y-6 motion-safe:animate-[heroFadeUp_1s_ease-out_0.3s_both]">
            <h1 style={headingStyle}>
              Hi,<br />I&apos;m Fia.
            </h1>
            <DiscoveryCallLink introduction />
          </div>
        </div>

        <div
          className="w-full self-center lg:col-start-2 lg:row-span-2 lg:row-start-1"
          style={{ animation: 'heroFadeIn 1s ease-out 0.5s both', maxWidth: 420 }}
        >
          <img src="/images/aboutme.webp" alt="Fia Houston-Hamilton" style={photoStyle} />
        </div>

        <div>
          <p style={{ ...paraStyle, animation: 'heroFadeUpSmall 0.7s ease-out 0.6s both' }}>
            I trained in performing arts. Dance and theatre. The kind of training where you&apos;re in a studio at 8am and you don&apos;t question it because this is what you signed up for.
          </p>

          <p style={{ ...paraStyle, animation: 'heroFadeUpSmall 0.7s ease-out 0.8s both' }}>
            I soon realised my talents did not lie in dancing (unless we&apos;re in a salsa club in Miami...) so I swiftly turned my attention to singing and subsequently acting. When the theatre industry closed down during the pandemic, I had to pivot hard. Commercials, TV, Video Games. Self-tapes at midnight, auditions over zoom where you&apos;ve got thirty seconds to prove you can do the thing. One day I cloned myself for an audition, not a requirement but I thought it&apos;d get me the job. It did. From there I explored advanced filming techniques and eventually stumbled into AI.
          </p>

          <p style={{ ...paraStyle, animation: 'heroFadeUpSmall 0.7s ease-out 1s both' }}>
            June 2024, I quit my job to go full-time in acting. I&apos;d been booking work consistently for 15 years and I thought the momentum would carry. Naturally, nothing happened. Auditions dried up for the first time in my career. &quot;It&apos;s quiet right now&quot; became the refrain. If you&apos;ve been in any creative industry, you know that line.
          </p>

          <p style={{ ...paraStyle, animation: 'heroFadeUpSmall 0.7s ease-out 1.2s both' }}>
            Whilst all this was happening, I was building an AI twin. Giving it my face, my expressions, my likeness. It worked. Too well. I started to realise the power of what AI could do and the dangers of outsourcing your thinking.
          </p>

          <p style={{ ...paraStyle, animation: 'heroFadeUpSmall 0.7s ease-out 1.4s both' }}>
            I&apos;m not anti-AI. I use it every day. But I use it the way a director uses a camera: to execute a vision that&apos;s mine. The moment you hand over the vision, you become replaceable. In a world where anyone can generate competent work instantly, your ability to think outside of the box is most valuable. Most people create within their skillset, I like to dream big and figure out how to bring it to life.
          </p>

          <p style={{ ...paraStyle, animation: 'heroFadeUpSmall 0.7s ease-out 1.6s both' }}>
            Despite building in the shadows, I&apos;ve been invited on trips with brands like Adobe, spoken at events worldwide and discovered the importance of embodying your talents. I&apos;ve built tools I use in my own work because I needed them and it turns out other people do too. I&apos;m based in Cornwall with my partner and a gorgeous golden retriever called Marley, working with people globally whilst spending my free time at the beach.
          </p>

          <p style={{ ...paraStyle, animation: 'heroFadeUpSmall 0.7s ease-out 1.8s both' }}>
            Figure It Out With Fia is built on one belief: everyone should learn to figure it out for themselves. Not because I won&apos;t help. I will. But because the goal is for you to not need me. Or anyone.
          </p>

          <p style={{ ...paraStyle, margin: 0, animation: 'heroFadeIn 0.7s ease-out 2s both' }}>
            I&apos;d rather teach you to think than give you a prompt. If that sounds like how you want to work, we should talk.
          </p>

          <DiscoveryCallLink />
        </div>
      </div>
    </div>
  );
}
