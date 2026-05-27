'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import Hero from '@/sections/Hero';
import BrandStatement from '@/sections/BrandStatement';
import MarqueeBanner from '@/sections/MarqueeBanner';
import SoundLikeYou from '@/sections/SoundLikeYou';
import SignatureOffers from '@/sections/SignatureOffers';
import Archive from '@/sections/Archive';
import Contact from '@/sections/Contact';

export default function Home() {
  useScrollReveal(0.1);

  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>
      <Hero />
      <BrandStatement />
      <MarqueeBanner />
      <SoundLikeYou />
      <SignatureOffers />
      <Archive limit={3} />
      <Contact />
    </div>
  );
}