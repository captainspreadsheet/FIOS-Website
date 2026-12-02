'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './page.module.css';

export default function OfferContent({ children }: { children: ReactNode }) {
  const offerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = offerRef.current?.querySelectorAll('[data-scroll-reveal]');

    blocks?.forEach((block) => {
      if (block.getBoundingClientRect().top >= window.innerHeight) {
        block.classList.add('animate-on-scroll');
      }
    });
  }, []);

  useScrollReveal();

  return <div className={styles.offer} ref={offerRef}>{children}</div>;
}
