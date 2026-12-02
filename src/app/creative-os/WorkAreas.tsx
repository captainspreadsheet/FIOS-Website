'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './page.module.css';

export default function WorkAreas() {
  useScrollReveal();

  return (
    <section className={`${styles.workAreas} animate-on-scroll`}>
      <h2>What we can work on:</h2>
      <ul>
        <li>AI-powered creative production and content workflows</li>
        <li>Building websites, apps and digital products</li>
        <li>Developing new services and business offerings</li>
        <li>Custom AI tools, systems and automations</li>
        <li>Removing bottlenecks and improving existing workflows</li>
      </ul>
    </section>
  );
}
