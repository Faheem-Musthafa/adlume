import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SERIF = { fontFamily: "'Playfair Display', serif" };
const MONO  = { fontFamily: "'DM Mono', monospace" };

const PROJECTS = [
  { id: 1, title: 'FORMA',  year: '2024', category: 'Branding', desc: 'A minimal identity system for a furniture collective', tags: 'Brand / Print', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&h=1000&fit=crop&q=90' },
  { id: 2, title: 'LINES',  year: '2024', category: 'Digital',  desc: 'Editorial platform redesign for contemporary art', tags: 'Web / UX', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1400&h=1000&fit=crop&q=90' },
  { id: 3, title: 'STILL',  year: '2023', category: 'Motion',   desc: 'Visual campaign exploring stillness in motion', tags: 'Film / Direction', img: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1400&h=1000&fit=crop&q=90' },
  { id: 4, title: 'DEPTH',  year: '2024', category: 'Branding', desc: 'Architectural studio identity and collateral system', tags: 'Brand / Space', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&h=1000&fit=crop&q=90' },
];


function ProjectRow({ project, index, inView, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          // Here you would navigate to project detail page
          console.log('View project:', project.title);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View ${project.title} project`}
      style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : (isEven ? '1.2fr 0.8fr' : '0.8fr 1.2fr'),
        gap: '0',
        minHeight: isMobile ? 'auto' : '520px',
        borderBottom: '1px solid #D4D0C8',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        outline: 'none',
      }}
    >
      {/* Image Side */}
      <div
        style={{
          order: isMobile ? 1 : (isEven ? 1 : 2),
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#EFEFEA',
          minHeight: isMobile ? '260px' : undefined,
        }}
      >
        <motion.img
          src={project.img}
          alt={project.title}
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        
        {/* Hover overlay with "View Project" */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.7) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <motion.div
            animate={{ y: hovered ? 0 : 20, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            style={{
              ...MONO,
              fontSize: '14px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#F8F6F1',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '10px', opacity: 0.7 }}>View Project</span>
            <motion.div
              animate={{ width: hovered ? '48px' : '24px' }}
              transition={{ duration: 0.3 }}
              style={{ height: '1px', backgroundColor: '#F8F6F1' }}
            />
            <motion.span
              animate={{ x: hovered ? [0, 4, 0] : 0 }}
              transition={{ duration: 1, repeat: hovered ? Infinity : 0, ease: 'easeInOut' }}
              style={{ fontSize: '18px' }}
            >
              →
            </motion.span>
          </motion.div>
        </motion.div>
      </div>

      {/* Content Side */}
      <div
        style={{
          order: isMobile ? 2 : (isEven ? 2 : 1),
          padding: isMobile ? '28px 24px 32px' : '64px 72px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: isEven ? '#F8F6F1' : '#EFEFEA',
          position: 'relative',
        }}
      >
        {/* Large index number background */}
        <span
          style={{
            position: 'absolute',
            top: '32px',
            right: isEven ? '48px' : 'auto',
            left: isEven ? 'auto' : '48px',
            ...SERIF,
            fontSize: '160px',
            fontWeight: 700,
            fontStyle: 'italic',
            color: 'rgba(212,208,200,0.2)',
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Meta */}
        <p style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', marginBottom: '16px' }}>
          {project.tags}
        </p>

        {/* Title */}
        <h3
          style={{
            ...SERIF,
            fontSize: 'clamp(36px, 4.5vw, 64px)',
            fontWeight: 500,
            color: '#1A1A1A',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            ...MONO,
            fontSize: '14px',
            lineHeight: 1.8,
            color: '#555',
            marginBottom: '24px',
            maxWidth: '360px',
          }}
        >
          {project.desc}
        </p>

        {/* Year */}
        <p style={{ ...MONO, fontSize: '10px', letterSpacing: '0.16em', color: '#C8C4B8', textTransform: 'uppercase' }}>
          {project.year}
        </p>

        {/* Bottom right arrow hint */}
        <motion.span
          animate={{ x: hovered ? 8 : 0, opacity: hovered ? 1 : 0.4 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            bottom: '48px',
            right: '72px',
            ...MONO,
            fontSize: '24px',
            color: '#1A1A1A',
          }}
        >
          →
        </motion.span>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const isMobile = useWindowWidth() < 768;

  return (
    <section
      id="portfolio"
      ref={ref}
      style={{
        backgroundColor: '#F8F6F1',
        borderTop: '1px solid #D4D0C8',
        overflow: 'hidden',
      }}
    >
      {/* Section Header */}
      <div style={{ padding: isMobile ? '60px 24px 40px' : '120px 72px 80px', borderBottom: '1px solid #D4D0C8' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', whiteSpace: 'nowrap' }}
          >
            04 — Portfolio
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            style={{ flex: 1, height: '1px', backgroundColor: '#D4D0C8', transformOrigin: 'left' }}
          />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            ...SERIF,
            fontSize: 'clamp(48px, 6vw, 80px)',
            fontWeight: 400,
            color: '#1A1A1A',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            maxWidth: '800px',
          }}
        >
          Selected Works
        </motion.h2>
      </div>

      {/* Project Rows */}
      {PROJECTS.map((project, index) => (
        <ProjectRow key={project.id} project={project} index={index} inView={inView} isMobile={isMobile} />
      ))}

      {/* Bottom CTA */}
      <div style={{ padding: isMobile ? '48px 24px' : '80px 72px', textAlign: 'center', borderTop: '1px solid #D4D0C8' }}>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            ...MONO,
            fontSize: '10px',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#1A1A1A',
            background: 'none',
            border: '1px solid #1A1A1A',
            padding: '16px 40px',
            borderRadius: '200px',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#1A1A1A';
            e.currentTarget.style.color = '#F8F6F1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#1A1A1A';
          }}
        >
          View All Projects →
        </motion.button>
      </div>
    </section>
  );
}
