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
        className="mx-auto"
        style={{
          maxWidth: 1440,
          padding: 'clamp(80px, 10vw, 120px) 24px',
        }}
      >
        <h2
          className="animate-on-scroll"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            color: 'var(--burgundy)',
            lineHeight: 1.1,
            letterSpacing: '-0.5px',
            margin: 0,
            textAlign: 'center',
            width: '100%',
          }}
        >
          <span
            className="hidden lg:block"
            style={{
              fontSize: 'clamp(28px, 2.5vw, 36px)',
              whiteSpace: 'nowrap',
            }}
          >
            Think creatively with AI in a world trying to get AI to think for you.
          </span>

          <span
            className="lg:hidden"
            style={{ fontSize: 'clamp(16px, 5vw, 28px)' }}
          >
            <span style={{ display: 'block', whiteSpace: 'nowrap' }}>
              Think creatively with AI in a world
            </span>
            <span style={{ display: 'block', whiteSpace: 'nowrap' }}>
              trying to get AI to think for you.
            </span>
          </span>
        </h2>
      </div>
    </section>
  );
}
