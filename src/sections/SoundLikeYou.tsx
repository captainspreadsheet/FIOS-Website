const cards = [
  {
    title: "THE PEOPLE WHO'VE WORKED WITH YOU KNOW WHAT YOU'RE WORTH. THE ONES WHO HAVEN'T, DON'T.",
    body: "That's the whole problem. Your reputation lives in rooms nobody can see. What's visible - the content, the visuals - isn't articulating what you need it to.",
  },
  {
    title: "A FOLDER FULL OF REFERENCES AND NOTHING TO SHOW FOR IT",
    body: "The saved posts. The Pinterest board. You know exactly what you want it to look like. What you don't have is the time or the person to make it real. Meanwhile someone with two years less experience just celebrated another successful launch.",
  },
  {
    title: "THE TOOLS ARE WORKING BUT ARE YOU WORKING ON THE RIGHT THINGS?",
    body: "Six months in and you've got more browser tabs about AI than you have actual output from it. The tutorials made sense. The results are average. Nobody told you that learning everything isn't the same as knowing what to focus on.",
  },
];

export default function SoundLikeYou() {
  return (
    <section id="sounds" style={{ backgroundColor: 'var(--cream)' }}>
      <div
        className="mx-auto"
        style={{
          maxWidth: 1440,
          padding: 'clamp(80px, 10vw, 120px) 40px clamp(20px, 3vw, 40px)',
        }}
      >
        <p
          className="animate-on-scroll"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'var(--burgundy)',
            marginBottom: 16,
          }}
        >
          YOU'RE READY FOR SOMETHING DIFFERENT.
        </p>

        <h2
          className="animate-on-scroll stagger-1"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(48px, 7vw, 80px)',
            color: 'var(--burgundy)',
            lineHeight: 1.0,
            letterSpacing: '-1px',
            margin: 0,
            marginBottom: 40,
          }}
        >
          Does This Sound Like You?
        </h2>

        <div
          className="animate-on-scroll stagger-2"
          style={{
            border: '1px solid var(--burgundy)',
            borderRadius: 'clamp(12px, 2vw, 24px)',
            backgroundColor: 'var(--cream)',
            overflow: 'hidden',
          }}
        >
          <div className="flex flex-col lg:flex-row">
            {cards.map((card, index) => (
              <div
                key={index}
                className={`animate-on-scroll flex-1 ${
                  index < cards.length - 1
                    ? 'border-b lg:border-b-0 lg:border-r'
                    : ''
                }`}
                style={{
                  padding: 'clamp(24px, 3vw, 40px)',
                  borderColor: 'var(--burgundy)',
                  transitionDelay: `${0.3 + index * 0.2}s`,
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: 'clamp(18px, 2vw, 24px)',
                    color: 'var(--burgundy)',
                    lineHeight: 1.2,
                    textTransform: 'uppercase',
                    margin: 0,
                    marginBottom: 16,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: 16,
                    color: 'var(--near-black)',
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}