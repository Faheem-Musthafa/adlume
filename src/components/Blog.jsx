import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import useWindowWidth from '../hooks/useWindowWidth';
import { useCmsSite } from '../context/useCmsSite';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER = { fontFamily: "'Inter', sans-serif" };

export default function Blog() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const isMobile = useWindowWidth() < 768;
  const { content } = useCmsSite();
  const blog = content.blog;

  if (!blog.enabled) {
    return null;
  }

  return (
    <section
      id="blog"
      ref={ref}
      style={{
        padding: isMobile ? '100px 24px' : '160px 48px',
        background: 'linear-gradient(180deg, #050505 0%, #0a0a0a 100%)',
        color: '#f8f8f8',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)', marginBottom: '28px' }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
          <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#888888' }}>
            {blog.eyebrow}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'flex-end', gap: '24px', marginBottom: '56px' }}
        >
          <div>
            <h2 style={{ ...SYNE, fontSize: 'clamp(48px, 7vw, 96px)', fontWeight: 400, lineHeight: 0.94, letterSpacing: '-0.04em', margin: 0 }}>
              {blog.title} <br /><span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(248,248,248,0.45)', fontStyle: 'italic' }}>{blog.accent}</span>
            </h2>
          </div>
          <p style={{ ...INTER, fontSize: '16px', lineHeight: 1.8, color: '#888888', maxWidth: '30rem', margin: 0 }}>
            {blog.description}
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: '24px' }}>
          {blog.posts.map((post, index) => (
            <motion.article
              key={post.id ?? post.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + (index * 0.08) }}
              style={{ padding: isMobile ? '28px 24px' : '36px 32px', borderRadius: '28px', border: '1px solid rgba(255,255,255,0.08)', background: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)', minHeight: '100%' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginBottom: '28px', alignItems: 'baseline' }}>
                <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#00E676' }}>
                  {post.category}
                </span>
                <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#666666' }}>
                  {post.readTime}
                </span>
              </div>
              <h3 style={{ ...SYNE, fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1.02, fontWeight: 500, margin: '0 0 18px 0' }}>
                {post.title}
              </h3>
              <p style={{ ...INTER, fontSize: '15px', lineHeight: 1.85, color: '#888888', margin: 0 }}>
                {post.excerpt}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
