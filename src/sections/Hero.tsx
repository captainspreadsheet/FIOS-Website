'use client'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

const sectionStyle = { height: '100vh', minHeight: 500 } as const
const gradientStyle = {
  background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 100%)',
} as const
const contentStyle = { padding: '0 40px 80px', maxWidth: 1440, margin: '0 auto' } as const
const desktopHeadingStyle = {
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 900,
  fontSize: 'clamp(64px, 7vw, 110px)',
  color: 'var(--white)',
  lineHeight: 1.0,
  letterSpacing: '-2px',
  textTransform: 'uppercase' as const,
  margin: 0,
  whiteSpace: 'nowrap' as const,
} as const
const mobileHeadingStyle = {
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 900,
  fontSize: 'clamp(32px, 10vw, 90px)',
  color: 'var(--white)',
  lineHeight: 1.0,
  letterSpacing: '-1px',
  textTransform: 'uppercase' as const,
  margin: 0,
} as const
const taglineStyle = {
  fontFamily: 'var(--font-display)',
  fontWeight: 400,
  fontStyle: 'italic' as const,
  fontSize: 'clamp(14px, 1.5vw, 18px)',
  color: 'var(--white)',
  lineHeight: 1.4,
  marginTop: 12,
  opacity: 0.85,
} as const

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.src = '/HeroVideo.mp4'
    video.load()
    video.play().catch(() => {})
  }, [])

  return (
    <section
      id="hero"
      className="relative w-full flex items-end overflow-hidden"
      style={sectionStyle}
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0">
          <Image
            src="/images/heroposter.jpg"
            alt="Fia Houston-Hamilton"
            fill
            className="object-cover"
            priority
          />
        </div>

        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/heroposter.jpg"
          preload="none"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0" style={gradientStyle} />
      </div>

      <div
        className="relative z-10 w-full flex flex-col items-start"
        style={contentStyle}
      >
        <h1 className="hero-name hidden md:block" style={desktopHeadingStyle}>
          FIA HOUSTON-HAMILTON
        </h1>

        <h1 className="hero-name md:hidden" style={mobileHeadingStyle}>
          FIA<br />HOUSTON-<br />HAMILTON
        </h1>

        <p className="hero-tagline" style={taglineStyle}>
          ordinary isn't in your vocabulary.
        </p>
      </div>
    </section>
  )
}