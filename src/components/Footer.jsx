import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SERIF = { fontFamily: "'Playfair Display', serif" };
const MONO  = { fontFamily: "'DM Mono', monospace" };

const HANDLES = [
  { label: '@adlume_studio',        href: '#' },
  { label: 'instagram.com/adlume',  href: '#' },
  { label: 'behance.net/adlume',    href: '#' },
];

export default function Footer() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const isMobile = useWindowWidth() < 768;

  return (
    <footer
      id="footer"
      ref={ref}
      style={{ padding: isMobile ? '60px 24px 40px' : '100px 72px 60px', backgroundColor: '#1A1A1A', borderTop: '1px solid #D4D0C8', overflow: 'hidden' }}
    >
      {/* Large Playfair text */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ marginBottom: '72px' }}
      >
        <p style={{ ...SERIF, fontSize: 'clamp(48px, 6.5vw, 80px)', fontWeight: 400, color: '#F8F6F1', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
          Where Simplicity
        </p>
        <p style={{ ...SERIF, fontSize: 'clamp(48px, 6.5vw, 80px)', fontWeight: 400, fontStyle: 'italic', color: '#F8F6F1', lineHeight: 1.1, letterSpacing: '-0.03em' }}>
          Meets Genius.
        </p>
      </motion.div>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        style={{ height: '1px', backgroundColor: '#333', transformOrigin: 'left', marginBottom: '40px' }}
      />

      {/* Bottom row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.35 }}
        style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}
      >
        {/* Social handles with motion */}
        <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
          {HANDLES.map(({ label, href }, i) => (
            <motion.a
              key={label}
              href={href}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
              whileHover={{ x: 4, color: '#F8F6F1' }}
              style={{ ...MONO, fontSize: '10px', letterSpacing: '0.16em', textTransform: 'lowercase', color: '#C8C4B8', textDecoration: 'none', borderBottom: '1px solid transparent', transition: 'border-color 0.2s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderBottomColor = '#F8F6F1')}
              onMouseLeave={(e) => (e.currentTarget.style.borderBottomColor = 'transparent')}
            >
              {label}
            </motion.a>
          ))}
        </div>

        {/* Copyright with fade animation */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.7 }}
          style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: '#555', textTransform: 'uppercase' }}
        >
          &#169; 2025 ADLUME. All rights reserved.
        </motion.p>
      </motion.div>

      {/* Back to top link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.8 }}
        style={{ marginTop: '40px', textAlign: 'center' }}
      >
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ y: -4 }}
          style={{ ...MONO, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8C4B8', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', margin: '0 auto' }}
        >
          <motion.span
            animate={{ y: [-2, 2, -2] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ fontSize: '14px' }}
          >
            ↑
          </motion.span>
          Back to Top
        </motion.button>
      </motion.div>
    </footer>
  );
}
