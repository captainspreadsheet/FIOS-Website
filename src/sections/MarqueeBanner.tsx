const marqueeText = 'CREATIVE DIRECTION · AI PRODUCTION · VISUAL IDENTITY · CONTENT SYSTEMS · BRAND STRATEGY · FIGURE IT OUT WITH FIA';

export default function MarqueeBanner() {
  return (
    <section
      className="marquee-container w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--burgundy)',
        padding: '16px 0',
        height: 56,
      }}
    >
      <div
        className="marquee-track flex items-center whitespace-nowrap"
        style={{ width: 'max-content' }}
      >
        {[...Array(6)].map((_, i) => (
          <span
            key={i}
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: 16,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--cream)',
              paddingRight: 40,
            }}
          >
            {marqueeText}
          </span>
        ))}
      </div>
    </section>
  );
}
