import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

const PROJECTS = [
  { id: 1, title: 'FORMA',  year: '2024', category: 'Campaign', desc: 'A global product launch and influencer campaign', tags: 'Campaign / Social', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&h=1000&fit=crop&q=90' },
  { id: 2, title: 'LINES',  year: '2024', category: 'Digital',  desc: 'High-conversion growth funnel and editorial platform', tags: 'Web / Growth', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1400&h=1000&fit=crop&q=90' },
  { id: 3, title: 'STILL',  year: '2023', category: 'Motion',   desc: 'Award-winning narrative TVC and digital video ad', tags: 'Film / Ads', img: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1400&h=1000&fit=crop&q=90' },
  { id: 4, title: 'DEPTH',  year: '2024', category: 'Branding', desc: 'Complete brand positioning and visual identity overhaul', tags: 'Brand / Strategy', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&h=1000&fit=crop&q=90' },
];

function ProjectCard({ project, index, inView, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : (isEven ? 'row' : 'row-reverse'),
        gap: isMobile ? '32px' : '80px',
        alignItems: 'center',
        padding: isMobile ? '40px 0' : '80px 0',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        cursor: 'pointer',
        position: 'relative'
      }}
    >
      {/* Background glow pulse on hover */}
      <motion.div 
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60%',
          height: '60%',
          background: 'radial-gradient(circle, rgba(0,230,118,0.1) 0%, rgba(0,0,0,0) 60%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      {/* Image Container */}
      <div 
        style={{ 
          flex: 1.2, 
          position: 'relative', 
          overflow: 'hidden', 
          borderRadius: '24px', 
          aspectRatio: '16/10',
          boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.6)' : 'none',
          transition: 'box-shadow 0.6s ease',
          zIndex: 1
        }}
      >
        <motion.img
          src={project.img}
          alt={project.title}
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(5,5,5,0.8) 0%, rgba(5,5,5,0) 100%)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '40px'
          }}
        >
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: hovered ? 0 : 20, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
          >
            <span style={{ ...INTER, fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#00E676', fontWeight: 600 }}>Explore Project</span>
            <span style={{ color: '#f8f8f8' }}>→</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Text Container */}
      <div style={{ flex: 1, zIndex: 1, display: 'flex', flexDirection: 'column', gap: '24px', padding: isMobile ? '0 24px' : '0' }}>
        <p style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
          {String(index + 1).padStart(2, '0')} — {project.tags}
        </p>
        
        <h3 style={{ ...SYNE, fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 500, color: hovered ? '#f8f8f8' : 'rgba(248, 248, 248, 0.9)', lineHeight: 1, letterSpacing: '-0.02em', transition: 'color 0.4s ease' }}>
          {project.title}
        </h3>
        
        <p style={{ ...INTER, fontSize: '16px', lineHeight: 1.8, color: '#888888', maxWidth: '480px' }}>
          {project.desc}
        </p>

        <p style={{ ...INTER, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(248, 248, 248, 0.5)' }}>
          {project.year}
        </p>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const isMobile = useWindowWidth() < 768;

  return (
    <section
      id="portfolio"
      ref={ref}
      style={{
        backgroundColor: '#050505',
        padding: isMobile ? '80px 0' : '160px 0',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      <div style={{ maxWidth: '1400px', width: '100%', padding: '0 48px' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '100px', textAlign: 'center' }}>
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={inView ? { opacity: 1, scale: 1 } : {}}
             transition={{ duration: 0.5 }}
             style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(10px)', marginBottom: '24px' }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
            <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
              Featured Campaigns
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ ...SYNE, fontSize: 'clamp(44px, 6vw, 80px)', fontWeight: 400, color: '#f8f8f8', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: '800px' }}
          >
            Our signatures of <br/> <span style={{ fontStyle: 'italic', WebkitTextStroke: '1px rgba(255,255,255,0.4)', color: 'transparent' }}>market disruption.</span>
          </motion.h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} inView={inView} isMobile={isMobile} />
          ))}
        </div>

        <div style={{ marginTop: '100px', display: 'flex', justifyContent: 'center' }}>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 230, 118, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            style={{
               background: 'rgba(255,255,255,0.05)',
               color: '#f8f8f8',
               border: '1px solid rgba(255,255,255,0.2)',
               padding: '16px 40px',
               borderRadius: '100px',
               fontFamily: "'Syne', sans-serif",
               fontSize: '11px',
               fontWeight: 600,
               letterSpacing: '0.15em',
               textTransform: 'uppercase',
               cursor: 'pointer',
               display: 'flex',
               alignItems: 'center',
               gap: '12px',
               transition: 'background 0.3s',
               backdropFilter: 'blur(10px)'
             }}
          >
            View All Campaigns
            <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
