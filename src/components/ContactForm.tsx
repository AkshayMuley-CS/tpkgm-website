'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    // INSTRUCTIONS FOR EMAILJS:
    // 1. Sign up at https://www.emailjs.com/
    // 2. Add a new Email Service (e.g., Gmail) and get the Service ID
    // 3. Create an Email Template and get the Template ID
    // 4. Go to Account -> API Keys to get the Public Key
    // 5. Create a .env.local file in the root of your project
    // 6. Add these variables to your Vercel project environment variables:
    //    NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
    //    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
    //    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

    if (
  serviceId === 'YOUR_SERVICE_ID' ||
  templateId === 'YOUR_TEMPLATE_ID' ||
  publicKey === 'YOUR_PUBLIC_KEY'
) {
  setStatus('error');
  console.error('EmailJS environment variables not configured.');
  return;
}

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        e.currentTarget,
        publicKey
      );
      setStatus('success');
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3 className={styles.formTitle}>Send us a Message</h3>
      
      <div className={styles.formGroup}>
        <label htmlFor="user_name">Full Name</label>
        <input type="text" id="user_name" name="user_name" required placeholder="John Doe" />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="user_phone">Phone Number</label>
        <input type="tel" id="user_phone" name="user_phone" required placeholder="+91 XXXXX XXXXX" />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="user_email">Email Address</label>
        <input type="email" id="user_email" name="user_email" required placeholder="john@example.com" />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required placeholder="How can we help you?"></textarea>
      </div>

      <button 
        type="submit" 
        className={`btn-primary ${styles.submitBtn}`}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'success' && (
        <div className="text-success" style={{ marginTop: '1rem', fontWeight: 500 }}>
          Message sent successfully! We will get back to you soon.
        </div>
      )}
      
      {status === 'error' && (
        <div className="text-error" style={{ marginTop: '1rem', fontWeight: 500 }}>
          Failed to send message. Please ensure Admin has configured EmailJS keys or try contacting via WhatsApp.
        </div>
      )}
    </form>
  );
}
