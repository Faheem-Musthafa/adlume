import { useRef, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';
import { useCmsSite } from '../context/useCmsSite';
import { getServiceById } from '../lib/cmsSections';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER = { fontFamily: "'Inter', sans-serif" };

const FALLBACK_SERVICE = {
  id: 'unknown',
  name: 'Unknown Service',
  detailTitle: 'UNKNOWN',
  detailSubtitle: 'Service',
  detailDesc: 'This service is not configured yet.',
  works: [],
};

export default function ServiceWorks() {
  const { id } = useParams();
  const navigate = useNavigate();
  const targetRef = useRef(null);
  const isMobile = useWindowWidth() < 900;
  const { content } = useCmsSite();
  const service = getServiceById(content, id) ?? FALLBACK_SERVICE;
  const numItems = service.works.length + 1;

  // Ensure page always starts at top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  const { scrollYProgress } = useScroll({ target: targetRef });
  const smoothProgress = useSpring(scrollYProgress, { mass: 0.1, stiffness: 100, damping: 20 });
  const x = useTransform(smoothProgress, [0, 1], ['0%', `-${(numItems - 1) * 85}vw`]);
  const backgroundX = useTransform(smoothProgress, [0, 1], ['0%', '-50%']);

  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor: '#050505', color: '#f8f8f8', minHeight: '100vh', position: 'relative' }}
      >
        <TopBar brandLabel={content.footer.brand} navigate={navigate} compact />

        <section style={{ padding: '120px 24px 80px', position: 'relative', overflow: 'hidden' }}>
          {/* Ghost watermark */}
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', opacity: 0.03 }}>
            <h1 style={{ ...SYNE, fontSize: '38vw', fontWeight: 800, margin: 0, textTransform: 'uppercase' }}>
              {service.detailTitle}
            </h1>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '100px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.02)',
                marginBottom: '24px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
              <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
                Portfolio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                ...SYNE,
                fontSize: 'clamp(52px, 16vw, 110px)',
                fontWeight: 800,
                lineHeight: 0.88,
                margin: '0 0 24px 0',
                textTransform: 'uppercase',
              }}
            >
              <span style={{ display: 'block' }}>{service.detailTitle}</span>
              <span style={{ display: 'block', color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.35)' }}>
                {service.detailSubtitle}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ ...INTER, fontSize: '16px', lineHeight: 1.8, color: '#9a9a9a', maxWidth: '34rem', margin: '0 0 40px 0' }}
            >
              {service.detailDesc}
            </motion.p>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ display: 'flex', gap: '32px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '32px' }}
            >
              <div>
                <p style={{ ...SYNE, fontSize: '28px', fontWeight: 700, color: '#f8f8f8', margin: '0 0 4px 0' }}>
                  {service.works.length}<span style={{ color: '#00E676' }}>+</span>
                </p>
                <p style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#555', margin: 0 }}>Projects</p>
              </div>
              <div style={{ width: '1px', background: 'rgba(255,255,255,0.08)' }} />
              <div>
                <p style={{ ...SYNE, fontSize: '28px', fontWeight: 700, color: '#f8f8f8', margin: '0 0 4px 0' }}>
                  2024<span style={{ color: '#00E676' }}>.</span>
                </p>
                <p style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#555', margin: 0 }}>Latest</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section style={{ padding: '0 24px 40px', display: 'grid', gap: '24px' }}>
          {service.works.map((work, index) => (
            <MobileProjectCard key={`${work.title}-${index}`} work={work} index={index + 1} />
          ))}
        </section>

        <div style={{ padding: '0 24px 80px' }}>
          <motion.button
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.02, borderColor: 'rgba(0,230,118,0.4)' }}
            whileTap={{ scale: 0.98 }}
            style={{
              ...SYNE,
              width: '100%',
              padding: '20px 24px',
              borderRadius: '24px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#f8f8f8',
              fontSize: '14px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'border-color 0.3s',
            }}
          >
            ← Back To The Core
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      style={{ backgroundColor: '#050505', color: '#f8f8f8', minHeight: '100vh', overflowX: 'clip', position: 'relative' }}
    >
      {/* Ghost watermark */}
      <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 0, opacity: 0.02 }}>
        <motion.h1
          style={{ ...SYNE, fontSize: '30vw', fontWeight: 800, color: '#f8f8f8', margin: '0 auto', whiteSpace: 'nowrap', textTransform: 'uppercase', x: backgroundX }}
        >
          {service.detailTitle}
        </motion.h1>
      </div>

      {/* Scroll progress bar */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          backgroundColor: '#00E676',
          transformOrigin: '0%',
          scaleX: smoothProgress,
          zIndex: 200,
        }}
      />

      {/* Scroll progress counter */}
      <motion.div
        style={{
          position: 'fixed',
          bottom: '40px',
          right: '50px',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          opacity: smoothProgress,
        }}
      >
        <div style={{ width: '40px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
        <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', color: '#555', textTransform: 'uppercase' }}>
          Scroll
        </span>
      </motion.div>

      <TopBar brandLabel={content.footer.brand} navigate={navigate} />

      <section ref={targetRef} style={{ height: `${numItems * 100}vh`, position: 'relative', zIndex: 1 }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <motion.div style={{ x, display: 'flex', alignItems: 'center' }}>

            {/* ── Intro Panel ── */}
            <div
              style={{
                width: '100vw',
                height: '100vh',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '0 8vw',
                position: 'relative',
              }}
            >
              {/* Vertical rule */}
              <div style={{ position: 'absolute', left: '8vw', top: '15vh', bottom: '15vh', width: '1px', background: 'linear-gradient(to bottom, transparent, rgba(0,230,118,0.4), transparent)' }} />

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 14px',
                  borderRadius: '100px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.02)',
                  marginBottom: '32px',
                  width: 'fit-content',
                  marginLeft: '3vw',
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
                <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
                  Portfolio
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  ...SYNE,
                  fontSize: '12vw',
                  fontWeight: 800,
                  lineHeight: 0.85,
                  margin: '0 0 0 3vw',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <span style={{ overflow: 'hidden', display: 'inline-block' }}>
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'inline-block' }}
                  >
                    {service.detailTitle}
                  </motion.span>
                </span>
                <span style={{ overflow: 'hidden', display: 'inline-block' }}>
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'inline-block', color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.2)' }}
                  >
                    {service.detailSubtitle}
                  </motion.span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 1, delay: 0.5 }}
                style={{ ...INTER, fontSize: '16px', maxWidth: '400px', marginTop: '40px', marginLeft: '3vw', lineHeight: 1.7, color: '#9a9a9a' }}
              >
                {service.detailDesc}
              </motion.p>

              {/* Stats strip */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                style={{
                  display: 'flex',
                  gap: '48px',
                  marginTop: '60px',
                  marginLeft: '3vw',
                  paddingTop: '40px',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  maxWidth: '400px',
                }}
              >
                <div>
                  <p style={{ ...SYNE, fontSize: '36px', fontWeight: 700, color: '#f8f8f8', margin: '0 0 6px 0', lineHeight: 1 }}>
                    {service.works.length}<span style={{ color: '#00E676' }}>+</span>
                  </p>
                  <p style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#555', margin: 0 }}>Projects</p>
                </div>
                <div style={{ width: '1px', background: 'rgba(255,255,255,0.08)' }} />
                <div>
                  <p style={{ ...SYNE, fontSize: '36px', fontWeight: 700, color: '#f8f8f8', margin: '0 0 6px 0', lineHeight: 1 }}>
                    2024<span style={{ color: '#00E676' }}>.</span>
                  </p>
                  <p style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#555', margin: 0 }}>Latest</p>
                </div>
              </motion.div>

              {/* Scroll hint */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                style={{ position: 'absolute', bottom: '48px', left: '8vw', display: 'flex', alignItems: 'center', gap: '16px' }}
              >
                <motion.div
                  animate={{ x: [0, 12, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  style={{ width: '40px', height: '1px', background: '#00E676' }}
                />
                <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#555' }}>
                  Scroll to explore
                </span>
              </motion.div>
            </div>

            {/* ── Project Cards ── */}
            <div style={{ display: 'flex', gap: '12vw', paddingRight: '35vw', alignItems: 'center' }}>
              {service.works.map((work, index) => (
                <ProjectCard key={`${work.title}-${index}`} work={work} index={index + 1} />
              ))}
            </div>

            {/* ── End Panel ── */}
            <div style={{ width: '55vw', flexShrink: 0, paddingRight: '8vw', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '40px' }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <p style={{ ...INTER, fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#555', marginBottom: '24px' }}>
                  Ready to start?
                </p>
                <h2
                  onClick={() => navigate('/')}
                  style={{
                    ...SYNE,
                    fontSize: '5vw',
                    fontWeight: 800,
                    cursor: 'pointer',
                    transition: 'color 0.4s',
                    lineHeight: 1,
                    margin: 0,
                  }}
                  onMouseEnter={(e) => { e.target.style.color = '#00E676'; }}
                  onMouseLeave={(e) => { e.target.style.color = '#f8f8f8'; }}
                >
                  BACK TO <br /> THE CORE →
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ display: 'flex', gap: '24px' }}
              >
                <button
                  onClick={() => navigate('/#contact')}
                  style={{
                    ...SYNE,
                    padding: '16px 32px',
                    borderRadius: '100px',
                    background: '#00E676',
                    border: 'none',
                    color: '#050505',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  Start a Project
                </button>
                <button
                  onClick={() => navigate('/')}
                  style={{
                    ...SYNE,
                    padding: '16px 32px',
                    borderRadius: '100px',
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#f8f8f8',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  View All Services
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}

function TopBar({ brandLabel, navigate, compact = false }) {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: compact ? '24px' : '30px 50px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        mixBlendMode: 'difference',
      }}
    >
      <button
        onClick={() => navigate('/')}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#f8f8f8',
          ...SYNE,
          fontSize: '14px',
          fontWeight: 700,
          letterSpacing: '0.1em',
          cursor: 'pointer',
          transition: 'color 0.3s',
        }}
        onMouseEnter={(e) => { e.target.style.color = '#00E676'; }}
        onMouseLeave={(e) => { e.target.style.color = '#f8f8f8'; }}
      >
        {brandLabel}
      </button>
      <button
        onClick={() => navigate(-1)}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#f8f8f8',
          ...INTER,
          fontSize: '11px',
          letterSpacing: '0.3em',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'gap 0.3s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.gap = '16px'; }}
        onMouseLeave={(e) => { e.currentTarget.style.gap = '8px'; }}
      >
        <span style={{ width: '40px', height: '1px', background: 'currentColor' }} />
        BACK
      </button>
    </nav>
  );
}

function MobileProjectCard({ work, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      style={{
        borderRadius: '28px',
        overflow: 'hidden',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div style={{ position: 'relative', aspectRatio: '4 / 5', overflow: 'hidden' }}>
        <img src={work.img} alt={work.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,5,5,0.05) 0%, rgba(5,5,5,0.82) 100%)' }} />
        <div style={{ position: 'absolute', left: '20px', top: '20px', color: 'rgba(248,248,248,0.3)', ...SYNE, fontSize: '44px', fontWeight: 700 }}>
          {String(index).padStart(2, '0')}
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        <p style={{ ...INTER, fontSize: '10px', letterSpacing: '0.24em', textTransform: 'uppercase', color: '#00E676', margin: '0 0 14px 0' }}>
          {work.client}
        </p>
        <h2 style={{ ...SYNE, fontSize: '34px', lineHeight: 1, margin: '0 0 12px 0', textTransform: 'uppercase' }}>
          {work.title}
        </h2>
        <p style={{ ...INTER, fontSize: '14px', lineHeight: 1.7, color: '#888888', margin: 0 }}>
          Examine Project
        </p>
      </div>
    </motion.article>
  );
}

function ProjectCard({ work, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const innerX = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);
  const numX = useTransform(scrollYProgress, [0, 1], ['50%', '-150%']);
  const cardScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  const isEven = index % 2 === 0;
  const yOffset = isEven ? '-8vh' : '8vh';
  const width = isEven ? '40vw' : '52vw';
  const height = isEven ? '68vh' : '52vh';

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width,
        height,
        minWidth: '400px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        y: yOffset,
        scale: cardScale,
        opacity: cardOpacity,
      }}
      whileHover="hover"
      initial="initial"
    >
      {/* Ghost index number */}
      <motion.div style={{ position: 'absolute', top: '-10%', left: '-10%', zIndex: -1, x: numX, mixBlendMode: 'difference' }}>
        <span style={{ ...SYNE, fontSize: '15vw', fontStyle: 'italic', fontWeight: 600, color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>
          {String(index).padStart(2, '0')}
        </span>
      </motion.div>

      {/* Image */}
      <div style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative', borderRadius: '24px' }}>
        <motion.div style={{ width: '140%', height: '100%', x: innerX }}>
          <motion.img
            src={work.img}
            alt={work.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            variants={{
              initial: { scale: 1, filter: 'grayscale(100%) brightness(0.6)' },
              hover: { scale: 1.05, filter: 'grayscale(0%) brightness(1)' },
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        {/* Gradient overlay */}
        <motion.div
          variants={{
            initial: { opacity: 0 },
            hover: { opacity: 1 },
          }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(5,5,5,0.85) 0%, rgba(5,5,5,0) 60%)',
            borderRadius: '24px',
          }}
        />
      </div>

      {/* Hover overlay content */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'flex-start',
          zIndex: 10,
          pointerEvents: 'none',
          padding: '32px',
        }}
      >
        <motion.div
          variants={{
            initial: { opacity: 0, y: 20 },
            hover: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.3em', color: '#00E676', textTransform: 'uppercase', display: 'block', marginBottom: '10px' }}>
            {work.client}
          </span>
          <h3 style={{ ...SYNE, fontSize: 'clamp(24px, 3vw, 48px)', fontWeight: 800, color: '#f8f8f8', margin: '0 0 8px 0', textTransform: 'uppercase', lineHeight: 0.9 }}>
            {work.title}
          </h3>
          <p style={{ ...INTER, fontStyle: 'italic', color: 'rgba(248,248,248,0.5)', fontSize: '13px', margin: 0, letterSpacing: '0.05em' }}>
            Examine Project →
          </p>
        </motion.div>
      </motion.div>

      {/* Corner accent */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: '#00E676',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 20,
            }}
          >
            <span style={{ color: '#050505', fontSize: '16px', fontWeight: 700 }}>↗</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
