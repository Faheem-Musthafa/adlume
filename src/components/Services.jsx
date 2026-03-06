import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';

const SERIF = { fontFamily: "'Playfair Display', serif" };
const MONO  = { fontFamily: "'DM Mono', monospace" };

const SERVICES = [
  { 
    num: '01', 
    name: 'Brand Strategy',   
    desc: 'Identity systems built for longevity',
    fullDesc: 'We develop brand foundations that endure. Through strategic positioning, verbal identity, and visual systems, we create coherent brand narratives that stand the test of time.',
    deliverables: [
      'Brand positioning & strategy',
      'Naming & verbal identity',
      'Visual identity systems',
      'Brand guidelines',
      'Messaging architecture',
      'Competitive analysis',
    ],
    process: 'Discovery → Research → Strategy → Development → Guidelines',
    works: [
      { title: 'Meridian Trust', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=90', year: '2024' },
      { title: 'FORMA Collective', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=600&fit=crop&q=90', year: '2024' },
      { title: 'Ledge Capital', img: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=800&h=600&fit=crop&q=90', year: '2023' },
    ]
  },
  { 
    num: '02', 
    name: 'Visual Design',    
    desc: 'Editorial-grade visual communication',
    fullDesc: 'From print to digital, we craft visual systems that communicate with clarity and intention. Every element is deliberate, every composition purposeful.',
    deliverables: [
      'Editorial design',
      'Packaging systems',
      'Environmental graphics',
      'Print collateral',
      'Typography systems',
      'Custom iconography',
    ],
    process: 'Brief → Concept → Design → Refinement → Production',
    works: [
      { title: 'Folio Press', img: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=800&h=600&fit=crop&q=90', year: '2024' },
      { title: 'Archive Magazine', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&h=600&fit=crop&q=90', year: '2023' },
      { title: 'Solstice Goods', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop&q=90', year: '2024' },
    ]
  },
  { 
    num: '03', 
    name: 'Web & Digital',    
    desc: 'Experiences that convert and endure',
    fullDesc: 'We design and build digital products that marry form and function. From responsive websites to complex applications, we prioritize performance, accessibility, and timeless design.',
    deliverables: [
      'Website design & development',
      'Digital product design',
      'UX/UI systems',
      'Responsive frameworks',
      'Interactive prototypes',
      'CMS integration',
    ],
    process: 'Strategy → Architecture → Design → Development → Launch',
    works: [
      { title: 'Axis Platform', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=90', year: '2024' },
      { title: 'Studio Archive', img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop&q=90', year: '2023' },
      { title: 'Meridian Portal', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop&q=90', year: '2024' },
    ]
  },
  { 
    num: '04', 
    name: 'Motion & Film',    
    desc: 'Narrative through moving image',
    fullDesc: 'From brand films to micro-interactions, we use motion to tell stories and create emotional resonance. Every frame is considered, every transition purposeful.',
    deliverables: [
      'Brand films & commercials',
      'Motion graphics',
      'UI animation systems',
      'Documentary content',
      'Event documentation',
      'Social media content',
    ],
    process: 'Concept → Storyboard → Production → Post → Delivery',
    works: [
      { title: 'STILL Campaign', img: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=800&h=600&fit=crop&q=90', year: '2023' },
      { title: 'FORMA Launch', img: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&h=600&fit=crop&q=90', year: '2024' },
      { title: 'Archive Series', img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop&q=90', year: '2023' },
    ]
  },
  { 
    num: '05', 
    name: 'Copywriting',      
    desc: 'Words with weight and precision',
    fullDesc: 'Language is strategy. We write copy that clarifies, persuades, and endures. From brand voice to microcopy, every word is chosen with intention.',
    deliverables: [
      'Brand voice & tone',
      'Website copy',
      'Campaign messaging',
      'Product copy',
      'Editorial content',
      'Naming & taglines',
    ],
    process: 'Immersion → Strategy → Writing → Refinement → Guidelines',
    works: [
      { title: 'Ledge Manifesto', img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=600&fit=crop&q=90', year: '2024' },
      { title: 'FORMA Voice', img: 'https://images.unsplash.com/photo-1488998427799-e3362cec87c3?w=800&h=600&fit=crop&q=90', year: '2024' },
      { title: 'Folio Editorial', img: 'https://images.unsplash.com/photo-1456324463128-7ff6903988d8?w=800&h=600&fit=crop&q=90', year: '2023' },
    ]
  },
];


function ServiceRow({ service, delay, inView, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${service.name}`}
      style={{ position: 'relative', borderBottom: '1px solid #D4D0C8', cursor: 'pointer', overflow: 'hidden', outline: 'none' }}
    >
      {/* Hover fill — slides in from left */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'absolute', inset: 0, backgroundColor: '#F8F6F1', transformOrigin: 'left', pointerEvents: 'none' }}
      />

      {/* Row content */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', padding: '26px 0 30px' }}>
        {/* Number */}
        <span style={{ ...MONO, fontSize: '10px', letterSpacing: '0.1em', color: '#C8C4B8', width: '36px', flexShrink: 0 }}>
          {service.num}
        </span>

        {/* Em-dash separator */}
        <span style={{ ...MONO, color: '#C8C4B8', marginRight: '20px', fontSize: '14px' }}>—</span>

        {/* Service name */}
        <span style={{ ...SERIF, fontSize: 'clamp(18px, 2.2vw, 28px)', fontWeight: 400, color: '#1A1A1A', flex: '0 0 auto', marginRight: '20px' }}>
          {service.name}
        </span>

        {/* Dash fill */}
        <div style={{ flex: 1, borderTop: '1px dashed #D4D0C8' }} />

        {/* Arrow — slides in from right on hover */}
        <motion.span
          animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 18 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          style={{ ...MONO, fontSize: '14px', color: '#1A1A1A', marginLeft: '20px', flexShrink: 0 }}
        >
          &#8594;
        </motion.span>
      </div>

      {/* Hover descriptor */}
      <motion.p
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 4 }}
        transition={{ duration: 0.22 }}
        style={{
          position: 'absolute',
          bottom: '8px',
          left: '56px',
          ...MONO,
          fontSize: '10px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: '#C8C4B8',
          pointerEvents: 'none',
        }}
      >
        {service.desc}
      </motion.p>
    </motion.div>
  );
}

function ServiceModal({ service, onClose }) {
  const isMobile = useWindowWidth() < 768;
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(26,26,26,0.92)',
        backdropFilter: 'blur(8px)',
        zIndex: 1000,
        overflowY: 'auto',
        padding: isMobile ? '40px 0' : '80px 0',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: isMobile ? '0 20px' : '0 72px',
        }}
      >
        {/* Close button */}
        <motion.button
          onClick={onClose}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.2 }}
          aria-label="Close modal"
          style={{
            position: 'fixed',
            top: isMobile ? '16px' : '48px',
            right: isMobile ? '20px' : '72px',
            ...MONO,
            fontSize: '28px',
            color: '#F8F6F1',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            zIndex: 1001,
            lineHeight: 1,
          }}
        >
          ✕
        </motion.button>

        {/* Header */}
        <div style={{ marginBottom: '80px', borderBottom: '1px solid rgba(212,208,200,0.3)', paddingBottom: '48px' }}>
          <p style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', marginBottom: '24px' }}>
            {service.num} — Service
          </p>
          <h2 style={{ ...SERIF, fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: 400, color: '#F8F6F1', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '24px' }}>
            {service.name}
          </h2>
          <p style={{ ...SERIF, fontSize: '28px', fontStyle: 'italic', color: '#C8C4B8', maxWidth: '720px', lineHeight: 1.4 }}>
            {service.fullDesc}
          </p>
        </div>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? '48px' : '80px', marginBottom: '100px' }}>
          {/* Left: What We Provide */}
          <div>
            <h3 style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', marginBottom: '32px' }}>
              What We Provide
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {service.deliverables.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                  style={{
                    ...MONO,
                    fontSize: '14px',
                    color: '#F8F6F1',
                    marginBottom: '16px',
                    paddingLeft: '24px',
                    position: 'relative',
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ position: 'absolute', left: 0, color: '#C8C4B8' }}>—</span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right: Process */}
          <div>
            <h3 style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', marginBottom: '32px' }}>
              Our Process
            </h3>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              style={{ ...SERIF, fontSize: '18px', color: '#F8F6F1', lineHeight: 1.8, fontStyle: 'italic' }}
            >
              {service.process}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              style={{ height: '1px', backgroundColor: 'rgba(212,208,200,0.3)', marginTop: '48px', marginBottom: '48px', transformOrigin: 'left' }}
            />

            <h3 style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', marginBottom: '24px' }}>
              Timeline
            </h3>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
              style={{ ...MONO, fontSize: '14px', color: '#F8F6F1', lineHeight: 1.8 }}
            >
              Projects typically range from 6-12 weeks depending on scope and complexity.
            </motion.p>
          </div>
        </div>

        {/* Portfolio Section */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '48px' }}>
            <h3 style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', whiteSpace: 'nowrap' }}>
              Selected Works
            </h3>
            <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(212,208,200,0.3)' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '32px' }}>
            {service.works.map((work, i) => (
              <WorkCard key={i} work={work} delay={0.7 + i * 0.1} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ marginTop: '100px', textAlign: 'center', paddingBottom: '40px' }}>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.5, delay: 1 }}
            onClick={() => {
              onClose();
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 400);
            }}
            style={{
              ...MONO,
              fontSize: '10px',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#F8F6F1',
              backgroundColor: '#1A1A1A',
              border: '1px solid #1A1A1A',
              padding: '16px 40px',
              borderRadius: '200px',
              cursor: 'pointer',
            }}
          >
            Start a Project →
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Work card component with enhanced interactions
function WorkCard({ work, delay }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ cursor: 'pointer' }}
    >
      <motion.div
        animate={{ y: isHovered ? -8 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          aspectRatio: '4/3',
          overflow: 'hidden',
          border: '1px solid rgba(212,208,200,0.2)',
          marginBottom: '16px',
          backgroundColor: '#EFEFEA',
          position: 'relative',
        }}
      >
        <motion.img
          src={work.img}
          alt={work.title}
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(26,26,26,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ ...MONO, fontSize: '12px', color: '#F8F6F1', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            View Case
          </span>
        </motion.div>
      </motion.div>
      <motion.p
        animate={{ color: isHovered ? '#F8F6F1' : '#F8F6F1' }}
        style={{ ...SERIF, fontSize: '18px', marginBottom: '6px' }}
      >
        {work.title}
      </motion.p>
      <p style={{ ...MONO, fontSize: '10px', letterSpacing: '0.18em', color: '#C8C4B8', textTransform: 'uppercase' }}>
        {work.year}
      </p>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [selectedService, setSelectedService] = useState(null);
  const isMobile = useWindowWidth() < 768;

  return (
    <>
      <section
        id="services"
        ref={ref}
        style={{ padding: isMobile ? '80px 24px' : '120px 72px', backgroundColor: '#EFEFEA', borderTop: '1px solid #D4D0C8' }}
      >
        {/* Section header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '72px' }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.45, delay: 0 }}
            style={{ ...MONO, fontSize: '10px', letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C8C4B8', whiteSpace: 'nowrap' }}
          >
            03 — Services
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            style={{ flex: 1, height: '1px', backgroundColor: '#D4D0C8', transformOrigin: 'left' }}
          />
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ ...SERIF, fontSize: '28px', fontWeight: 400, color: '#1A1A1A', fontStyle: 'italic', whiteSpace: 'nowrap' }}
          >
            What We Do
          </motion.h2>
        </div>

        {/* Service rows */}
        <div style={{ borderTop: '1px solid #D4D0C8' }}>
          {SERVICES.map((service, i) => (
            <ServiceRow 
              key={service.num} 
              service={service} 
              delay={0.15 + i * 0.08} 
              inView={inView}
              onClick={() => setSelectedService(service)}
            />
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal 
            service={selectedService} 
            onClose={() => setSelectedService(null)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}
