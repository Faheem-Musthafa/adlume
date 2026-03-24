import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

function FloatField({ label, type = 'text', value, onChange, error, delay = 0, inView }) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{ position: 'relative', marginBottom: '48px', width: '100%' }}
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

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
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
    if (errors[k]) setErrors((e) => ({ ...e, [k]: null }));
  };

  const validate = () => {
    const newErrors = {};
    if (!fields.name.trim()) newErrors.name = 'Name is required';
    if (!fields.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      newErrors.email = 'Enter a valid email';
    }
    if (!message.trim()) newErrors.message = 'Message is required';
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
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    
    setTimeout(() => {
      setFields({ name: '', email: '', company: '' });
      setMessage('');
      setSubmitted(false);
    }, 4000);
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
        overflow: 'hidden'
      }}
    >
      {/* Background Glow */}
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
              transition={{ duration: 0.7, type: "spring", bounce: 0.5 }}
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
              Message Delivered
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              style={{ ...INTER, fontSize: '15px', color: '#888888', letterSpacing: '0.1em' }}
            >
              We'll get back to you within 24 hours.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ maxWidth: '1200px', width: '100%', zIndex: 1, display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '80px' }}>
        
        {/* Left Column: Header & Info */}
        <div style={{ flex: 1 }}>
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={inView ? { opacity: 1, scale: 1 } : {}}
             transition={{ duration: 0.5 }}
             style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)', marginBottom: '40px' }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
            <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
              Connect
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ ...SYNE, fontSize: 'clamp(64px, 8vw, 120px)', fontWeight: 400, color: '#f8f8f8', letterSpacing: '-0.04em', lineHeight: 0.9, marginBottom: '48px' }}
          >
            Let's <br/><span style={{ color: 'transparent', WebkitTextStroke: '1px #f8f8f8', fontStyle: 'italic' }}>collaborate.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ ...INTER, fontSize: '18px', color: '#888888', lineHeight: 1.8, maxWidth: '400px', marginBottom: '40px' }}
          >
            Whether you have a specific project in mind or just want to explore possibilities, we are ready to listen.
          </motion.p>
          
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <a href="mailto:hello@adlume.com" style={{ ...INTER, fontSize: '14px', color: '#00E676', textDecoration: 'none', letterSpacing: '0.1em' }}>HELLO@ADLUME.COM</a>
            <span style={{ ...INTER, fontSize: '14px', color: '#888888', letterSpacing: '0.1em' }}>+91 98765 43210</span>
          </motion.div>
        </div>

        {/* Right Column: Form */}
        <div style={{ flex: 1 }}>
          <form onSubmit={handleSubmit} style={{ background: 'rgba(255,255,255,0.02)', padding: isMobile ? '32px 24px' : '56px', borderRadius: '32px', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)' }}>
            <FloatField label="Full Name" value={fields.name} onChange={set('name')} error={errors.name} delay={0.2} inView={inView} />
            <FloatField label="Email Address" type="email" value={fields.email} onChange={set('email')} error={errors.email} delay={0.3} inView={inView} />
            <FloatField label="Company / Organization" value={fields.company} onChange={set('company')} delay={0.4} inView={inView} />

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              style={{ position: 'relative', marginBottom: '48px' }}
            >
              <label style={{ ...INTER, position: 'absolute', top: message.length > 0 || msgFocused ? '-10px' : '20px', fontSize: message.length > 0 || msgFocused ? '10px' : '14px', letterSpacing: '0.18em', textTransform: 'uppercase', color: errors.message ? '#ff1744' : (message.length > 0 || msgFocused ? '#00E676' : '#888888'), transition: 'all 0.3s ease', pointerEvents: 'none' }}>
                Project Details
              </label>
              <textarea
                rows={4}
                maxLength={MAX}
                value={message}
                onChange={(e) => { setMessage(e.target.value); if (errors.message) setErrors((e) => ({ ...e, message: null })); }}
                onFocus={() => setMsgFocused(true)}
                onBlur={() => setMsgFocused(false)}
                style={{ ...INTER, display: 'block', width: '100%', marginTop: '20px', padding: '16px 0', border: 'none', borderBottom: `1px solid ${errors.message ? '#ff1744' : (msgFocused ? '#00E676' : 'rgba(255,255,255,0.1)')}`, outline: 'none', background: 'transparent', fontSize: '18px', color: '#f8f8f8', resize: 'none', lineHeight: 1.8, transition: 'border-color 0.3s ease', boxShadow: msgFocused ? '0 10px 20px -10px rgba(0,230,118,0.1)' : 'none' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                {errors.message && (<span style={{ ...INTER, fontSize: '9px', letterSpacing: '0.1em', color: '#ff1744', textTransform: 'uppercase' }}>{errors.message}</span>)}
                <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.1em', color: '#888888', marginLeft: 'auto' }}>{message.length}/{MAX}</span>
              </div>
            </motion.div>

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
              {isSubmitting ? 'Transmitting...' : 'Send Inquiry →'}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}
