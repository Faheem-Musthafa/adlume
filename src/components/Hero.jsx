import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

export default function Hero() {
  const ref = useRef(null);
  const isMobile = useWindowWidth() < 768;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Deep parallax logic
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      id="hero" 
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: isMobile ? '0 24px' : '0 8vw',
        overflow: 'hidden',
        backgroundColor: '#050505'
      }}
    >
      {/* Deep, gritty cinematic image background */}
      <motion.div 
        style={{
          position: 'absolute', inset: 0, y: yBg, zIndex: 0
        }}
      >
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(5,5,5,0.6)', zIndex: 1 }} />
        <img 
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=90&w=2564&auto=format&fit=crop" 
          alt="Creative Abstract" 
          style={{ width: '100%', height: '120%', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.1)' }}
        />
      </motion.div>

      {/* Main Massive Content */}
      <motion.div 
        style={{ zIndex: 10, y: yText, opacity, pointerEvents: 'none' }}
      >
         <motion.div
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
           style={{
             ...INTER,
             fontSize: '12px',
             fontWeight: 600,
             letterSpacing: '0.4em',
             color: '#00E676',
             textTransform: 'uppercase',
             marginBottom: '3vw',
             display: 'flex',
             alignItems: 'center',
             gap: '16px'
           }}
         >
           Adlume Creative Agency
         </motion.div>

         <div style={{ pointerEvents: 'auto', mixBlendMode: 'difference' }}>
            <motion.h1 
              initial={{ opacity: 0, y: 100, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ ...SYNE, fontSize: 'clamp(60px, 12vw, 240px)', fontWeight: 800, color: '#f8f8f8', lineHeight: 0.85, margin: 0, textTransform: 'uppercase', letterSpacing: '-0.03em' }}
            >
              Digital
            </motion.h1>
            <motion.h1 
              initial={{ opacity: 0, y: 100, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ ...SYNE, fontSize: 'clamp(60px, 12vw, 240px)', fontWeight: 800, color: 'transparent', WebkitTextStroke: isMobile ? '1px rgba(248, 248, 248, 0.6)' : '3px rgba(248, 248, 248, 0.6)', lineHeight: 0.85, margin: 0, textTransform: 'uppercase', paddingLeft: isMobile ? '0' : '15vw' }}
            >
              Experience
            </motion.h1>
            <motion.h1 
              initial={{ opacity: 0, y: 100, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ ...SYNE, fontSize: 'clamp(60px, 12vw, 240px)', fontWeight: 800, color: '#f8f8f8', lineHeight: 0.85, margin: 0, textTransform: 'uppercase', letterSpacing: '-0.03em' }}
            >
              Architecture
            </motion.h1>
         </div>
      </motion.div>

      {/* Floating Interactive Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 1, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          bottom: isMobile ? '40px' : '8vw',
          right: isMobile ? '24px' : '8vw',
          zIndex: 20
        }}
      >
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
           style={{ width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', cursor: 'pointer' }}
           onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
            <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none"></path>
            <text fill="#888">
              <textPath href="#circlePath" startOffset="0" style={{ ...SYNE, fontSize: '10px', textTransform: 'uppercase' }}>
                • Explore Our Featured Campaigns
              </textPath>
            </text>
          </svg>
          <div style={{ width: '8px', height: '8px', backgroundColor: '#00E676', borderRadius: '50%' }}></div>
        </motion.div>
      </motion.div>
    </section>
  );
}
