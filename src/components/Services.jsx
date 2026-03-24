import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useWindowWidth from '../hooks/useWindowWidth';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

const SERVICES = [
  { 
    id: 'brand-strategy',
    num: '01', 
    name: 'Brand Strategy',   
    desc: 'Identity systems built for market dominance',
    fullDesc: 'We architect brand foundations that disrupt. Through strategic positioning, audience research, and visual systems, we create coherent narratives that capture entire market shares.',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop'
  },
  { 
    id: 'webdesign',
    num: '02', 
    name: 'Digital Platforms',    
    desc: 'Experiences that engage, convert, and scale',
    fullDesc: 'We design digital marketing architectures that marry data and emotion. From high-conversion SaaS landing pages to fully immersive WebGL omni-channel funnels.',
    img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop'
  },
  { 
    id: 'content-creation',
    num: '03', 
    name: 'Motion Content',    
    desc: 'Narrative told through compelling media',
    fullDesc: 'From viral micro-content to premium cinematic brand films, we use storytelling and advanced 3D motion graphics to create deep emotional resonance with your audience.',
    img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop'
  },
  { 
    id: 'seo',
    num: '04', 
    name: 'Growth & SEO',      
    desc: 'Flawless execution of organic reach',
    fullDesc: 'We build robust, scalable growth architectures. Utilizing incredibly fast modern stacks and surgical keyword targeting, our SEO engineering brings visionary brands to page one.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop'
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const isMobile = useWindowWidth() < 768;

  return (
    <section
      id="services"
      ref={ref}
      style={{ 
        padding: isMobile ? '120px 0' : '200px 0', 
        backgroundColor: '#050505', 
        color: '#f8f8f8',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ padding: isMobile ? '0 24px' : '0 8vw', marginBottom: '100px' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '24px' }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
          <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
            Expertise
          </span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ ...SYNE, fontSize: 'clamp(50px, 8vw, 120px)', fontWeight: 800, color: '#f8f8f8', lineHeight: 0.9, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase' }}
        >
          Disciplines of <br/> <span style={{ color: 'transparent', WebkitTextStroke: '2px rgba(255,255,255,0.4)' }}>Influence</span>
        </motion.h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        {SERVICES.map((service, index) => (
          <ServiceRow key={service.num} service={service} index={index} isMobile={isMobile} />
        ))}
      </div>
    </section>
  );
}

function ServiceRow({ service, index, isMobile }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/services/${service.id}`)}
      style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        borderBottom: index === 3 ? '1px solid rgba(255,255,255,0.1)' : 'none',
        padding: isMobile ? '40px 24px' : '60px 8vw',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: hovered ? '#111111' : 'transparent',
        transition: 'background-color 0.4s ease'
      }}
    >
      {/* Background slide color block on hover */}
      <motion.div 
        animate={{ height: hovered ? '100%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', backgroundColor: '#00E676', zIndex: 0, opacity: 0.05 }}
      />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '20px' : '0' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
            <span style={{ ...INTER, fontSize: '14px', letterSpacing: '0.2em', color: hovered ? '#00E676' : '#555', transition: 'color 0.3s ease' }}>
              [{service.num}]
            </span>
            <motion.h3 
              animate={{ x: hovered && !isMobile ? 20 : 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ ...SYNE, fontSize: 'clamp(40px, 6vw, 100px)', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '-0.02em', color: hovered ? '#f8f8f8' : 'rgba(255,255,255,0.8)' }}
            >
              {service.name}
            </motion.h3>
         </div>

         <motion.div 
           animate={{ rotate: hovered ? -45 : 0, scale: hovered ? 1.2 : 1 }}
           transition={{ duration: 0.4 }}
         >
            <span style={{ fontSize: '32px', color: hovered ? '#00E676' : '#555' }}>→</span>
         </motion.div>
      </div>

      <AnimatePresence>
        {hovered && !isMobile && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -20 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'relative', zIndex: 1, marginTop: '40px', display: 'flex', gap: '60px', alignItems: 'center' }}
          >
             <div style={{ width: '30%', height: '200px', overflow: 'hidden', borderRadius: '16px' }}>
               <motion.img 
                  src={service.img} 
                  alt={service.name} 
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6 }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(50%)' }}
               />
             </div>
             <div style={{ flex: 1, paddingRight: '8vw' }}>
               <p style={{ ...SYNE, fontSize: '24px', fontWeight: 300, color: '#f8f8f8', marginBottom: '16px' }}>{service.desc}</p>
               <p style={{ ...INTER, fontSize: '15px', color: '#888888', lineHeight: 1.8, maxWidth: '600px' }}>{service.fullDesc}</p>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
