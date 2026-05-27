export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full flex items-end overflow-hidden"
      style={{ height: '100vh', minHeight: 500 }}
    >
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/HeroVideo.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%)',
          }}
        />
      </div>

      <div
        className="relative z-10 w-full flex flex-col items-start"
        style={{ padding: '0 40px 80px', maxWidth: 1440, margin: '0 auto' }}
      >
        {/* Desktop */}
        <h1
          className="hero-name hidden md:block"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(64px, 7vw, 110px)',
            color: 'var(--white)',
            lineHeight: 1.0,
            letterSpacing: '-2px',
            textTransform: 'uppercase',
            margin: 0,
            whiteSpace: 'nowrap',
          }}
        >
          FIA HOUSTON-HAMILTON
        </h1>

        {/* Mobile */}
        <h1
          className="hero-name md:hidden"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(32px, 10vw, 90px)',
            color: 'var(--white)',
            lineHeight: 1.0,
            letterSpacing: '-1px',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          FIA<br />HOUSTON-<br />HAMILTON
        </h1>

        <p
          className="hero-tagline"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontStyle: 'italic',
            fontSize: 'clamp(14px, 1.5vw, 18px)',
            color: 'var(--white)',
            lineHeight: 1.4,
            marginTop: 12,
            opacity: 0.85,
          }}
        >
          ordinary isn't in your vocabulary.
        </p>
      </div>
    </section>
  );
}