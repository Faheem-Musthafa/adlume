import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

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
      style={{ 
        padding: isMobile ? '80px 24px' : '160px 48px', 
        backgroundColor: '#111111', 
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1200px', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '80px', textAlign: 'center' }}>
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={inView ? { opacity: 1, scale: 1 } : {}}
             transition={{ duration: 0.5 }}
             style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)', marginBottom: '24px' }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
            <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
              Words From Partners
            </span>
          </motion.div>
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
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.05, filter: 'blur(4px)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                ...SYNE,
                fontSize: 'clamp(32px, 4vw, 56px)',
                fontWeight: 300,
                color: '#f8f8f8',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                marginBottom: '48px',
              }}
            >
              &ldquo;{TESTIMONIALS[idx].quote}&rdquo;
            </motion.blockquote>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`meta-${idx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <p style={{ ...INTER, fontSize: '14px', fontWeight: 600, color: '#00E676', letterSpacing: '0.12em', marginBottom: '8px', textTransform: 'uppercase' }}>
                {TESTIMONIALS[idx].name}
              </p>
              <p style={{ ...INTER, fontSize: '11px', letterSpacing: '0.15em', color: '#888888', textTransform: 'uppercase' }}>
                {TESTIMONIALS[idx].role}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '32px', marginTop: '64px' }}>
            <motion.button
              onClick={prev}
              whileHover={{ scale: 1.2, x: -4, color: '#f8f8f8' }}
              whileTap={{ scale: 0.9 }}
              style={{ ...INTER, fontSize: '16px', color: '#888888', background: 'none', border: 'none', cursor: 'pointer', padding: '8px', transition: 'color 0.2s' }}
            >
              &#8592;
            </motion.button>

            <div style={{ display: 'flex', gap: '12px' }}>
              {TESTIMONIALS.map((_, i) => (
                <motion.button
                  key={i}
                  onClick={() => setIdx(i)}
                  whileHover={{ scale: 1.5 }}
                  whileTap={{ scale: 0.8 }}
                  style={{ 
                    width: i === idx ? '24px' : '8px', 
                    height: '8px', 
                    borderRadius: '4px', 
                    backgroundColor: i === idx ? '#00E676' : 'rgba(255,255,255,0.2)', 
                    border: 'none',
                    padding: 0, 
                    cursor: 'pointer', 
                    transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)' 
                  }}
                />
              ))}
            </div>

            <motion.button
              onClick={next}
              whileHover={{ scale: 1.2, x: 4, color: '#f8f8f8' }}
              whileTap={{ scale: 0.9 }}
              style={{ ...INTER, fontSize: '16px', color: '#888888', background: 'none', border: 'none', cursor: 'pointer', padding: '8px', transition: 'color 0.2s' }}
            >
              &#8594;
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
