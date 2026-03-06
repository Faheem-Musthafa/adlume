import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SERIF = { fontFamily: "'Playfair Display', serif" };
const MONO  = { fontFamily: "'DM Mono', monospace" };

const TESTIMONIALS = [
  {
    quote: 'They approached our brand brief not as a job, but as an argument worth having. The rigour of their process is matched only by the elegance of the outcome.',
    name:  'SARAH CHEN',
    role:  'Chief Brand Officer, Meridian Group',
  },
  {
    quote: 'Working with this studio forced us to articulate what we actually stood for — not just what we wanted to look like. That is rare.',
    name:  'JAMES OKAFOR',
    role:  'Founder, Ledge Capital',
  },
  {
    quote: 'The design is so quiet it is loud. Everyone who sees our new identity asks the same question: who did this?',
    name:  'AMELIE NORTH',
    role:  'Creative Director, Folio Press',
  },
];

export default function Testimonials() {
  const ref      = useRef(null);
  const inView   = useInView(ref, { once: true, amount: 0.25 });
  const [idx, setIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isMobile = useWindowWidth() < 768;

  const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Auto-advance every 6 seconds when not paused
  useEffect(() => {
    if (isPaused || !inView) return;
    const interval = setInterval(() => {
      next();
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, inView, idx]);

  return (
    <section
      id="testimonials"
      ref={ref}
      style={{ padding: isMobile ? '80px 24px' : '120px 72px', backgroundColor: '#EFEFEA', borderTop: '1px solid #D4D0C8' }}
    >
      {/* Section header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '80px' }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', whiteSpace: 'nowrap' }}
        >
          05 — Testimonial
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          style={{ flex: 1, height: '1px', backgroundColor: '#D4D0C8', transformOrigin: 'left' }}
        />
      </div>

      {/* Quote */}
      <div
        style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              ...SERIF,
              fontSize: 'clamp(28px, 3.5vw, 48px)',
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#1A1A1A',
              lineHeight: 1.3,
              letterSpacing: '-0.01em',
              marginBottom: '40px',
            }}
          >
            &ldquo;{TESTIMONIALS[idx].quote}&rdquo;
          </motion.blockquote>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={`meta-${idx}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <p style={{ ...MONO, fontSize: '14px', fontWeight: 500, color: '#1A1A1A', letterSpacing: '0.12em', marginBottom: '6px' }}>
              {TESTIMONIALS[idx].name}
            </p>
            <p style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: '#C8C4B8', textTransform: 'uppercase' }}>
              {TESTIMONIALS[idx].role}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '24px', marginTop: '56px' }}>
          <motion.button
            onClick={prev}
            whileHover={{ scale: 1.2, x: -2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous testimonial"
            style={{ ...MONO, fontSize: '14px', color: '#C8C4B8', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px' }}
          >
            &#8592;
          </motion.button>

          {/* Dot indicators */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {TESTIMONIALS.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setIdx(i)}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.8 }}
                aria-label={`Go to testimonial ${i + 1}`}
                style={{ width: '6px', height: '6px', borderRadius: '50%', border: '1px solid #1A1A1A', backgroundColor: i === idx ? '#1A1A1A' : 'transparent', padding: 0, cursor: 'pointer', transition: 'background-color 0.2s ease' }}
              />
            ))}
          </div>

          <motion.button
            onClick={next}
            whileHover={{ scale: 1.2, x: 2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next testimonial"
            style={{ ...MONO, fontSize: '14px', color: '#C8C4B8', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px' }}
          >
            &#8594;
          </motion.button>
        </div>

        <motion.p
          animate={{ opacity: isPaused ? 0.5 : 1 }}
          style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: '#D4D0C8', marginTop: '16px', textTransform: 'uppercase' }}
        >
          {isPaused ? 'Paused' : 'Auto-playing'} • Use arrow keys
        </motion.p>
      </div>
    </section>
  );
}
