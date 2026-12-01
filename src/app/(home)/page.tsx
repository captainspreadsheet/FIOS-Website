'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import Hero from '@/sections/Hero';
import BrandStatement from '@/sections/BrandStatement';
import HomepageCards from '@/sections/HomepageCards';
import Archive from '@/sections/Archive';
import Contact from '@/sections/Contact';

export default function Home() {
  useScrollReveal(0.1);

  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>
      <Hero />
      <BrandStatement />
      <HomepageCards />
      <Archive limit={3} />
      <Contact />
    </div>
  );
}
