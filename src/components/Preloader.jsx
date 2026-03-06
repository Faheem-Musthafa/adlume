import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SERIF = { fontFamily: "'Playfair Display', serif" };
const MONO = { fontFamily: "'DM Mono', monospace" };

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Simulate loading counter
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    // Hide preloader after animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#F8F6F1',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
          }}
        >
          {/* Logo/Brand Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              ...MONO,
              fontSize: '10px',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#1A1A1A',
              marginBottom: '48px',
            }}
          >
            ADLUME
          </motion.div>

          {/* Loading Bar */}
          <div
            style={{
              width: '200px',
              height: '1px',
              backgroundColor: '#D4D0C8',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: Math.min(count, 100) / 100 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: '#1A1A1A',
                transformOrigin: 'left',
              }}
            />
          </div>

          {/* Counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            style={{
              ...MONO,
              fontSize: '10px',
              letterSpacing: '0.18em',
              color: '#C8C4B8',
              marginTop: '20px',
            }}
          >
            {Math.min(count, 100).toString().padStart(3, '0')}%
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            style={{
              ...SERIF,
              fontSize: '18px',
              fontStyle: 'italic',
              color: '#C8C4B8',
              position: 'absolute',
              bottom: '64px',
            }}
          >
            Where Simplicity Meets Genius
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
