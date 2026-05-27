export default function BrandStatement() {
  return (
    <section
      id="brand"
      style={{
        backgroundColor: 'var(--cream)',
        borderTop: '1px solid var(--burgundy)',
        borderBottom: '1px solid var(--burgundy)',
      }}
    >
      <div
        className="mx-auto flex flex-col lg:flex-row"
        style={{
          maxWidth: 1440,
          padding: 'clamp(80px, 10vw, 120px) 24px',
          gap: 32,
        }}
      >
        <div className="lg:w-1/2 animate-slide-left">
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(36px, 4vw, 52px)',
              color: 'var(--burgundy)',
              lineHeight: 1.1,
              letterSpacing: '-0.5px',
              margin: 0,
            }}
          >
            You know you're capable of more.
          </h2>
        </div>

        <div className="lg:w-1/2 flex items-center animate-slide-right stagger-5">
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 'clamp(16px, 1.5vw, 18px)',
              color: 'var(--near-black)',
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            I work in the space between creativity, expression and advancing technology. Helping you rediscover who you are, learn to articulate it, and produce work that reflects what you're actually worth.{' '}
            <strong style={{ fontWeight: 700 }}>See. Think. Make.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}