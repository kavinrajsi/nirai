'use client';

import { useState } from 'react';
import CtaButton from '@/components/CtaButton';
import styles from './contact.module.scss';

const INITIAL = { name: '', phone: '', email: '', message: '' };

export default function ContactForm() {
  const [fields, setFields] = useState(INITIAL);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  function handleChange(e) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong.');
        setStatus('error');
      } else {
        setStatus('success');
        setFields(INITIAL);
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.formSuccess}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="24" cy="24" r="23" stroke="#006F3B" strokeWidth="2"/>
          <path d="M14 24L21 31L34 17" stroke="#006F3B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <p className={styles.formSuccessTitle}>Thank you!</p>
        <p className={styles.formSuccessText}>
          We&apos;ve received your message and will get back to you shortly.
        </p>
        <button className={styles.formSuccessReset} onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formFields}>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          className={styles.formInput}
          value={fields.name}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          className={styles.formInput}
          value={fields.phone}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className={styles.formInput}
          value={fields.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Enter your message"
          className={styles.formTextarea}
          value={fields.message}
          onChange={handleChange}
        />
      </div>

      {errorMsg && <p className={styles.formError}>{errorMsg}</p>}

      <p className={styles.formDisclaimer}>
        By submitting this form, you agree to our{' '}
        <a href="/privacy">Privacy Policy</a> and{' '}
        <a href="/terms">Terms of Service</a>
      </p>

      <CtaButton>{status === 'loading' ? 'Sending…' : 'Submit'}</CtaButton>
    </form>
  );
}
