import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';
import { useCmsSite } from '../context/useCmsSite';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

export default function Testimonials() {
  const ref      = useRef(null);
  const inView   = useInView(ref, { once: true, amount: 0.25 });
  const [idx, setIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isMobile = useWindowWidth() < 768;
  const { content } = useCmsSite();
  const testimonials = content.testimonials;
  const items = testimonials.items;
  const activeIndex = items.length === 0 ? 0 : idx % items.length;

  const prev = useCallback(() => {
    setIdx((current) => (current - 1 + items.length) % items.length);
  }, [items.length]);

  const next = useCallback(() => {
    setIdx((current) => (current + 1) % items.length);
  }, [items.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!inView) return undefined;

    const handler = (e) => {
      const target = e.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName));

      if (isEditable) return;
      if (e.key === 'ArrowLeft')  prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [inView, next, prev]);

  // Auto-advance every 6 seconds when not paused
  useEffect(() => {
    if (isPaused || !inView) return;
    const interval = setInterval(() => {
      next();
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, inView, idx, items.length, next]);

  if (items.length === 0) {
    return null;
  }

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
              {testimonials.eyebrow}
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
              &ldquo;{items[activeIndex].quote}&rdquo;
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
                {items[activeIndex].name}
              </p>
              <p style={{ ...INTER, fontSize: '11px', letterSpacing: '0.15em', color: '#888888', textTransform: 'uppercase' }}>
                {items[activeIndex].role}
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
              {items.map((item, i) => (
                <motion.button
                  key={item.name}
                  onClick={() => setIdx(i)}
                  whileHover={{ scale: 1.5 }}
                  whileTap={{ scale: 0.8 }}
                  style={{ 
                    width: i === activeIndex ? '24px' : '8px', 
                    height: '8px', 
                    borderRadius: '4px', 
                    backgroundColor: i === activeIndex ? '#00E676' : 'rgba(255,255,255,0.2)', 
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
