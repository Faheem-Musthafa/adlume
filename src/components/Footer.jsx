import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';
import { useCmsSite } from '../context/useCmsSite';
import { FaInstagram, FaLinkedinIn, FaXTwitter, FaFacebookF } from "react-icons/fa6";

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER  = { fontFamily: "'Inter', sans-serif" };

const getSocialIcon = (iconName) => {
  const icons = {
    instagram: FaInstagram,
    x: FaXTwitter,
    facebook: FaFacebookF,
    linkedin: FaLinkedinIn,
  };
  return icons[iconName?.toLowerCase()] || null;
};

export default function Footer() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const isMobile = useWindowWidth() < 768;
  const { content } = useCmsSite();
  const footer = content.footer;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      id="footer"
      ref={ref}
      style={{ 
        padding: isMobile ? '80px 24px 40px' : '120px 48px 60px', 
        backgroundColor: '#050505', 
        borderTop: '1px solid rgba(255,255,255,0.05)', 
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      {/* Background Ambient Glow */}
      <motion.div 
        animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-20%',
          right: '10%',
          width: '40vw',
          height: '40vw',
          background: 'radial-gradient(circle, rgba(0,230,118,0.08) 0%, rgba(5,5,5,0) 70%)',
          filter: 'blur(80px)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      <div style={{ maxWidth: '1200px', width: '100%', zIndex: 1, position: 'relative' }}>
        
        {/* Top section: Massive Type & Call to Action */}
        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'flex-end', marginBottom: '80px', gap: '48px' }}>
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p style={{ ...SYNE, fontSize: 'clamp(48px, 8vw, 100px)', fontWeight: 400, color: '#f8f8f8', lineHeight: 1, letterSpacing: '-0.03em' }}>
              {footer.line1}
            </p>
            <p style={{ ...SYNE, fontSize: 'clamp(48px, 8vw, 100px)', fontWeight: 300, fontStyle: 'italic', color: '#00E676', lineHeight: 1, letterSpacing: '-0.03em' }}>
              {footer.line2}
            </p>
          </motion.div>

          {/* Back to top massive button */}
          <motion.button
             initial={{ opacity: 0, scale: 0.8 }}
             animate={inView ? { opacity: 1, scale: 1 } : {}}
             transition={{ duration: 0.6, delay: 0.2 }}
             whileHover={{ scale: 1.1, backgroundColor: '#00E676', color: '#050505', border: '1px solid transparent' }}
             whileTap={{ scale: 0.95 }}
             onClick={scrollToTop}
             style={{
               width: isMobile ? '80px' : '120px',
               height: isMobile ? '80px' : '120px',
               borderRadius: '50%',
               border: '1px solid rgba(255,255,255,0.2)',
               backgroundColor: 'rgba(255,255,255,0.02)',
               color: '#f8f8f8',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               cursor: 'pointer',
               transition: 'background-color 0.4s, color 0.4s, border 0.4s',
               backdropFilter: 'blur(10px)'
             }}
          >
             <motion.span animate={{ y: [-4, 0, -4] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} style={{ ...INTER, fontSize: isMobile ? '24px' : '32px' }}>
               ↑
             </motion.span>
          </motion.button>

        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', transformOrigin: 'left', marginBottom: '48px' }}
        />

        {/* Bottom utility row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', gap: '32px' }}
        >
          {/* Brand Mark */}
          <div style={{ ...SYNE, fontSize: '24px', fontWeight: 600, color: '#f8f8f8', letterSpacing: '0.05em' }}>
            {footer.brand}<span style={{ color: '#00E676' }}>.</span>
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            {footer.socialLinks.map(({ label, href, icon }) => {
              const IconComponent = getSocialIcon(icon);
              return (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ color: '#00E676', y: -2 }}
                  target={href.startsWith('#') ? undefined : '_blank'}
                  rel={href.startsWith('#') ? undefined : 'noreferrer'}
                  style={{ 
                    color: '#888888', 
                    textDecoration: 'none', 
                    transition: 'color 0.3s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {IconComponent ? <IconComponent size={22} /> : label}
                </motion.a>
              );
            })}
          </div>

          <p style={{ ...INTER, fontSize: '11px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase' }}>
            © {new Date().getFullYear()} {footer.copyrightName}. <br /> All rights reserved.
          </p>
        </motion.div>

      </div>
    </footer>
  );
}
