import { useRef, useState, type FormEvent } from 'react';

export function useContactForm() {
  const [formState, setFormState] = useState<'idle' | 'success'>('idle');
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [shake, setShake] = useState(false);
  const [notice, setNotice] = useState('');
  const pending = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const data = new FormData(event.currentTarget);
    const newErrors: Record<string, boolean> = {};

    for (const field of ['firstName', 'lastName', 'email', 'message']) {
      if (!String(data.get(field) ?? '').trim()) newErrors[field] = true;
    }

    setErrors(newErrors);
    setNotice('');
    if (Object.keys(newErrors).length > 0) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }

    pending.current = true;
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: data.get('firstName'),
          lastName: data.get('lastName'),
          email: data.get('email'),
          inquiryType: data.getAll('inquiryType'),
          message: data.get('message'),
          formNote: data.get('formNote'),
        }),
      });

      if (response.ok) {
        setFormState('success');
      } else if (response.status === 429) {
        setNotice('Too many attempts. Please wait a minute and try again.');
      } else if (response.status === 400 || response.status === 413) {
        setNotice('Please check your name, email and message, then try again.');
      } else {
        setNotice('Your message could not be sent. Please try again.');
      }
    } catch {
      setNotice('Your message could not be sent. Please try again.');
    } finally {
      pending.current = false;
    }
  }

  return { formState, errors, shake, notice, handleSubmit };
}
