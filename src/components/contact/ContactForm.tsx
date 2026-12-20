'use client';

import { useState, type FormEvent } from 'react';

const CONTACT_EMAIL = 'techvantage@techvantage.blog';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'ready'>('idle');
  const [errorText, setErrorText] = useState('');
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus('error');
      setErrorText('Please fill in your name, email, subject, and message before submitting.');
      return;
    }

    const mailSubject = encodeURIComponent(`[TechVantage Inquiry] ${subject.trim()}`);
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nReply-To: ${email.trim()}\n\n${message.trim()}`
    );

    setStatus('ready');
    setErrorText('');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="bg-neutral-50 dark:bg-neutral-900 p-8 md:p-12 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold">Send a Message</h2>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="text-xs font-semibold px-3 py-1.5 rounded-full border border-neutral-300 dark:border-neutral-700 hover:border-blue-600 hover:text-blue-600 transition-colors"
        >
          {copied ? 'Email Copied!' : 'Copy Email Address'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="text-sm font-bold ml-1 uppercase tracking-wider text-neutral-500">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-email" className="text-sm font-bold ml-1 uppercase tracking-wider text-neutral-500">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-subject" className="text-sm font-bold ml-1 uppercase tracking-wider text-neutral-500">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Article feedback, correction, or inquiry"
            className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-message" className="text-sm font-bold ml-1 uppercase tracking-wider text-neutral-500">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your question, tip, or feedback..."
            className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium h-40 resize-none"
          />
        </div>

        {status === 'error' && (
          <p className="text-sm font-medium text-red-600 dark:text-red-400" role="alert">
            {errorText}
          </p>
        )}

        {status === 'ready' && (
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-sm text-blue-900 dark:text-blue-200">
            Your email app has been opened with your message pre-filled. If it didn&apos;t open automatically, email us directly at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">
              {CONTACT_EMAIL}
            </a>
            .
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 active:scale-95"
        >
          Compose Inquiry Email
        </button>
      </form>
    </div>
  );
}
