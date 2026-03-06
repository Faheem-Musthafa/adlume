import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SERIF = { fontFamily: "'Playfair Display', serif" };
const MONO  = { fontFamily: "'DM Mono', monospace" };

// Counter animation hook
function useCounter(end, duration = 2000, shouldStart) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;
    
    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(end * easeProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, shouldStart]);

  return count;
}

export default function About() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const isMobile = useWindowWidth() < 768;

  const rise = (delay = 0) => ({
    initial:    { opacity: 0, y: 24 },
    animate:    inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
  });

  return (
    <section
      id="about"
      ref={ref}
      style={{ padding: isMobile ? '64px 24px' : '120px 72px', backgroundColor: '#F8F6F1', borderTop: '1px solid #D4D0C8' }}
    >
      {/* Section header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '72px' }}>
        <motion.p {...rise(0)} style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8' }}>
          02 — About
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          style={{ flex: 1, height: '1px', backgroundColor: '#D4D0C8', transformOrigin: 'left' }}
        />
      </div>

      {/* Two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '72px 1fr', gap: '0', marginBottom: '80px', alignItems: 'start' }}>
        {/* Left: vertical section counter */}
        <div style={{ display: isMobile ? 'none' : 'flex', justifyContent: 'center', paddingTop: '12px' }}>
          <span
            style={{
              writingMode: 'vertical-lr',
              transform: 'rotate(180deg)',
              ...SERIF,
              fontSize: '18px',
              fontStyle: 'italic',
              color: '#D4D0C8',
              letterSpacing: '0.05em',
              userSelect: 'none',
            }}
          >
            — 01
          </span>
        </div>

        {/* Right: content */}
        <div style={{ maxWidth: '640px' }}>
          <motion.h2 {...rise(0.15)} style={{ ...SERIF, fontSize: '48px', fontWeight: 400, color: '#1A1A1A', lineHeight: 1.12, letterSpacing: '-0.02em', marginBottom: '32px' }}>
            About the Studio
          </motion.h2>

          <motion.p {...rise(0.25)} style={{ ...MONO, fontSize: '14px', lineHeight: 1.9, color: '#555', marginBottom: '24px', letterSpacing: '0.01em' }}>
            Founded on the thesis that restraint is the hardest discipline in design,
            we build visual identities and digital experiences for brands that want to
            mean something.
          </motion.p>

          <motion.p {...rise(0.35)} style={{ ...MONO, fontSize: '14px', lineHeight: 1.9, color: '#555', letterSpacing: '0.01em' }}>
            Our process begins where most agencies stop — after the brief. We interrogate
            assumptions, challenge conventions, and discard anything that doesn't earn its
            place. The result is work that ages well.
          </motion.p>
        </div>
      </div>

      {/* Pull-quote — breaks out of the column grid */}
      <motion.blockquote
        initial={{ opacity: 0, x: -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
        style={{
          ...SERIF,
          fontSize: 'clamp(28px, 3.5vw, 48px)',
          fontStyle: 'italic',
          fontWeight: 400,
          color: '#1A1A1A',
          lineHeight: 1.25,
          borderLeft: '2px solid #D4D0C8',
          paddingLeft: '40px',
          maxWidth: '820px',
          marginLeft: '0',
        }}
      >
        "Restraint is the hardest<br />discipline in design —<br />and the most powerful."
      </motion.blockquote>

      {/* Stats row with counter animations */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.55 }}
        style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '32px' : '64px', marginTop: '80px', paddingTop: '48px', borderTop: '1px solid #D4D0C8' }}
      >
        <StatCounter inView={inView} end={8} suffix="+" label="Years of practice" delay={0.65} />
        <StatCounter inView={inView} end={120} suffix="" label="Projects shipped" delay={0.75} />
        <StatCounter inView={inView} end={34} suffix="" label="Brands built" delay={0.85} />
      </motion.div>
    </section>
  );
}

// Stat counter component
function StatCounter({ inView, end, suffix, label, delay }) {
  const count = useCounter(end, 2000, inView);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: 'relative', cursor: 'default' }}
    >
      <motion.p
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.2 }}
        style={{ ...SERIF, fontSize: '48px', fontWeight: 400, color: '#1A1A1A', lineHeight: 1, letterSpacing: '-0.02em', marginBottom: '8px' }}
      >
        {count}{suffix}
      </motion.p>
      <p style={{ ...MONO, fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#C8C4B8' }}>{label}</p>
    </motion.div>
  );
}
