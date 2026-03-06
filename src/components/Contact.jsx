import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SERIF = { fontFamily: "'Playfair Display', serif" };
const MONO  = { fontFamily: "'DM Mono', monospace" };

function FloatField({ label, type = 'text', value, onChange, error }) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div style={{ position: 'relative', marginBottom: '40px' }}>
      <label
        style={{
          ...MONO,
          position: 'absolute',
          top: floated ? '0' : '20px',
          fontSize: floated ? '10px' : '14px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: error ? '#C85050' : (floated ? '#1A1A1A' : '#C8C4B8'),
          transition: 'all 0.2s ease',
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
          ...MONO,
          display: 'block',
          width: '100%',
          marginTop: '20px',
          paddingBottom: '10px',
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
          borderBottom: `1px solid ${error ? '#C85050' : (focused ? '#1A1A1A' : '#D4D0C8')}`,
          outline: 'none',
          background: 'transparent',
          fontSize: '14px',
          color: '#1A1A1A',
          transition: 'border-color 0.2s ease',
        }}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            ...MONO,
            fontSize: '9px',
            letterSpacing: '0.1em',
            color: '#C85050',
            marginTop: '6px',
            textTransform: 'uppercase',
          }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const isMobile = useWindowWidth() < 768;

  const [fields, setFields] = useState({ name: '', email: '', company: '' });
  const [message, setMessage] = useState('');
  const [msgFocused, setMsgFocused] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const MAX = 500;

  const set = (k) => (e) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) {
      setErrors((e) => ({ ...e, [k]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!fields.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!fields.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      newErrors.email = 'Enter a valid email';
    }
    
    if (!message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validate();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFields({ name: '', email: '', company: '' });
      setMessage('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{ padding: isMobile ? '80px 24px' : '120px 72px', backgroundColor: '#F8F6F1', borderTop: '1px solid #D4D0C8', position: 'relative' }}
    >
      {/* Success Message Overlay */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(248,246,241,0.95)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                border: '2px solid #1A1A1A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
                fontSize: '32px',
              }}
            >
              ✓
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              style={{
                ...SERIF,
                fontSize: '48px',
                fontWeight: 400,
                color: '#1A1A1A',
                marginBottom: '16px',
              }}
            >
              Message Sent
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              style={{
                ...MONO,
                fontSize: '14px',
                color: '#C8C4B8',
                letterSpacing: '0.1em',
              }}
            >
              We'll get back to you soon.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HELLO. heading */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 style={{ ...SERIF, fontSize: 'clamp(80px, 10vw, 120px)', fontWeight: 400, color: '#1A1A1A', letterSpacing: '-0.04em', lineHeight: 0.9, marginBottom: '16px' }}>
          HELLO.
        </h2>
        <p style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', marginBottom: '72px' }}>
          06 — Get in touch
        </p>
      </motion.div>

      {/* Rule */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{ height: '1px', backgroundColor: '#D4D0C8', transformOrigin: 'left', marginBottom: '64px' }}
      />

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.25 }}
        onSubmit={handleSubmit}
        style={{ maxWidth: '640px' }}
      >
        {/* Two-column top row */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '0 48px' }}>
          <FloatField label="Name" value={fields.name} onChange={set('name')} error={errors.name} />
          <FloatField label="Email" type="email" value={fields.email} onChange={set('email')} error={errors.email} />
        </div>

        <FloatField label="Company (Optional)" value={fields.company} onChange={set('company')} />

        {/* Message field with character counter */}
        <div style={{ position: 'relative', marginBottom: '56px' }}>
          <label
            style={{
              ...MONO,
              position: 'absolute',
              top: message.length > 0 || msgFocused ? '0' : '20px',
              fontSize: message.length > 0 || msgFocused ? '10px' : '14px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: errors.message ? '#C85050' : (message.length > 0 || msgFocused ? '#1A1A1A' : '#C8C4B8'),
              transition: 'all 0.2s ease',
              pointerEvents: 'none',
            }}
          >
            Message
          </label>
          <textarea
            rows={4}
            maxLength={MAX}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) {
                setErrors((e) => ({ ...e, message: null }));
              }
            }}
            onFocus={() => setMsgFocused(true)}
            onBlur={() => setMsgFocused(false)}
            style={{
              ...MONO,
              display: 'block',
              width: '100%',
              marginTop: '20px',
              paddingBottom: '10px',
              borderTop: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              borderBottom: `1px solid ${errors.message ? '#C85050' : (msgFocused ? '#1A1A1A' : '#D4D0C8')}`,
              outline: 'none',
              background: 'transparent',
              fontSize: '14px',
              color: '#1A1A1A',
              resize: 'none',
              lineHeight: 1.8,
              transition: 'border-color 0.2s ease',
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
            {errors.message && (
              <motion.p
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  ...MONO,
                  fontSize: '9px',
                  letterSpacing: '0.1em',
                  color: '#C85050',
                  textTransform: 'uppercase',
                }}
              >
                {errors.message}
              </motion.p>
            )}
            <p style={{ ...MONO, fontSize: '10px', letterSpacing: '0.1em', color: '#C8C4B8', marginLeft: 'auto' }}>
              {message.length}/{MAX}
            </p>
          </div>
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
          transition={{ duration: 0.2 }}
          style={{
            ...MONO,
            fontSize: '14px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#F8F6F1',
            backgroundColor: '#1A1A1A',
            border: 'none',
            padding: '18px 40px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            opacity: isSubmitting ? 0.7 : 1,
            transition: 'opacity 0.3s ease',
          }}
        >
          {isSubmitting ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{ display: 'inline-block' }}
              >
                ↻
              </motion.span>
              Sending...
            </span>
          ) : (
            'Send Message →'
          )}
        </motion.button>
      </motion.form>
    </section>
  );
}
