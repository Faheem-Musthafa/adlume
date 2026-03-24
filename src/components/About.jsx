import { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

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
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const isMobile = useWindowWidth() < 768;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  
  // Kinetic typography translation
  const xLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);
  
  // Parallax for an abstract image
  const imgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section
      id="about"
      ref={ref}
      style={{ 
        position: 'relative',
        padding: isMobile ? '120px 0' : '200px 0', 
        backgroundColor: '#f8f8f8', // High-end color inversion from the dark hero
        color: '#050505',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Massive Kinetic Typography Background */}
      <div style={{ position: 'relative', width: '100%', whiteSpace: 'nowrap', display: 'flex', flexDirection: 'column', gap: '2vw', marginBottom: '100px', pointerEvents: 'none' }}>
        <motion.h2 style={{ ...SYNE, fontSize: 'clamp(80px, 15vw, 300px)', fontWeight: 800, textTransform: 'uppercase', lineHeight: 0.8, color: 'transparent', WebkitTextStroke: '2px rgba(5,5,5,0.1)', x: xLeft, margin: 0 }}>
          NOT YOUR AVERAGE
        </motion.h2>
        <motion.h2 style={{ ...SYNE, fontSize: 'clamp(80px, 15vw, 300px)', fontWeight: 800, textTransform: 'uppercase', lineHeight: 0.8, color: '#050505', x: xRight, margin: 0 }}>
          CREATIVE AGENCY
        </motion.h2>
      </div>

      <div style={{ maxWidth: '1600px', width: '100%', margin: '0 auto', padding: isMobile ? '0 24px' : '0 8vw', display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '80px', position: 'relative', zIndex: 10 }}>
        
        {/* Left Column: Abstract Parallax Image */}
        <div style={{ flex: 1, position: 'relative', height: isMobile ? '60vh' : '90vh', overflow: 'hidden', backgroundColor: '#e0e0e0' }}>
           <motion.img 
             src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=90&w=1400&auto=format&fit=crop"
             alt="Creative Studio Abstract"
             style={{ width: '100%', height: '140%', objectFit: 'cover', filter: 'grayscale(100%)', y: imgY }}
           />
           {/* Brutalist geometric overlay */}
           <div style={{ position: 'absolute', top: '40px', left: '-40px', width: '200px', height: '2px', backgroundColor: '#00E676' }}></div>
        </div>

        {/* Right Column: Editorial Text & Brutalist Stats */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
           
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={inView ? { opacity: 1, y: 0 } : {}}
             transition={{ duration: 0.8, delay: 0.2 }}
           >
              <h3 style={{ ...SYNE, fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '40px' }}>
                We engineer growth through <strong>subtraction.</strong> We build identities that disrupt and narratives that dominate.
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '40px', marginBottom: '80px' }}>
                <p style={{ ...INTER, fontSize: '15px', lineHeight: 1.8, color: '#555', letterSpacing: '0.02em', margin: 0 }}>
                  Founded on a simple thesis: impact comes from removing the unnecessary. We discard what doesn’t earn its place. Form follows function, but aesthetics govern emotional resonance.
                </p>
                <p style={{ ...INTER, fontSize: '15px', lineHeight: 1.8, color: '#555', letterSpacing: '0.02em', margin: 0 }}>
                  We don't settle for templates or industry standards. We challenge assumptions, creating elegant, high-performance systems designed to scale visionary brands globally.
                </p>
              </div>
           </motion.div>

           {/* Stats section completely stripped of borders and boxes */}
           <motion.div
             initial={{ opacity: 0 }}
             animate={inView ? { opacity: 1 } : {}}
             transition={{ duration: 0.8, delay: 0.4 }}
             style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '40px', borderTop: '2px solid #050505', paddingTop: '40px' }}
           >
              <StatCounter inView={inView} end={10} suffix="+" label="Years Active" />
              <StatCounter inView={inView} end={150} suffix="+" label="Campaigns Built" />
              <StatCounter inView={inView} end={40} suffix="+" label="Global Partners" />
           </motion.div>

        </div>
      </div>
    </section>
  );
}

function StatCounter({ inView, end, suffix, label }) {
  const count = useCounter(end, 2500, inView);

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <p style={{ ...SYNE, fontSize: 'clamp(60px, 6vw, 100px)', fontWeight: 800, color: '#050505', lineHeight: 0.9, letterSpacing: '-0.04em', margin: '0 0 16px 0' }}>
        {count}<span style={{ color: '#00E676' }}>{suffix}</span>
      </p>
      <p style={{ ...INTER, fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888', fontWeight: 600, margin: 0 }}>
        {label}
      </p>
    </div>
  );
}
