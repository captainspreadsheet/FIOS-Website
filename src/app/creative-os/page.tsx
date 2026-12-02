import { pageMetadata } from '@/lib/site-metadata';
import OfferContent from './OfferContent';
import styles from './page.module.css';

export const metadata = pageMetadata('/creative-os');

export default function CreativeOsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <header className={styles.intro}>
          <p className={styles.kicker}>1:1 AI STRATEGY &amp; IMPLEMENTATION</p>
          <h1>Creative OS</h1>
          <p className={styles.tagline}>Dream bigger. We&apos;ll figure out the how.</p>
          <p className={styles.sessionDetails}>£150 | 60 minutes</p>
        </header>

        <OfferContent>
          <div className={styles.description}>
            <p data-scroll-reveal="">Bring me an idea, a challenge or something you want to achieve but don&apos;t quite know how to execute.</p>
            <p data-scroll-reveal="">Creative OS is a personalised working session designed to bridge the gap between what you want to achieve and what you currently have the skills, tools or resources to do.</p>
            <p data-scroll-reveal="">We&apos;ll explore what&apos;s possible, identify where AI can genuinely add value and work through practical solutions together.</p>
            <p data-scroll-reveal="">Whether you&apos;re creating, building or scaling, you&apos;ll leave with a clear direction and a personalised written action plan.</p>
          </div>

          <div className={styles.details}>
            <section data-scroll-reveal="">
              <h2>What we can work on:</h2>
              <ul>
                <li>AI-powered creative production and content workflows</li>
                <li>Building websites, apps and digital products</li>
                <li>Developing new services and business offerings</li>
                <li>Custom AI tools, systems and automations</li>
                <li>Removing bottlenecks and improving existing workflows</li>
              </ul>
            </section>
            <section data-scroll-reveal="">
              <h2>What&apos;s included:</h2>
              <ul>
                <li>A 60-minute, personalised working session</li>
                <li>Practical strategy and hands-on guidance</li>
                <li>A written action plan delivered after the session</li>
                <li>Recommendations tailored to your goals, resources and skillset</li>
              </ul>
            </section>
          </div>

          <p className={styles.description} data-scroll-reveal="">From there, you can implement the plan yourself or work with me to bring it to life.</p>
        </OfferContent>

        <section className={styles.booking} aria-label="Creative OS booking">
          {/* Skip the provider's initial hide while leaving its iframe resizer active. */}
          <iframe
            src="https://api.satorifunnels.co/widget/booking/8JCcaXGqR5PhH529QSOL"
            id="8JCcaXGqR5PhH529QSOL_1779867609631"
            data-initial-iframe-hidden="true"
            title="Creative OS Strategy Session booking calendar"
            className={styles.calendar}
          />
        </section>
      </div>
    </div>
  );
}
