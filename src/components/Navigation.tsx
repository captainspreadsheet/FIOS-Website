'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'SERVICES', href: '/services' },
  { label: 'SELECTED WORK', href: '/selectedwork' },
  { label: 'RESOURCES', href: '/resources' },
  { label: 'RECONNECT', href: '/reconnect' },
  { label: 'READ', href: '/read' },
  { label: 'CONTACT', href: '/contact' },
];

const darkPages = ['/', '/about', '/reconnect', '/blog'];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isDarkPage = darkPages.includes(pathname);
  const isTransparent = isDarkPage && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const sections = ['hero', 'brand', 'sounds', 'services', 'archive', 'contact'];
      const scrollY = window.scrollY + 80;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    if (isHome && href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const linkColor = isTransparent ? 'var(--blush)' : 'var(--burgundy)';
  const underlineColor = isTransparent ? 'var(--cream)' : 'var(--burgundy)';
  const hamburgerColor = isTransparent ? 'var(--cream)' : 'var(--burgundy)';

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[1000]"
        style={{
          backgroundColor: isTransparent ? 'transparent' : 'var(--cream)',
          borderBottom: isTransparent ? 'none' : '1px solid rgba(81, 28, 25, 0.08)',
          transition: 'background-color 0.3s ease, border-bottom 0.3s ease',
        }}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{ maxWidth: 1440, height: 64, padding: '0 40px' }}
        >
          <Link href="/" style={{ textDecoration: 'none' }}>
          <img 
  src={isTransparent ? '/logo-blush.svg' : '/logo.svg'} 
  alt="Fia Houston-Hamilton" 
  fetchPriority="high"
  width={40}
  height={40}
  style={{ height: 40 }} 
/>
          </Link>

          <div className="hidden md:flex items-center" style={{ gap: 32 }}>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="relative group"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  fontSize: 14,
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: linkColor,
                  textDecoration: 'none',
                  paddingBottom: 4,
                  transition: 'color 0.3s ease',
                }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 h-[1px] transition-all duration-300 ease-out"
                  style={{
                    backgroundColor: underlineColor,
                    width: isActive(link.href) ? '100%' : '0%',
                  }}
                />
                <span
                  className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300 ease-out"
                  style={{ backgroundColor: underlineColor }}
                />
              </Link>
            ))}
          </div>

          <button
            className="md:hidden flex flex-col justify-center items-center"
            style={{ width: 24, height: 24, gap: 6 }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block transition-all duration-300"
              style={{
                width: 24,
                height: 2,
                backgroundColor: hamburgerColor,
                transform: menuOpen ? 'rotate(45deg) translateY(4px)' : 'none',
              }}
            />
            <span
              className="block transition-all duration-300"
              style={{
                width: 24,
                height: 2,
                backgroundColor: hamburgerColor,
                transform: menuOpen ? 'rotate(-45deg) translateY(-4px)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      <div
        className="fixed inset-0 z-[999] flex flex-col items-center justify-center md:hidden transition-transform duration-300 ease-out"
        style={{
          backgroundColor: 'var(--cream)',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
        }}
      >
        <button
          className="absolute flex flex-col justify-center items-center"
          style={{ top: 20, right: 40, width: 24, height: 24, gap: 6 }}
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <span style={{ width: 24, height: 2, backgroundColor: 'var(--burgundy)', display: 'block', transform: 'rotate(45deg) translateY(4px)' }} />
          <span style={{ width: 24, height: 2, backgroundColor: 'var(--burgundy)', display: 'block', transform: 'rotate(-45deg) translateY(-4px)' }} />
        </button>

        <div className="flex flex-col items-center" style={{ gap: 24 }}>
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => handleLinkClick(link.href)}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 24,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--burgundy)',
                textDecoration: 'none',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}