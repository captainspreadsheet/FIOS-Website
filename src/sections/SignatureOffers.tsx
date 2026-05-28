'use client';

const btnStyle: React.CSSProperties = {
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

const services = [
  {
    image: '/images/service-eye.webp',
    title: 'THE EYE',
    description: "One sharp outside perspective on what's working, what isn't, and what to do next.",
    price: 'Free',
    button: 'BOOK HERE',
    link: 'https://create.fiahoustonhamilton.com/the-eye-audit',
  },
  {
    image: '/images/service-thelook.webp',
    title: 'THE LOOK',
    description: 'Creative direction, brand worldbuilding, and launch systems for founders building distinctive brands.',
    price: 'Priced on request',
    button: 'Explore The Look',
    link: '/selectedwork',
  },
  {
    image: '/images/service-1.webp',
    title: 'Creative OS',
    description: 'Workflow diagnostics, creative systems, and custom AI infrastructure built around how you actually work.',
    price: 'Limited Availability',
    button: 'VIEW SERVICES',
    link: '/services',
  },
];

export default function SignatureOffers() {
  return (
    <section id="services" style={{ backgroundColor: 'var(--cream)' }}>
      <div
        className="mx-auto"
        style={{ maxWidth: 1440, padding: 'clamp(20px, 3vw, 40px) 40px clamp(60px, 8vw, 100px)' }}
      >
        <h2
          className="animate-on-scroll mb-10 md:mb-36"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(48px, 7vw, 80px)',
            color: 'var(--burgundy)',
            lineHeight: 1.0,
            letterSpacing: '-1px',
            marginTop: 0,
            marginLeft: 0,
            marginRight: 0,
          }}
        >
          Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 24 }}>
          {services.map((service, index) => (
            <div
              key={index}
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
                <img
                  src={service.image}
                  alt={service.title}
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
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 700,
                    fontSize: 14,
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: 'var(--cream)',
                    marginTop: 20,
                  }}
                >
                  {service.title}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: 16,
                    color: 'var(--cream)',
                    lineHeight: 1.6,
                    marginTop: 12,
                  }}
                >
                  {service.description}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 700,
                    fontSize: 16,
                    color: 'var(--khaki)',
                    marginTop: 16,
                  }}
                >
                  {service.price}
                </p>
              </div>

              <a
                href={service.link}
                target={service.link.startsWith('http') ? '_blank' : undefined}
                rel={service.link.startsWith('http') ? 'noopener' : undefined}
                className="transition-all duration-300 hover:scale-[1.02]"
                style={btnStyle}
              >
                {service.button}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}