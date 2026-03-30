import { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';
import { useCmsSite } from '../context/useCmsSite';
import { createLeadSubmission } from '../lib/supabaseCms';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER = { fontFamily: "'Inter', sans-serif" };

const INITIAL_FIELDS = {
  name: '',
  email: '',
  company: '',
  website: '',
  service: '',
  budget: '',
  timeline: '',
  honey: '',
};

function FloatField({ label, type = 'text', value, onChange, error, delay = 0, inView }) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{ position: 'relative', marginBottom: '40px', width: '100%' }}
    >
      <label
        style={{
          ...INTER,
          position: 'absolute',
          top: floated ? '-10px' : '20px',
          fontSize: floated ? '10px' : '14px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: error ? '#ff1744' : (floated ? '#00E676' : '#888888'),
          transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: 'none',
        }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          ...INTER,
          display: 'block',
          width: '100%',
          marginTop: '20px',
          padding: '16px 0',
          border: 'none',
          borderBottom: `1px solid ${error ? '#ff1744' : (focused ? '#00E676' : 'rgba(255,255,255,0.1)')}`,
          outline: 'none',
          background: 'transparent',
          fontSize: '18px',
          color: '#f8f8f8',
          transition: 'border-color 0.3s ease',
          boxShadow: focused ? '0 10px 20px -10px rgba(0,230,118,0.1)' : 'none',
        }}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ ...INTER, fontSize: '9px', letterSpacing: '0.1em', color: '#ff1744', marginTop: '8px', textTransform: 'uppercase' }}
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}

function LeadSelect({ label, value, onChange, error, options, placeholder = 'Select one', delay = 0, inView }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  /* close on outside click */
  useEffect(() => {
    const handler = (e) => { if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const accentColor = '#00E676';
  const hasValue = Boolean(value);

  const handleSelect = (option) => {
    /* LeadSelect receives a synthetic-event-like handler (setField returns e => …) */
    onChange({ target: { value: option } });
    setOpen(false);
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{ marginBottom: '40px', width: '100%', position: 'relative' }}
    >
      {/* label */}
      <label
        style={{
          ...INTER,
          display: 'block',
          fontSize: '10px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: error ? '#ff1744' : (open ? accentColor : '#888888'),
          marginBottom: '14px',
          transition: 'color 0.3s ease',
        }}
      >
        {label}
      </label>

      {/* trigger button */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        style={{
          ...INTER,
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 0 16px 0',
          border: 'none',
          borderBottom: `1px solid ${error ? '#ff1744' : (open ? accentColor : 'rgba(255,255,255,0.1)')}`,
          outline: 'none',
          background: 'transparent',
          color: hasValue ? '#f8f8f8' : '#888888',
          fontSize: '18px',
          cursor: 'pointer',
          textAlign: 'left',
          transition: 'border-color 0.3s ease, color 0.3s ease',
          boxShadow: open ? '0 10px 20px -10px rgba(0,230,118,0.1)' : 'none',
        }}
      >
        <span>{hasValue ? value : placeholder}</span>
        <span style={{ fontSize: '12px', color: open ? accentColor : '#888888', transition: 'transform 0.3s ease, color 0.3s ease', display: 'inline-block', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
      </button>

      {/* dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scaleY: 0.9 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.9 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              left: 0,
              right: 0,
              zIndex: 100,
              background: 'rgba(15,15,15,0.96)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              backdropFilter: 'blur(20px)',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
              transformOrigin: 'top center',
            }}
          >
            {options.map((option, i) => {
              const selected = option === value;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(option)}
                  style={{
                    ...INTER,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '14px 20px',
                    background: selected ? 'rgba(0,230,118,0.08)' : 'transparent',
                    border: 'none',
                    borderBottom: i < options.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    color: selected ? accentColor : '#d0d0d0',
                    fontSize: '15px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'background 0.15s ease, color 0.15s ease',
                  }}
                  onMouseEnter={(e) => { if (!selected) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = '#f8f8f8'; } }}
                  onMouseLeave={(e) => { if (!selected) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#d0d0d0'; } }}
                >
                  <span>{option}</span>
                  {selected && <span style={{ fontSize: '13px', color: accentColor }}>✓</span>}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ ...INTER, fontSize: '9px', letterSpacing: '0.1em', color: '#ff1744', marginTop: '8px', textTransform: 'uppercase' }}
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const isMobile = useWindowWidth() < 768;
  const { content, configured } = useCmsSite();
  const leadForm = content.leadForm;
  const serviceOptions = content.services.items.map((service) => service.name);

  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [message, setMessage] = useState('');
  const [msgFocused, setMsgFocused] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitMode, setSubmitMode] = useState('cms');

  const MAX = 700;

  const setField = (key) => (event) => {
    setFields((current) => ({ ...current, [key]: event.target.value }));
    if (submitError) {
      setSubmitError('');
    }
    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: null }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!fields.name.trim()) nextErrors.name = 'Name is required';
    if (!fields.email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      nextErrors.email = 'Enter a valid email';
    }
    if (!fields.company.trim()) nextErrors.company = 'Company is required';
    if (!fields.service) nextErrors.service = 'Choose a service';
    if (!fields.budget) nextErrors.budget = 'Choose a budget range';
    if (!message.trim()) nextErrors.message = 'Brief is required';

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (fields.honey.trim()) {
      return;
    }

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      if (configured) {
        await createLeadSubmission({
          name: fields.name.trim(),
          email: fields.email.trim(),
          company: fields.company.trim(),
          website: fields.website.trim(),
          service: fields.service,
          budget: fields.budget,
          timeline: fields.timeline || 'Not provided',
          brief: message.trim(),
        });
        setSubmitMode('cms');
      } else {
        const subject = encodeURIComponent(
          `Lead intake: ${fields.service}${fields.company.trim() ? ` / ${fields.company.trim()}` : ''}`
        );
        const body = encodeURIComponent(
          [
            'New lead intake',
            '',
            `Name: ${fields.name.trim()}`,
            `Work email: ${fields.email.trim()}`,
            `Company: ${fields.company.trim()}`,
            `Website / funnel: ${fields.website.trim() || 'Not provided'}`,
            `Primary need: ${fields.service}`,
            `Budget range: ${fields.budget}`,
            `Timeline: ${fields.timeline || 'Not provided'}`,
            '',
            'Lead brief:',
            message.trim(),
          ].join('\n')
        );

        await new Promise((resolve) => setTimeout(resolve, 400));
        /* Validate CMS-supplied email before injecting into mailto: URI to
           prevent header injection if the CMS value is ever compromised. */
        const safeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadForm.contactEmail ?? '')
          ? leadForm.contactEmail
          : '';
        if (safeEmail) {
          window.location.href = `mailto:${safeEmail}?subject=${subject}&body=${body}`;
          setSubmitMode('mailto');
        } else {
          console.warn('[Contact] contactEmail from CMS failed validation; mailto skipped.');
        }
      }

      setSubmitted(true);
      setFields(INITIAL_FIELDS);
      setMessage('');
      setErrors({});
      setTimeout(() => {
        setSubmitted(false);
      }, 4000);
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong while submitting your lead.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: isMobile ? '80px 24px' : '160px 48px',
        backgroundColor: '#050505',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-10%',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(circle, rgba(0, 230, 118, 0.15) 0%, rgba(5,5,5,0) 60%)',
          filter: 'blur(80px)',
          zIndex: 0,
        }}
      />

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(5, 5, 5,0.95)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 50,
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, type: 'spring', bounce: 0.5 }}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                border: '2px solid #00E676',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '32px',
                color: '#00E676',
                fontSize: '40px',
                boxShadow: '0 0 40px rgba(0,230,118,0.4)',
              }}
            >
              ✓
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              style={{ ...SYNE, fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 400, color: '#f8f8f8', marginBottom: '16px' }}
            >
              {submitMode === 'cms' ? leadForm.successTitle : leadForm.mailFallbackTitle}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              style={{ ...INTER, fontSize: '15px', color: '#888888', letterSpacing: '0.1em', textAlign: 'center', maxWidth: '34rem' }}
            >
              {submitMode === 'cms' ? leadForm.successMessage : leadForm.mailFallbackMessage}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: '1200px', width: '100%', zIndex: 1, display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '80px' }}>
        <div style={{ flex: 1 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)', marginBottom: '40px' }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
            <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
              {leadForm.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ ...SYNE, fontSize: 'clamp(64px, 8vw, 120px)', fontWeight: 400, color: '#f8f8f8', letterSpacing: '-0.04em', lineHeight: 0.9, marginBottom: '32px' }}
          >
            {leadForm.titlePrefix} <br /><span style={{ color: 'transparent', WebkitTextStroke: '1px #f8f8f8', fontStyle: 'italic' }}>{leadForm.titleAccent}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ ...INTER, fontSize: '18px', color: '#888888', lineHeight: 1.8, maxWidth: '420px', marginBottom: '32px' }}
          >
            {leadForm.description}
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ listStyle: 'none', padding: 0, margin: '0 0 40px 0', display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '420px' }}
          >
            {leadForm.benefits.map((benefit) => (
              <li key={benefit} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#00E676', flexShrink: 0, marginTop: '10px' }} />
                <span style={{ ...INTER, fontSize: '15px', color: '#b4b4b4', lineHeight: 1.8 }}>{benefit}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <a href={`mailto:${leadForm.contactEmail}`} style={{ ...INTER, fontSize: '14px', color: '#00E676', textDecoration: 'none', letterSpacing: '0.1em' }}>{leadForm.contactEmail.toUpperCase()}</a>
            <span style={{ ...INTER, fontSize: '14px', color: '#888888', letterSpacing: '0.1em' }}>{leadForm.helperText}</span>
          </motion.div>
        </div>

        <div style={{ flex: 1 }}>
          <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.02)', padding: isMobile ? '32px 24px' : '56px', borderRadius: '32px', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)' }}>
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={fields.honey}
              onChange={setField('honey')}
              aria-hidden="true"
              style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', height: 0, width: 0 }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '0' : '24px' }}>
              <FloatField label="Full Name" value={fields.name} onChange={setField('name')} error={errors.name} delay={0.2} inView={inView} />
              <FloatField label="Work Email" type="email" value={fields.email} onChange={setField('email')} error={errors.email} delay={0.25} inView={inView} />
              <FloatField label="Company" value={fields.company} onChange={setField('company')} error={errors.company} delay={0.3} inView={inView} />
              <FloatField label="Website / Funnel" value={fields.website} onChange={setField('website')} delay={0.35} inView={inView} />
              <LeadSelect label="Primary Need" value={fields.service} onChange={setField('service')} error={errors.service} options={serviceOptions} placeholder={leadForm.servicePlaceholder} delay={0.4} inView={inView} />
              <LeadSelect label="Budget Range" value={fields.budget} onChange={setField('budget')} error={errors.budget} options={leadForm.budgetOptions} placeholder={leadForm.servicePlaceholder} delay={0.45} inView={inView} />
            </div>

            <LeadSelect label="Timeline" value={fields.timeline} onChange={setField('timeline')} options={leadForm.timelineOptions} placeholder={leadForm.servicePlaceholder} delay={0.5} inView={inView} />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.55 }}
              style={{ position: 'relative', marginBottom: '40px' }}
            >
              <label style={{ ...INTER, position: 'absolute', top: message.length > 0 || msgFocused ? '-10px' : '20px', fontSize: message.length > 0 || msgFocused ? '10px' : '14px', letterSpacing: '0.18em', textTransform: 'uppercase', color: errors.message ? '#ff1744' : (message.length > 0 || msgFocused ? '#00E676' : '#888888'), transition: 'all 0.3s ease', pointerEvents: 'none' }}>
                Lead Brief
              </label>
              <textarea
                rows={5}
                maxLength={MAX}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (submitError) {
                    setSubmitError('');
                  }
                  if (errors.message) {
                    setErrors((current) => ({ ...current, message: null }));
                  }
                }}
                onFocus={() => setMsgFocused(true)}
                onBlur={() => setMsgFocused(false)}
                style={{ ...INTER, display: 'block', width: '100%', marginTop: '20px', padding: '16px 0', border: 'none', borderBottom: `1px solid ${errors.message ? '#ff1744' : (msgFocused ? '#00E676' : 'rgba(255,255,255,0.1)')}`, outline: 'none', background: 'transparent', fontSize: '18px', color: '#f8f8f8', resize: 'none', lineHeight: 1.8, transition: 'border-color 0.3s ease', boxShadow: msgFocused ? '0 10px 20px -10px rgba(0,230,118,0.1)' : 'none' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', gap: '16px' }}>
                {errors.message && (<span style={{ ...INTER, fontSize: '9px', letterSpacing: '0.1em', color: '#ff1744', textTransform: 'uppercase' }}>{errors.message}</span>)}
                <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.1em', color: '#888888', marginLeft: 'auto' }}>{message.length}/{MAX}</span>
              </div>
            </motion.div>

            {submitError && (
              <p style={{ ...INTER, fontSize: '12px', lineHeight: 1.6, color: '#ff8a80', margin: '0 0 20px 0' }}>
                {submitError}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={isSubmitting}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: isSubmitting ? 1 : 1.05, boxShadow: isSubmitting ? 'none' : '0 0 20px rgba(0, 230, 118, 0.4)' }}
              whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
              style={{ ...INTER, fontSize: '13px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#050505', backgroundColor: '#00E676', border: 'none', padding: '18px 40px', borderRadius: '100px', cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: isSubmitting ? 0.7 : 1, transition: 'all 0.3s ease', width: '100%', display: 'flex', justifyContent: 'center' }}
            >
              {isSubmitting ? leadForm.submittingLabel : leadForm.submitLabel}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}
