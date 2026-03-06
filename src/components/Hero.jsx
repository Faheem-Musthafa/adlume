import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SERIF  = { fontFamily: "'Playfair Display', serif" };
const MONO   = { fontFamily: "'DM Mono', monospace" };

function KineticClock({ inView }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const utc     = time.getTime() + time.getTimezoneOffset() * 60000;
  const ist     = new Date(utc + 5.5 * 60 * 60000);
  const hours   = ist.getHours();
  const minutes = ist.getMinutes();
  const seconds = ist.getSeconds();
  const isOpen  = hours >= 9 && hours < 18;

  const day = ist.toLocaleDateString('en-IN', { weekday: 'long', timeZone: 'Asia/Kolkata' });
  const dateStr = ist.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

  // Sweep line: travels top→bottom of a 180px tall box over 60s
  const sweepY = (seconds / 60) * 180;

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '0' }}>

      {/* ── Top strip ── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{ padding: '28px 32px 20px', borderBottom: '1px solid #D4D0C8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <span style={{ ...MONO, fontSize: '9px', letterSpacing: '0.26em', color: '#C8C4B8', textTransform: 'uppercase' }}>
          Studio Time
        </span>
        <span style={{ ...MONO, fontSize: '9px', letterSpacing: '0.16em', color: '#C8C4B8', textTransform: 'uppercase' }}>
          IST +5:30
        </span>
      </motion.div>

      {/* ── Clock body ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '36px 32px' }}>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          style={{ marginBottom: '24px', textAlign: 'center' }}
        >
          <p style={{ ...SERIF, fontSize: '14px', fontStyle: 'italic', color: '#C8C4B8', letterSpacing: '0.02em' }}>
            {day}
          </p>
          <p style={{ ...MONO, fontSize: '9px', letterSpacing: '0.2em', color: '#D4D0C8', textTransform: 'uppercase', marginTop: '4px' }}>
            {dateStr}
          </p>
        </motion.div>

        {/* Time Numerals */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '28px' }}
        >
          <span style={{ ...SERIF, fontSize: 'clamp(56px, 7vw, 80px)', fontWeight: 400, color: '#1A1A1A', lineHeight: 1, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>
            {String(hours).padStart(2, '0')}
          </span>
          <motion.span
            animate={{ opacity: [1, 0.15, 1] }}
            transition={{ duration: 1, repeat: Infinity, ease: 'steps(2)' }}
            style={{ ...SERIF, fontSize: '40px', color: '#D4D0C8', lineHeight: 1, letterSpacing: 0 }}
          >
            :
          </motion.span>
          <span style={{ ...SERIF, fontSize: 'clamp(56px, 7vw, 80px)', fontWeight: 400, color: '#1A1A1A', lineHeight: 1, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>
            {String(minutes).padStart(2, '0')}
          </span>
        </motion.div>

        {/* Sweep frame — the centrepiece */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          style={{ position: 'relative', width: '100%', maxWidth: '200px', height: '180px', border: '1px solid rgba(212,208,200,0.6)', backgroundColor: 'rgba(248,246,241,0.40)', overflow: 'hidden' }}
        >
          {/* Horizontal grid lines inside the frame */}
          {[0.25, 0.5, 0.75].map((fraction) => (
            <div
              key={fraction}
              style={{ position: 'absolute', top: `${fraction * 100}%`, left: 0, right: 0, height: '1px', backgroundColor: 'rgba(212,208,200,0.35)' }}
            />
          ))}

          {/* Sweeping second rule */}
          <motion.div
            animate={{ y: sweepY }}
            transition={{ duration: 0, ease: 'linear' }}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', backgroundColor: '#C85050', opacity: 0.8 }}
          />

          {/* Seconds readout centred in frame */}
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ ...MONO, fontSize: '11px', letterSpacing: '0.18em', color: '#C8C4B8' }}>
              {String(seconds).padStart(2, '0')} <span style={{ opacity: 0.5 }}>S</span>
            </span>
          </div>

          {/* Corner tick marks */}
          {[['0%','0%'], ['0%','100%'], ['100%','0%'], ['100%','100%']].map(([t,l], i) => (
            <div key={i} style={{ position: 'absolute', top: t, left: l, width: '6px', height: '6px', borderTop: (i < 2) ? '1px solid #D4D0C8' : 'none', borderBottom: (i >= 2) ? '1px solid #D4D0C8' : 'none', borderLeft: (i % 2 === 0) ? '1px solid #D4D0C8' : 'none', borderRight: (i % 2 === 1) ? '1px solid #D4D0C8' : 'none' }} />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 1.1 }}
          style={{ ...MONO, fontSize: '8px', letterSpacing: '0.16em', color: '#D4D0C8', textTransform: 'uppercase', marginTop: '12px' }}
        >
          Second sweep — Thrissur
        </motion.p>
      </div>

      {/* ── Status strip ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 1 }}
        style={{ padding: '20px 32px 28px', borderTop: '1px solid #D4D0C8', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: isOpen ? '#50C878' : '#C8C4B8', flexShrink: 0 }}
          />
          <span style={{ ...MONO, fontSize: '9px', letterSpacing: '0.2em', color: isOpen ? '#50C878' : '#999', textTransform: 'uppercase' }}>
            {isOpen ? 'Studio Open' : 'We\'re Offline'}
          </span>
        </div>
        <span style={{ ...MONO, fontSize: '9px', letterSpacing: '0.14em', color: '#D4D0C8', textTransform: 'uppercase' }}>
          09:00 – 18:00
        </span>
      </motion.div>

    </div>
  );
}

const rise  = (delay = 0) => ({
  initial:    { opacity: 0, y: 28 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
});
const drawIn = (delay = 0) => ({
  initial:    { scaleX: 0 },
  animate:    { scaleX: 1 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay },
});

export default function Hero() {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const isMobile = useWindowWidth() < 768;

  const a = (props) => ({
    initial:    props.initial,
    animate:    inView ? props.animate : props.initial,
    transition: props.transition,
  });

  return (
    <section
      id="hero"
      ref={ref}
      style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', height: isMobile ? 'auto' : '100vh', minHeight: isMobile ? 'auto' : '680px' }}
    >
      {/* ── Left 60% ── */}
      <div
        style={{
          width: isMobile ? '100%' : '60%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: isMobile ? '48px 24px 40px' : '0 72px',
          position: 'relative',
        }}
      >
        {/* Label row */}
        <motion.div {...a(rise(0.05))} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
          <span style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8' }}>ADLUME</span>
          <span style={{ width: '1px', height: '12px', backgroundColor: '#D4D0C8' }} />
          <span style={{ ...MONO, fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#D4D0C8' }}>Creative Studio — 2026</span>
        </motion.div>

        {/* Top rule */}
        <motion.div {...a(drawIn(0.1))} style={{ height: '1px', backgroundColor: '#1A1A1A', transformOrigin: 'left', marginBottom: '44px' }} />

        {/* Heading — 3 deliberate lines */}
        {[
          { word: 'Where',        italic: false },
          { word: 'Simplicity',   italic: true  },
          { word: 'Meets Genius.', italic: false },
        ].map(({ word, italic }, i) => (
          <div key={word} style={{ overflow: 'hidden' }}>
            <motion.h1
              initial={{ y: 100, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.22 + i * 0.13 }}
              style={{
                ...SERIF,
                fontSize: 'clamp(48px, 5.5vw, 80px)',
                fontWeight: 400,
                fontStyle: italic ? 'italic' : 'normal',
                color: '#1A1A1A',
                letterSpacing: '-0.03em',
                lineHeight: 1.06,
              }}
            >
              {word}
            </motion.h1>
          </div>
        ))}

        {/* Mid rule */}
        <motion.div {...a(drawIn(0.65))} style={{ height: '1px', backgroundColor: '#D4D0C8', transformOrigin: 'left', margin: '40px 0' }} />

        {/* Tagline */}
        <motion.p {...a(rise(0.78))} style={{ ...MONO, fontSize: '13px', letterSpacing: '0.04em', color: '#999', lineHeight: 1.9, maxWidth: '340px' }}>
          We craft bold, strategic, and unforgettable work that doesn't just look good — it performs.
        </motion.p>

        {/* Service tags */}
        <motion.div {...a(rise(0.86))} style={{ display: 'flex', gap: '8px', marginTop: '24px', flexWrap: 'wrap' }}>
          {['Brand Strategy', 'Digital', 'Motion'].map((tag) => (
            <span key={tag} style={{ ...MONO, fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C8C4B8', border: '1px solid #E8E4DC', padding: '5px 12px' }}>
              {tag}
            </span>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div {...a(rise(0.94))} style={{ marginTop: '44px', display: 'flex', gap: '20px', alignItems: 'center' }}>
          <motion.button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18 }}
            style={{
              ...MONO,
              fontSize: '11px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#F8F6F1',
              backgroundColor: '#1A1A1A',
              border: '1px solid #1A1A1A',
              padding: '14px 28px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            Start a Project
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              →
            </motion.span>
          </motion.button>

          <motion.button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ x: 3 }}
            transition={{ duration: 0.18 }}
            style={{
              ...MONO,
              fontSize: '11px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: '#999',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: 0,
            }}
          >
            View Work <span style={{ opacity: 0.5 }}>↓</span>
          </motion.button>
        </motion.div>
      </div>

      {/* ── Right 40% — Grid paper with Kinetic Clock ── */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.25 }}
        style={{
          width: isMobile ? '100%' : '40%',
          minHeight: isMobile ? '360px' : undefined,
          position: 'relative',
          backgroundColor: '#EFEFEA',
          backgroundImage:
            'linear-gradient(rgba(212,208,200,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(212,208,200,0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          borderLeft: isMobile ? 'none' : '1px solid #D4D0C8',
          borderTop: isMobile ? '1px solid #D4D0C8' : 'none',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Kinetic Clock */}
        <KineticClock inView={inView} />
      </motion.div>
    </section>
  );
}
