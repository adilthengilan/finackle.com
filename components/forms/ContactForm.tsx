'use client';

import { useEffect, useState } from 'react';
import type React from 'react';
import { submitContactEnquiry } from '@/lib/api/enquiry';
import { SITE_CONFIG } from '@/lib/config/site';

export function ContactForm() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formBusiness, setFormBusiness] = useState('E-commerce');
  const [formFocus, setFormFocus] = useState('Profitability');
  const [formHp, setFormHp] = useState('');
  const [formTs, setFormTs] = useState('');
  const [formStatus, setFormStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);

  useEffect(() => {
    setFormTs(Date.now().toString());
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setFormStatus({ type: 'err', text: 'Please enter your name.' });
      return;
    }
    if (!formEmail.trim() || !formEmail.includes('@') || !formEmail.includes('.')) {
      setFormStatus({ type: 'err', text: 'Please enter a valid work email address.' });
      return;
    }

    setFormSubmitting(true);
    setFormStatus(null);

    const result = await submitContactEnquiry({
      name: formName.trim(),
      email: formEmail.trim(),
      company: formBusiness,
      service: `Finance Health Review (${formFocus})`,
      message: `Business Type: ${formBusiness}. Clarity Focus: ${formFocus}.`,
      hp_field: formHp,
    });

    if (result.success) {
      setFormStatus({
        type: 'ok',
        text: result.message,
      });
      setFormName('');
      setFormEmail('');
    } else {
      setFormStatus({
        type: 'err',
        text: result.message,
      });
    }
    setFormSubmitting(false);
  };

  return (
    <form
      className="form"
      id="hc"
      onSubmit={handleContactSubmit}
      noValidate
      data-whatsapp={SITE_CONFIG.whatsappNumber}
    >
      <h3>Tell us a little about your business</h3>

      {formStatus && (
        <div className={`form-msg ${formStatus.type}`} id="formMsg" role="status">
          {formStatus.text}
        </div>
      )}

      <div className="two">
        <label className="fl" htmlFor="fn">
          Your name
          <input
            id="fn"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={120}
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            required
          />
        </label>
        <label className="fl" htmlFor="fe">
          Work email
          <input
            id="fe"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={160}
            placeholder="you@company.com"
            value={formEmail}
            onChange={(e) => setFormEmail(e.target.value)}
            required
          />
        </label>
      </div>

      <label className="fl" htmlFor="fb">
        What kind of business do you run?
        <select
          id="fb"
          name="business"
          value={formBusiness}
          onChange={(e) => setFormBusiness(e.target.value)}
        >
          <option value="E-commerce">E-commerce</option>
          <option value="F&B / restaurants">F&amp;B / restaurants</option>
          <option value="Trading & distribution">Trading &amp; distribution</option>
          <option value="Professional services">Professional services</option>
          <option value="Other">Other</option>
        </select>
      </label>

      <label className="fl" htmlFor="fx">
        What do you most want clarity on?
        <select
          id="fx"
          name="focus"
          value={formFocus}
          onChange={(e) => setFormFocus(e.target.value)}
        >
          <option value="Profitability">Profitability</option>
          <option value="Cash flow">Cash flow</option>
          <option value="VAT / Corporate Tax">VAT / Corporate Tax</option>
          <option value="Books that are behind">Books that are behind</option>
          <option value="Planning a big decision">Planning a big decision</option>
        </select>
      </label>

      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={formHp}
            onChange={(e) => setFormHp(e.target.value)}
          />
        </label>
      </div>
      <input type="hidden" name="ts" value={formTs} readOnly />

      <button type="submit" className="btn btn-mint" id="send" disabled={formSubmitting}>
        {formSubmitting ? 'Submitting...' : 'Request my Finance Health Review'}{' '}
        <svg width="18" height="18" aria-hidden="true">
          <use href="#arr" />
        </svg>
      </button>
      <p className="fine">
        We reply within one business day. No obligation. Not ready for a call?{' '}
        <a href="#quiz">Take the 2-minute Health Check</a>.
      </p>
    </form>
  );
}
