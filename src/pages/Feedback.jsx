import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { submitClientFeedback } from '../lib/supabaseCms';

const SYNE  = { fontFamily: "'Syne', sans-serif" };
const INTER = { fontFamily: "'Inter', sans-serif" };

const ACCENT = '#00E676';

/* ─── Star Rating ─────────────────────────────────────────────── */
function StarRating({ value, onChange, readonly = false }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= (hovered || value);
        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => !readonly && onChange(star)}
            onMouseEnter={() => !readonly && setHovered(star)}
            onMouseLeave={() => !readonly && setHovered(0)}
            style={{
              background: 'none',
              border: 'none',
              cursor: readonly ? 'default' : 'pointer',
              padding: '2px',
              fontSize: '32px',
              lineHeight: 1,
              color: filled ? '#FFD700' : 'rgba(255,255,255,0.15)',
              transition: 'color 0.15s, transform 0.1s',
              transform: filled && !readonly ? 'scale(1.15)' : 'scale(1)',
            }}
            aria-label={`${star} star${star !== 1 ? 's' : ''}`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}

/* ─── FloatField ──────────────────────────────────────────────── */
function FloatField({ label, type = 'text', value, onChange, error, multiline = false }) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div style={{ position: 'relative', marginBottom: '36px', width: '100%' }}>
      <label
        style={{
          ...INTER,
          position: 'absolute',
          top: floated ? '-10px' : (multiline ? '14px' : '20px'),
          fontSize: floated ? '10px' : '14px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: error ? '#ff1744' : (floated ? ACCENT : '#888888'),
          transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={4}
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
            borderBottom: `1px solid ${error ? '#ff1744' : (focused ? ACCENT : 'rgba(255,255,255,0.1)')}`,
            outline: 'none',
            background: 'transparent',
            fontSize: '16px',
            color: '#f8f8f8',
            resize: 'none',
            transition: 'border-color 0.3s ease',
            boxSizing: 'border-box',
          }}
        />
      ) : (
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
            borderBottom: `1px solid ${error ? '#ff1744' : (focused ? ACCENT : 'rgba(255,255,255,0.1)')}`,
            outline: 'none',
            background: 'transparent',
            fontSize: '16px',
            color: '#f8f8f8',
            transition: 'border-color 0.3s ease',
          }}
        />
      )}
      {error && (
        <p style={{ ...INTER, fontSize: '9px', letterSpacing: '0.1em', color: '#ff1744', marginTop: '6px', textTransform: 'uppercase' }}>
          {error}
        </p>
      )}
    </div>
  );
}

/* ─── Main Feedback Page ──────────────────────────────────────── */
export default function Feedback() {
  const [searchParams] = useSearchParams();
  const prefillProject = (searchParams.get('project') ?? '').slice(0, 120);
  const prefillClient  = (searchParams.get('client')  ?? '').slice(0, 120);

  const [fields, setFields] = useState({
    client_name: prefillClient,
    client_role: '',
    company: '',
    project: prefillProject,
    rating: 0,
    quote: '',
  });
  const [errors, setErrors]   = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);
  const [submitError, setSubmitError] = useState('');

  const set = (key) => (e) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!fields.client_name.trim()) e.client_name = 'Name is required';
    if (!fields.quote.trim())       e.quote = 'Please share your experience';
    if (fields.rating === 0)        e.rating = 'Please select a rating';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setSubmitting(true);
    setSubmitError('');
    try {
      await submitClientFeedback({
        client_name: fields.client_name.trim(),
        client_role: fields.client_role.trim() || null,
        company:     fields.company.trim() || null,
        project:     fields.project.trim() || null,
        rating:      fields.rating,
        quote:       fields.quote.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: `radial-gradient(ellipse at top left, rgba(0,230,118,0.07) 0%, transparent 50%), #050505`,
        color: '#f0f0f0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 24px',
      }}
    >
      {/* Back link */}
      <div style={{ width: '100%', maxWidth: '560px', marginBottom: '32px' }}>
        <Link
          to="/"
          style={{ ...INTER, fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#666', textDecoration: 'none' }}
        >
          ← Back to site
        </Link>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          /* ── Success state ── */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              width: '100%',
              maxWidth: '560px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(0,230,118,0.2)',
              borderRadius: '24px',
              padding: '56px 48px',
              textAlign: 'center',
              display: 'grid',
              gap: '20px',
            }}
          >
            <span style={{ fontSize: '56px' }}>🙏</span>
            <h1 style={{ ...SYNE, margin: 0, fontSize: 'clamp(28px, 5vw, 40px)', lineHeight: 1.1 }}>
              Thank you for your feedback
            </h1>
            <p style={{ ...INTER, margin: 0, fontSize: '16px', lineHeight: 1.8, color: '#9a9a9a' }}>
              Your testimonial has been received. Once reviewed by our team it may appear on the site.
            </p>
            <StarRating value={fields.rating} readonly />
            <blockquote style={{ ...INTER, margin: '8px 0 0', fontSize: '15px', lineHeight: 1.8, color: '#d0d0d0', fontStyle: 'italic', borderLeft: `3px solid ${ACCENT}`, paddingLeft: '16px', textAlign: 'left' }}>
              "{fields.quote}"
            </blockquote>
            <Link
              to="/"
              style={{ ...INTER, marginTop: '8px', display: 'inline-block', padding: '12px 28px', borderRadius: '999px', border: `1px solid ${ACCENT}`, background: 'rgba(0,230,118,0.1)', color: ACCENT, textDecoration: 'none', fontSize: '13px', letterSpacing: '0.1em', textTransform: 'uppercase' }}
            >
              Return to site →
            </Link>
          </motion.div>
        ) : (
          /* ── Form ── */
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ width: '100%', maxWidth: '560px' }}
          >
            {/* Header */}
            <div style={{ marginBottom: '48px' }}>
              <p style={{ ...INTER, margin: '0 0 16px', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: ACCENT }}>
                Client Feedback
              </p>
              <h1 style={{ ...SYNE, margin: '0 0 16px', fontSize: 'clamp(32px, 6vw, 52px)', lineHeight: 1.05 }}>
                Share your experience
              </h1>
              <p style={{ ...INTER, margin: 0, fontSize: '15px', lineHeight: 1.8, color: '#9a9a9a' }}>
                Your honest feedback helps us improve and lets future clients understand what working with us is like.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Rating */}
              <div style={{ marginBottom: '40px' }}>
                <p style={{ ...INTER, margin: '0 0 14px', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: errors.rating ? '#ff1744' : '#888' }}>
                  Overall Rating
                </p>
                <StarRating value={fields.rating} onChange={(v) => setFields((f) => ({ ...f, rating: v }))} />
                {errors.rating && (
                  <p style={{ ...INTER, fontSize: '9px', letterSpacing: '0.1em', color: '#ff1744', marginTop: '8px', textTransform: 'uppercase' }}>
                    {errors.rating}
                  </p>
                )}
              </div>

              <FloatField label="Your Name *" value={fields.client_name} onChange={set('client_name')} error={errors.client_name} />
              <FloatField label="Role / Title" value={fields.client_role} onChange={set('client_role')} />
              <FloatField label="Company" value={fields.company} onChange={set('company')} />
              <FloatField label="Project / Campaign" value={fields.project} onChange={set('project')} />
              <FloatField label="Your Testimonial *" value={fields.quote} onChange={set('quote')} error={errors.quote} multiline />

              {submitError && (
                <p style={{ ...INTER, fontSize: '13px', color: '#ff8a80', marginBottom: '20px' }}>{submitError}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                style={{
                  ...INTER,
                  width: '100%',
                  padding: '18px',
                  borderRadius: '999px',
                  border: `1px solid ${ACCENT}`,
                  background: 'rgba(0,230,118,0.1)',
                  color: ACCENT,
                  fontSize: '13px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  cursor: submitting ? 'wait' : 'pointer',
                  opacity: submitting ? 0.7 : 1,
                  transition: 'opacity 0.2s',
                }}
              >
                {submitting ? 'Submitting…' : 'Submit Feedback →'}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
