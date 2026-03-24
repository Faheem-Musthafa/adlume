import { useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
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

  useEffect(() => {
    window.scrollTo(0, 0);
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
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', opacity: 0.03 }}>
            <h1 style={{ ...SYNE, fontSize: '38vw', fontWeight: 800, margin: 0, textTransform: 'uppercase' }}>
              {service.detailTitle}
            </h1>
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '100px',
                border: '1px solid rgba(255,255,255,0.1)',
                marginBottom: '24px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
              <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
                Portfolio
              </span>
            </div>

            <h1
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
            </h1>

            <p style={{ ...INTER, fontSize: '16px', lineHeight: 1.8, color: '#9a9a9a', maxWidth: '34rem', margin: 0 }}>
              {service.detailDesc}
            </p>
          </div>
        </section>

        <section style={{ padding: '0 24px 40px', display: 'grid', gap: '24px' }}>
          {service.works.map((work, index) => (
            <MobileProjectCard key={`${work.title}-${index}`} work={work} index={index + 1} />
          ))}
        </section>

        <div style={{ padding: '0 24px 80px' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              ...SYNE,
              width: '100%',
              padding: '20px 24px',
              borderRadius: '24px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#f8f8f8',
              fontSize: '14px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Back To The Core
          </button>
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
      <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 0, opacity: 0.02 }}>
        <motion.h1
          style={{ ...SYNE, fontSize: '30vw', fontWeight: 800, color: '#f8f8f8', margin: '0 auto', whiteSpace: 'nowrap', textTransform: 'uppercase', x: backgroundX }}
        >
          {service.detailTitle}
        </motion.h1>
      </div>

      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          backgroundColor: '#00E676',
          transformOrigin: '0%',
          scaleX: smoothProgress,
          zIndex: 200,
        }}
      />

      <TopBar brandLabel={content.footer.brand} navigate={navigate} />

      <section ref={targetRef} style={{ height: `${numItems * 100}vh`, position: 'relative', zIndex: 1 }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <motion.div style={{ x, display: 'flex', alignItems: 'center' }}>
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
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 14px',
                  borderRadius: '100px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  marginBottom: '32px',
                  width: 'fit-content',
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
                <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
                  Portfolio
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  ...SYNE,
                  fontSize: '12vw',
                  fontWeight: 800,
                  lineHeight: 0.85,
                  margin: 0,
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <span style={{ overflow: 'hidden', display: 'inline-block' }}>
                  <motion.span initial={{ y: '100%' }} whileInView={{ y: '0%' }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} style={{ display: 'inline-block' }}>
                    {service.detailTitle}
                  </motion.span>
                </span>
                <span style={{ overflow: 'hidden', display: 'inline-block' }}>
                  <motion.span initial={{ y: '100%' }} whileInView={{ y: '0%' }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} style={{ display: 'inline-block', color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.2)' }}>
                    {service.detailSubtitle}
                  </motion.span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.6 }}
                transition={{ duration: 1, delay: 0.5 }}
                style={{ ...INTER, fontSize: '16px', maxWidth: '400px', marginTop: '40px', lineHeight: 1.6 }}
              >
                {service.detailDesc}
              </motion.p>
            </div>

            <div style={{ display: 'flex', gap: '15vw', paddingRight: '40vw', alignItems: 'center' }}>
              {service.works.map((work, index) => (
                <ProjectCard key={`${work.title}-${index}`} work={work} index={index + 1} />
              ))}
            </div>

            <div style={{ width: '60vw', flexShrink: 0, paddingRight: '10vw' }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2
                  onClick={() => navigate('/')}
                  style={{ ...SYNE, fontSize: '5vw', fontWeight: 800, cursor: 'pointer', transition: 'color 0.4s' }}
                  onMouseEnter={(event) => { event.target.style.color = '#00E676'; }}
                  onMouseLeave={(event) => { event.target.style.color = '#f8f8f8'; }}
                >
                  BACK TO <br /> THE CORE →
                </h2>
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
        onMouseEnter={(event) => { event.target.style.color = '#00E676'; }}
        onMouseLeave={(event) => { event.target.style.color = '#f8f8f8'; }}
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
        onMouseEnter={(event) => { event.currentTarget.style.gap = '16px'; }}
        onMouseLeave={(event) => { event.currentTarget.style.gap = '8px'; }}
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const innerX = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);
  const numX = useTransform(scrollYProgress, [0, 1], ['50%', '-150%']);
  const cardScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 1, 0.4]);

  const isEven = index % 2 === 0;
  const yOffset = isEven ? '-10vh' : '10vh';
  const width = isEven ? '40vw' : '55vw';
  const height = isEven ? '70vh' : '50vh';

  return (
    <motion.div
      ref={ref}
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
      <motion.div style={{ position: 'absolute', top: '-10%', left: '-10%', zIndex: -1, x: numX, mixBlendMode: 'difference' }}>
        <span style={{ ...SYNE, fontSize: '15vw', fontStyle: 'italic', fontWeight: 600, color: 'transparent', WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>
          {String(index).padStart(2, '0')}
        </span>
      </motion.div>

      <div style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative', borderRadius: '24px' }}>
        <motion.div style={{ width: '140%', height: '100%', x: innerX }}>
          <motion.img
            src={work.img}
            alt={work.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            variants={{
              initial: { scale: 1, filter: 'grayscale(100%) brightness(0.7)' },
              hover: { scale: 1.05, filter: 'grayscale(0%) brightness(1)' },
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      </div>

      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <motion.div
          variants={{
            initial: { opacity: 0, y: 20 },
            hover: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mixBlendMode: 'difference' }}
        >
          <span style={{ ...INTER, fontSize: '11px', letterSpacing: '0.4em', color: '#f8f8f8', textTransform: 'uppercase', marginBottom: '20px' }}>{work.client}</span>
          <h3 style={{ ...SYNE, fontSize: '5vw', fontWeight: 800, color: '#f8f8f8', margin: 0, textTransform: 'uppercase', lineHeight: 0.9 }}>{work.title}</h3>
          <p style={{ ...SYNE, fontStyle: 'italic', color: '#f8f8f8', fontSize: '20px', marginTop: '20px' }}>Examine Project</p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
