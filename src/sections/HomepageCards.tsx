import Image from 'next/image';

const buttonStyle: React.CSSProperties = {
  marginTop: 20,
  backgroundColor: 'var(--blush)',
  color: 'var(--burgundy)',
  borderRadius: 100,
  padding: '16px 40px',
  fontFamily: 'var(--font-body)',
  fontWeight: 500,
  fontSize: 16,
  letterSpacing: '2px',
  textTransform: 'uppercase',
  textDecoration: 'none',
  textAlign: 'center',
  display: 'inline-block',
};

const cards = [
  {
    image: '/images/service-eye.webp',
    heading: 'Clone Yourself',
    question: 'Want AI images that actually look like you?',
    button: 'Get the free guide',
    href: 'https://create.fiahoustonhamilton.com/clone-yourself',
  },
  {
    image: '/images/service-thelook.webp',
    heading: 'See Think Make',
    question: "Want to stop depending on other people's prompts?",
    button: 'Start the series',
    href: 'https://create.fiahoustonhamilton.com/see-think-make',
  },
  {
    image: '/images/service-1.webp',
    heading: 'Work with me',
    question: 'Want it built for you, or built with you?',
    button: 'Enquire',
    href: '/contact',
  },
];

export default function HomepageCards() {
  return (
    <section id="cards" style={{ backgroundColor: 'var(--cream)' }}>
      <div
        className="mx-auto"
        style={{
          maxWidth: 1440,
          padding: 'clamp(100px, 12vw, 160px) 40px clamp(60px, 8vw, 100px)',
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 24 }}>
          {cards.map((card, index) => (
            <article
              key={card.heading}
              className="flex flex-col items-center animate-scale-up pt-16 md:pt-0"
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div
                className="arch-card w-full flex flex-col items-center text-center"
                style={{
                  position: 'relative',
                  paddingTop: 80,
                  paddingLeft: 24,
                  paddingRight: 24,
                  paddingBottom: 32,
                }}
              >
                <Image
                  src={card.image}
                  alt=""
                  width={130}
                  height={130}
                  className="arch-image"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 10,
                    width: 130,
                    height: 130,
                    borderRadius: '50%',
                    border: '4px solid var(--cream)',
                    objectFit: 'cover',
                  }}
                />

                <h2
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 700,
                    fontSize: 14,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: 'var(--cream)',
                    margin: '20px 0 0',
                  }}
                >
                  {card.heading}
                </h2>

                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: 16,
                    color: 'var(--cream)',
                    lineHeight: 1.6,
                    margin: '12px 0 0',
                  }}
                >
                  {card.question}
                </p>
              </div>

              <a
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener' : undefined}
                className="transition-all duration-300 hover:scale-[1.02]"
                style={buttonStyle}
              >
                {card.button}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
