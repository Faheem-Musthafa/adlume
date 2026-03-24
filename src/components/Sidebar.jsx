import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import useWindowWidth from '../hooks/useWindowWidth';

const NAV = [
  { id: 'hero',         label: 'Home',        number: '01' },
  { id: 'about',        label: 'About',       number: '02' },
  { id: 'services',     label: 'Services',    number: '03' },
  { id: 'portfolio',    label: 'Portfolio',   number: '04' },
  { id: 'testimonials', label: 'Testimonial', number: '05' },
  { id: 'contact',      label: 'Contact',     number: '06' },
];

const MONO = { fontFamily: "'Inter', sans-serif" };

function HamburgerIcon({ open }) {
  return (
    <div style={{ width: '20px', height: '14px', position: 'relative', cursor: 'pointer' }}>
      <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }} transition={{ duration: 0.25 }}
        style={{ display: 'block', position: 'absolute', top: 0, left: 0, right: 0, height: '1px', backgroundColor: '#f8f8f8', transformOrigin: 'center' }} />
      <motion.span animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.2 }}
        style={{ display: 'block', position: 'absolute', top: '6px', left: 0, right: 0, height: '1px', backgroundColor: '#f8f8f8' }} />
      <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }} transition={{ duration: 0.25 }}
        style={{ display: 'block', position: 'absolute', top: '12px', left: 0, right: 0, height: '1px', backgroundColor: '#f8f8f8', transformOrigin: 'center' }} />
    </div>
  );
}

export default function Sidebar({ activeSection }) {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const width = useWindowWidth();
  const isMobile = width < 768;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (isMobile) setMobileOpen(false);
  };

  const activeIndex = NAV.findIndex((n) => n.id === activeSection);

  // ── Mobile: hamburger button + slide-in drawer ──
  if (isMobile) {
    return (
      <>
        {/* Topbar */}
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: '56px',
          backgroundColor: '#050505', borderBottom: '1px solid #333333',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 24px', zIndex: 200,
        }}>
          <button onClick={() => scrollTo('hero')} style={{ ...MONO, fontSize: '11px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#f8f8f8', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            ADLUME
          </button>
          <button onClick={() => setMobileOpen(o => !o)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }} aria-label="Toggle menu">
            <HamburgerIcon open={mobileOpen} />
          </button>
        </div>

        {/* Overlay backdrop */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(248, 248, 248,0.4)', zIndex: 210 }}
            />
          )}
        </AnimatePresence>

        {/* Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 36 }}
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0, width: '260px',
                backgroundColor: '#050505', borderLeft: '1px solid #333333',
                zIndex: 220, display: 'flex', flexDirection: 'column', padding: '56px 28px 40px',
              }}
            >
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '4px' }}>
                {NAV.map(({ id, label, number }) => {
                  const isActive = activeSection === id;
                  return (
                    <button key={id} onClick={() => scrollTo(id)} style={{
                      ...MONO, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      height: '52px', padding: '0 8px', background: 'none', border: 'none',
                      cursor: 'pointer', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase',
                      color: isActive ? '#f8f8f8' : '#888888', borderBottom: '1px solid #F0EDE8',
                    }}>
                      <span>{label}</span>
                      <span style={{ fontSize: '9px', color: '#333333' }}>{number}</span>
                    </button>
                  );
                })}
              </div>
              <button onClick={() => scrollTo('contact')} style={{
                ...MONO, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
                color: '#f8f8f8', background: 'none', border: 'none', borderBottom: '1px solid #f8f8f8',
                paddingBottom: '2px', cursor: 'pointer', alignSelf: 'flex-start',
              }}>
                Say Hello →
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </>
    );
  }

  // ── Desktop sidebar ──
  return (
    <aside
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        bottom: 0,
        width: '220px',
        display: 'flex',
        flexDirection: 'column',
        padding: '40px 28px',
        borderRight: '1px solid #333333',
        backgroundColor: '#050505',
        zIndex: 100,
        boxShadow: '4px 0 12px rgba(248, 248, 248,0.03)',
      }}
    >
      {/* Logo */}
      <motion.button
        onClick={() => scrollTo('hero')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
        style={{
          ...MONO,
          fontSize: '10px',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: '#f8f8f8',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          padding: 0,
          marginBottom: '64px',
        }}
      >
        ADLUME
      </motion.button>

      {/* Nav rail */}
      <nav style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column' }}>
        {/* Sliding dot indicator */}
        <motion.div
          animate={{ y: activeIndex * 38 + 11 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            backgroundColor: '#f8f8f8',
            pointerEvents: 'none',
          }}
        />

        {NAV.map(({ id, label, number }, i) => {
          const isActive = activeSection === id;
          const isHovered = hoveredItem === id;
          
          return (
            <motion.button
              key={id}
              onClick={() => scrollTo(id)}
              onMouseEnter={() => setHoveredItem(id)}
              onMouseLeave={() => setHoveredItem(null)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              style={{
                ...MONO,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '38px',
                paddingLeft: '18px',
                paddingRight: '8px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: isActive ? '#f8f8f8' : '#888888',
                transition: 'color 0.25s ease',
                position: 'relative',
              }}
            >
              <span>{label}</span>
              
              {/* Number indicator on hover */}
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -8 }}
                transition={{ duration: 0.2 }}
                style={{
                  fontSize: '8px',
                  color: '#888888',
                  letterSpacing: '0.1em',
                }}
              >
                {number}
              </motion.span>
            </motion.button>
          );
        })}
      </nav>

      {/* Say Hello */}
      <motion.button
        onClick={() => scrollTo('contact')}
        whileHover={{ scale: 1.02, x: 4 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        style={{
          ...MONO,
          fontSize: '10px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#f8f8f8',
          background: 'none',
          border: 'none',
          borderBottom: '1px solid #f8f8f8',
          paddingBottom: '2px',
          cursor: 'pointer',
          alignSelf: 'flex-start',
        }}
      >
        Say Hello →
      </motion.button>
    </aside>
  );
}
