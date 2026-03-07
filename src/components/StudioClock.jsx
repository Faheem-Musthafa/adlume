import { useRef, useState, useEffect } from 'react';

const SERIF = { fontFamily: "'Playfair Display', serif" };
const MONO  = { fontFamily: "'DM Mono', monospace" };

// 60 tick mark specs — computed once
const TICKS = Array.from({ length: 60 }, (_, i) => {
  const isQuarter = i % 15 === 0;
  const isHour    = !isQuarter && i % 5 === 0;
  return {
    angle:  i * 6,
    width:  isQuarter ? 1.5 : 1,
    height: isQuarter ? 18 : isHour ? 12 : 6,
    color:  isQuarter ? '#1A1A1A' : isHour ? '#8A8780' : '#C8C4B8',
  };
});

// Cardinal numeral xy positions (~75% of radius 110px ≈ 82px from center)
const R_NUM = 82;
const NUMERALS = [
  { label: '12', angle: -90 },
  { label: '3',  angle:   0 },
  { label: '6',  angle:  90 },
  { label: '9',  angle: 180 },
].map(({ label, angle }) => {
  const rad = (angle * Math.PI) / 180;
  return { label, x: Math.cos(rad) * R_NUM, y: Math.sin(rad) * R_NUM };
});

function getIST() {
  const now   = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 5.5 * 3600000); // UTC +5:30
}

export default function StudioClock() {
  const [digital, setDigital] = useState(() => getIST());
  const hourRef   = useRef(null);
  const minuteRef = useRef(null);
  const secondRef = useRef(null);
  const rafRef    = useRef(null);

  // requestAnimationFrame loop — sub-millisecond smooth sweep
  useEffect(() => {
    const frame = () => {
      const ist = getIST();
      const h   = ist.getHours() % 12;
      const m   = ist.getMinutes();
      const s   = ist.getSeconds();
      const ms  = ist.getMilliseconds();

      const secAng = (s + ms / 1000) * 6 - 90; // offset so 0 seconds = 12 o'clock
      const minAng = (m + s   / 60)  * 6;      // 6° per minute
      const hrAng  = (h + m   / 60)  * 30;     // 30° per hour

      if (hourRef.current)   hourRef.current.style.transform   = `rotate(${hrAng}deg)`;
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${minAng}deg)`;
      if (secondRef.current) secondRef.current.style.transform = `rotate(${secAng}deg)`;

      rafRef.current = requestAnimationFrame(frame);
    };
    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Digital readout — update every second
  useEffect(() => {
    let intervalId;
    let timeoutId;

    const syncDigital = () => {
      setDigital(getIST());

      const now = getIST();
      const delay = 1000 - now.getMilliseconds();

      timeoutId = setTimeout(() => {
        setDigital(getIST());
        intervalId = setInterval(() => setDigital(getIST()), 1000);
      }, delay);
    };

    syncDigital();

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, []);

  const h      = digital.getHours();
  const m      = digital.getMinutes();
  const s      = digital.getSeconds();
  const isOpen = h >= 6 && h < 22;

  const pad  = n => String(n).padStart(2, '0');
  const time = `${pad(h)}:${pad(m)}:${pad(s)}`;

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: '#ECE8DF',
      backgroundImage: [
        'radial-gradient(circle at 50% 38%, rgba(248,246,241,0.92) 0%, rgba(248,246,241,0.52) 18%, rgba(236,232,223,0) 54%)',
        'linear-gradient(180deg, rgba(212,208,200,0.18) 0%, rgba(212,208,200,0.04) 100%)',
      ].join(', '),
      overflow: 'hidden',
    }}>

      {/* ── ADLUME-inspired aperture / light-field backdrop ── */}
      <>
        <div style={{
          position: 'absolute',
          inset: '0 18% 0 auto',
          width: '1px',
          background: 'linear-gradient(180deg, transparent 0%, rgba(200,196,184,0.45) 18%, rgba(200,196,184,0.16) 100%)',
          zIndex: 1,
        }} />
        <div style={{
          position: 'absolute',
          inset: '0 auto 0 18%',
          width: '1px',
          background: 'linear-gradient(180deg, transparent 0%, rgba(200,196,184,0.24) 18%, rgba(200,196,184,0.08) 100%)',
          zIndex: 1,
        }} />
        <div style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          width: '72%',
          height: '72%',
          transform: 'translateX(-50%)',
          border: '1px solid rgba(200,196,184,0.2)',
          borderRadius: '50%',
          zIndex: 1,
        }} />
        <div style={{
          position: 'absolute',
          top: '21%',
          left: '50%',
          width: '54%',
          height: '54%',
          transform: 'translateX(-50%)',
          border: '1px solid rgba(200,196,184,0.16)',
          borderRadius: '50%',
          zIndex: 1,
        }} />
        <div style={{
          position: 'absolute',
          top: '0',
          bottom: '0',
          left: '50%',
          width: '38%',
          transform: 'translateX(-50%)',
          background: 'linear-gradient(180deg, rgba(248,246,241,0.36) 0%, rgba(248,246,241,0.08) 35%, rgba(248,246,241,0.22) 100%)',
          clipPath: 'polygon(35% 0, 65% 0, 100% 100%, 0 100%)',
          opacity: 0.75,
          zIndex: 1,
        }} />
      </>

      {/* ── Top label ── */}
      <div style={{
        position: 'absolute',
        top: '40px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '80%',
        textAlign: 'center',
        zIndex: 2,
      }}>
        <p style={{ ...MONO, fontSize: '9px', letterSpacing: '0.2em', color: '#8A8780', textTransform: 'uppercase', marginBottom: '6px' }}>
          ADLUME STUDIO
        </p>
        <p style={{ ...MONO, fontSize: '9px', letterSpacing: '0.15em', color: '#8A8780', textTransform: 'uppercase', marginBottom: '12px' }}>
          THRISSUR · KERALA
        </p>
        <div style={{ height: '1px', backgroundColor: '#D4D0C8' }} />
      </div>

      {/* ── Clock cluster: face + digital + status ──
           Centered at ~40% from top of panel */}
      <div style={{
        position: 'absolute',
        top: '42%',
        left: '50%',
        transform: 'translate(-50%, -38%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 2,
      }}>

        {/* Clock face — 220px circle */}
        <div style={{
          position: 'relative',
          width: '220px',
          height: '220px',
          borderRadius: '50%',
          border: '1px solid #C8C4B8',
          flexShrink: 0,
        }}>

          {/* 60 tick marks — each arm hangs from clock center to perimeter */}
          {TICKS.map(({ angle, width, height, color }) => (
            <div
              key={angle}
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                width: `${width}px`,
                height: '110px',           // = radius, pivot at bottom = clock center
                transformOrigin: 'bottom center',
                transform: `translateX(-50%) rotate(${angle}deg)`,
                pointerEvents: 'none',
              }}
            >
              {/* Tick mark at the top = at the perimeter */}
              <div style={{ width: '100%', height: `${height}px`, backgroundColor: color }} />
            </div>
          ))}

          {/* Cardinal numerals: 12, 3, 6, 9 */}
          {NUMERALS.map(({ label, x, y }) => (
            <div
              key={label}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                ...SERIF,
                fontSize: '18px',
                fontWeight: 400,
                color: '#1A1A1A',
                lineHeight: 1,
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >{label}</div>
          ))}

          {/* Hour hand — 3px × 55px, rounded top */}
          <div
            ref={hourRef}
            style={{
              position: 'absolute',
              bottom: '50%',
              left: 'calc(50% - 1.5px)',
              width: '3px',
              height: '55px',
              backgroundColor: '#1A1A1A',
              borderRadius: '2px 2px 0 0',
              transformOrigin: 'bottom center',
            }}
          />

          {/* Minute hand — 1.5px × 80px, rounded top */}
          <div
            ref={minuteRef}
            style={{
              position: 'absolute',
              bottom: '50%',
              left: 'calc(50% - 0.75px)',
              width: '1.5px',
              height: '80px',
              backgroundColor: '#1A1A1A',
              borderRadius: '2px 2px 0 0',
              transformOrigin: 'bottom center',
            }}
          />

          {/* Second hand — 1px horizontal rule from center to perimeter */}
          <div
            ref={secondRef}
            style={{
              position: 'absolute',
              top: 'calc(50% - 0.5px)',
              left: '50%',
              width: '110px',
              height: '1px',
              backgroundColor: '#8A8780',
              transformOrigin: 'left center',
            }}
          />

          {/* Center dot — always on top */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '5px',
            height: '5px',
            backgroundColor: '#1A1A1A',
            borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 10,
          }} />
        </div>

        {/* Digital time — 32px below clock face */}
        <div style={{ marginTop: '32px', textAlign: 'center', width: '220px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            marginBottom: '2px',
          }}>
            <span style={{
              ...SERIF,
              fontSize: 'clamp(28px, 3.2vw, 48px)',
              color: '#1A1A1A',
              letterSpacing: '-0.02em',
              lineHeight: 1,
              fontVariantNumeric: 'tabular-nums',
            }}>{time}</span>
            <span style={{
              ...MONO,
              fontSize: '10px',
              color: '#8A8780',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              alignSelf: 'flex-end',
              paddingBottom: '4px',
            }}>IST</span>
          </div>

          {/* Rule */}
          <div style={{ height: '1px', backgroundColor: '#D4D0C8', margin: '14px 0' }} />

          {/* Studio status block */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: isOpen ? '#1A1A1A' : 'transparent',
              border: isOpen ? 'none' : '1px solid #C8C4B8',
              flexShrink: 0,
              animation: isOpen ? 'studioDotPulse 2s ease-in-out infinite' : 'none',
            }} />
            <span style={{
              ...MONO,
              fontSize: '10px',
              letterSpacing: '0.12em',
              color: isOpen ? '#1A1A1A' : '#8A8780',
              textTransform: 'uppercase',
            }}>
              {isOpen ? 'STUDIO IS OPEN' : "WE'RE RESTING"}
            </span>
          </div>
        </div>
      </div>

      {/* ── Bottom decorative label ── */}
      <div style={{
        position: 'absolute',
        bottom: '32px',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        zIndex: 2,
        whiteSpace: 'nowrap',
      }}>
        <p style={{
          ...MONO,
          fontSize: '9px',
          color: '#C8C4B8',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}>01 / 06 · SCROLL</p>
      </div>

      {/* Keyframe for open-state status dot pulse */}
      <style>{`
        @keyframes studioDotPulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
