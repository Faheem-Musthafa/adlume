import { useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useVelocity, AnimatePresence } from 'framer-motion';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

const SERVICE_DATA = {
  'webdesign': {
    title: 'DIGITAL',
    subtitle: 'Platforms',
    desc: 'Immersive web experiences and high-conversion landing pages built for extreme performance.',
    works: [
      { id: 1, title: 'AURA', client: 'Spatial', img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400&q=90' },
      { id: 2, title: 'NEXUS', client: 'E-Commerce', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=90' },
      { id: 3, title: 'VERTEX', client: 'Corporate', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1400&q=90' },
      { id: 4, title: 'FLUX UI', client: 'SaaS Funnel', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&q=90' },
      { id: 5, title: 'ECHO', client: 'Microsite', img: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=1400&q=90' },
    ]
  },
  'brand-strategy': {
    title: 'BRAND',
    subtitle: 'Strategy',
    desc: 'Positioning, naming, and identity systems designed for total market dominance.',
    works: [
      { id: 1, title: 'LUMINA', client: 'Identity', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&q=90' },
      { id: 2, title: 'OAK & IRON', client: 'Rebrand', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1400&q=90' },
      { id: 3, title: 'ALTURA', client: 'Architecture', img: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=1400&q=90' },
      { id: 4, title: 'SYNTH', client: 'Guidelines', img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1400&q=90' },
    ]
  },
  'content-creation': {
    title: 'MOTION',
    subtitle: 'Creation',
    desc: 'Narrative storytelling through motion graphics, premium film, and viral micro-content.',
    works: [
      { id: 1, title: 'STILLNESS', client: 'Brand Film', img: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1400&q=90' },
      { id: 2, title: 'VELOCITY', client: '3D Animation', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1400&q=90' },
      { id: 3, title: 'MOMENTUM', client: 'Social', img: 'https://images.unsplash.com/photo-1600508774634-4e11d34730e2?w=1400&q=90' },
      { id: 4, title: 'FRAME', client: 'Identity', img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1400&q=90' },
    ]
  },
  'seo': {
    title: 'GROWTH',
    subtitle: 'Engineering',
    desc: 'Data-driven architectures that catapult visionary brands to page one.',
    works: [
      { id: 1, title: 'SCALE', client: 'SEO Audit', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=90' },
      { id: 2, title: 'REACH', client: 'Omni-channel', img: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1400&q=90' },
      { id: 3, title: 'CONVERT', client: 'Performance', img: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=1400&q=90' },
      { id: 4, title: 'RANK', client: 'Content', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1400&q=90' },
    ]
  }
};

export default function ServiceWorks() {
  const { id } = useParams();
  const navigate = useNavigate();
  const targetRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const data = SERVICE_DATA[id] || { title: 'UNKNOWN', subtitle: 'Service', desc: '', works: [] };
  const numItems = data.works.length + 1; // +1 for the Intro slide

  const { scrollYProgress } = useScroll({ target: targetRef });
  const smoothProgress = useSpring(scrollYProgress, { mass: 0.1, stiffness: 100, damping: 20 });
  const x = useTransform(smoothProgress, [0, 1], ["0%", `-${(numItems - 1) * 85}vw`]);

  // Use a softer velocity map for more elegant skewing
  const scrollVelocity = useVelocity(smoothProgress);
  const skewVelocity = useTransform(scrollVelocity, [-1, 1], [-5, 5]);
  const skew = useSpring(skewVelocity, { mass: 0.1, stiffness: 50, damping: 10 });

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      style={{ backgroundColor: '#050505', color: '#f8f8f8', minHeight: '100vh', overflowX: 'clip', position: 'relative' }}
    >
      
      {/* Dynamic Background Text (More subdued) */}
      <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyItems: 'center', pointerEvents: 'none', zIndex: 0, opacity: 0.02 }}>
        <motion.h1 
          style={{ ...SYNE, fontSize: '30vw', fontWeight: 800, color: '#f8f8f8', margin: '0 auto', whiteSpace: 'nowrap', textTransform: 'uppercase', x: useTransform(smoothProgress, [0, 1], ["0%", "-50%"]) }}
        >
          {data.title}
        </motion.h1>
      </div>

      {/* Global Progress Bar */}
      <motion.div 
         style={{
            position: 'fixed', top: 0, left: 0, right: 0, height: '3px',
            backgroundColor: '#00E676', transformOrigin: '0%', scaleX: smoothProgress, zIndex: 200
         }}
      />

      {/* Seamless Back Nav - Matches main UI Navbar style */}
      <nav style={{ 
        position: 'fixed', top: 0, left: 0, width: '100%', 
        padding: '30px 50px', display: 'flex', justifyContent: 'space-between', 
        alignItems: 'center', zIndex: 100, mixBlendMode: 'difference' 
      }}>
        <button 
          onClick={() => navigate('/')}
          style={{ 
            background: 'transparent', border: 'none', color: '#f8f8f8', 
            ...SYNE, fontSize: '14px', fontWeight: 700, letterSpacing: '0.1em', cursor: 'pointer', transition: 'color 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.color = '#00E676'}
          onMouseLeave={(e) => e.target.style.color = '#f8f8f8'}
        >
          ADLUME™
        </button>
        <button 
          onClick={() => navigate(-1)}
          style={{ 
            background: 'transparent', border: 'none', color: '#f8f8f8', 
            ...INTER, fontSize: '11px', letterSpacing: '0.3em', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px', transition: 'gap 0.3s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.gap = '16px'}
          onMouseLeave={(e) => e.currentTarget.style.gap = '8px'}
        >
          <span style={{ width: '40px', height: '1px', background: 'currentColor' }}></span>
          BACK
        </button>
      </nav>

      <section ref={targetRef} style={{ height: `${numItems * 100}vh`, position: 'relative', zIndex: 1 }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          
          <motion.div style={{ x, display: 'flex', alignItems: 'center' }}>
            
            {/* INTRO SLIDE - SEAMLESS WITH MAIN UI */}
            <div style={{ 
              width: '100vw', height: '100vh', flexShrink: 0, 
              display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 8vw',
              position: 'relative'
            }}>
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{ 
                  display: 'inline-flex', alignItems: 'center', gap: '8px', 
                  padding: '6px 14px', borderRadius: '100px', 
                  border: '1px solid rgba(255,255,255,0.1)', marginBottom: '32px', width: 'fit-content'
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
                  ...SYNE, fontSize: '12vw', fontWeight: 800, lineHeight: 0.85, 
                  margin: 0, textTransform: 'uppercase', letterSpacing: '-0.02em',
                  display: 'flex', flexDirection: 'column'
                }}
              >
                <span style={{ overflow: 'hidden', display: 'inline-block' }}>
                   <motion.span initial={{ y: '100%' }} whileInView={{ y: '0%' }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} style={{ display: 'inline-block' }}>
                     {data.title}
                   </motion.span>
                </span>
                <span style={{ overflow: 'hidden', display: 'inline-block' }}>
                   <motion.span initial={{ y: '100%' }} whileInView={{ y: '0%' }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} style={{ display: 'inline-block', color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.2)' }}>
                     {data.subtitle}
                   </motion.span>
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.6 }}
                transition={{ duration: 1, delay: 0.5 }}
                style={{ ...INTER, fontSize: '16px', maxWidth: '400px', marginTop: '40px', lineHeight: 1.6 }}
              >
                {data.desc}
              </motion.p>
            </div>

            {/* WORKS MASONRY TRACK */}
            <div style={{ display: 'flex', gap: '15vw', paddingRight: '40vw', alignItems: 'center' }}>
              {data.works.map((work, index) => (
                <ProjectCard key={work.id} work={work} index={index + 1} />
              ))}
            </div>

            {/* EXIT SLIDE */}
            <div style={{ width: '60vw', flexShrink: 0, paddingRight: '10vw' }}>
               <motion.div
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
               >
                 <h2 
                   onClick={() => navigate('/')}
                   style={{ ...SYNE, fontSize: '5vw', fontWeight: 800, cursor: 'pointer', transition: 'color 0.4s' }}
                   onMouseEnter={(e) => e.target.style.color = '#00E676'}
                   onMouseLeave={(e) => e.target.style.color = '#f8f8f8'}
                 >
                   BACK TO <br/> THE CORE →
                 </h2>
               </motion.div>
            </div>
          </motion.div>

        </div>
      </section>

    </motion.div>
  );
}

function ProjectCard({ work, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const innerX = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const numX = useTransform(scrollYProgress, [0, 1], ["50%", "-150%"]);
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
        width, height, minWidth: '400px', position: 'relative',
        display: 'flex', alignItems: 'center',
        justifyContent: 'center', cursor: 'pointer', y: yOffset,
        scale: cardScale, opacity: cardOpacity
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
               hover: { scale: 1.05, filter: 'grayscale(0%) brightness(1)' }
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      </div>

      <motion.div 
        style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', 
          justifyContent: 'center', alignItems: 'center',
          zIndex: 10, pointerEvents: 'none'
        }}
      >
        <motion.div
           variants={{
              initial: { opacity: 0, y: 20 },
              hover: { opacity: 1, y: 0 }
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
