'use client';

import { useEffect, useRef } from 'react';
import styles from './page.module.css';

export default function BookingCalendar() {
  const bookingRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const booking = bookingRef.current;
    if (!booking) return;

    const updateHeight = () => {
      booking.style.setProperty('--booking-height', `${booking.offsetHeight}px`);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(booking);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.booking} ref={bookingRef} aria-label="Creative OS booking">
      {/* Skip the provider's initial hide while leaving its iframe resizer active. */}
      <iframe
        src="https://api.satorifunnels.co/widget/booking/8JCcaXGqR5PhH529QSOL"
        id="8JCcaXGqR5PhH529QSOL_1779867609631"
        data-initial-iframe-hidden="true"
        title="Creative OS Strategy Session booking calendar"
        className={styles.calendar}
      />
    </section>
  );
}
