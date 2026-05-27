export default function CourseCTA() {
  return (
    <section id="course" className="w-full" style={{ backgroundColor: 'var(--burgundy)' }}>
      <div className="mx-auto flex flex-col items-center text-center" style={{ maxWidth: 1440, padding: 'clamp(80px, 10vw, 120px) 40px' }}>
        <p className="animate-on-scroll" style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--cream)', marginBottom: 16 }}>COMING SOON</p>
        <h2 className="animate-on-scroll stagger-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(36px, 5vw, 64px)', color: 'var(--cream)', lineHeight: 1.1, letterSpacing: '-0.5px', margin: 0, marginBottom: 24, maxWidth: 900 }}>Reconnect is coming.</h2>
        <p className="animate-on-scroll stagger-2" style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 'clamp(16px, 1.5vw, 18px)', color: 'var(--blush)', lineHeight: 1.6, margin: 0, marginBottom: 32, maxWidth: 700 }}>A reimagined Artist Way cohort. Twelve weeks of structured creative practice for people who have lost the thread. Join the waitlist.</p>
        <a href="/reconnect" className="animate-on-scroll stagger-3 inline-block transition-all duration-300 hover:scale-[1.02]" style={{ backgroundColor: 'var(--blush)', color: 'var(--burgundy)', borderRadius: 100, padding: '18px 56px', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 18, letterSpacing: '2px', textTransform: 'uppercase', textDecoration: 'none' }}>JOIN THE WAITLIST</a>
        <div className="marquee-container w-full overflow-hidden" style={{ backgroundColor: 'var(--dark-burgundy)', marginTop: 60, height: 48, borderRadius: 4 }}>
          <div className="marquee-track flex items-center whitespace-nowrap" style={{ width: 'max-content' }}>
            {[...Array(4)].map((_, i) => (
              <span key={i} style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 14, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--cream)', paddingRight: 40 }}>FIGURE IT OUT WITH FIA</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
