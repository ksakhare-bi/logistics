'use client';

import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [route, setRoute] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !route.trim()) {
      setError('Please enter your name, a valid work email, and your shipment details.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white p-7 text-center shadow-2xl sm:p-9">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2ECC87]/15 text-[#2ECC87]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-sans text-2xl font-bold text-[#012255]">Request Received</h3>
        <p className="mt-2 text-sm text-slate-600">
          Thank you, <span className="font-semibold text-[#012255]">{name}</span>. A Movexa trade
          lane specialist will respond to <span className="font-semibold">{email}</span> within 2
          business hours with freight options and Incoterm pricing.
        </p>
        <button
          type="button"
          onClick={() => {
            setName('');
            setEmail('');
            setRoute('');
            setSubmitted(false);
          }}
          className="mt-6 rounded-full bg-[#012255] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B45BF] cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      noValidate
    >
      <h3 className="font-sans text-2xl font-bold tracking-tight text-[#0B1426]">Contact us</h3>
      <p className="mt-1 text-xs text-slate-500">
        Request container quotes, customs audits, or contract lane rates.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="contact-name" className="sr-only">
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (e.g. Jane Cooper)"
            className="w-full rounded-xl border-2 border-[#7B61FF]/40 bg-white px-4 py-3 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:ring-4 focus:ring-[#7B61FF]/15"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="sr-only">
            Work Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Work Email"
            className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="sr-only">
            Shipment Route and Cargo Details
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={route}
            onChange={(e) => setRoute(e.target.value)}
            placeholder="Origin, destination, cargo type, weight / container size..."
            className="w-full resize-none rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0B1426] placeholder:text-slate-400 outline-none transition focus:border-[#7B61FF] focus:bg-white focus:ring-4 focus:ring-[#7B61FF]/15"
          />
        </div>

        {error && <p className="text-xs font-semibold text-red-600">{error}</p>}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF9500] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF9500]/25 transition hover:bg-[#e58600] cursor-pointer"
        >
          Send Message <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
