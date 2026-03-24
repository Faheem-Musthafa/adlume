import { useState, useEffect, useMemo } from 'react';

export default function useActiveSection(ids) {
  const idsKey = ids.join('|');
  const observedIds = useMemo(() => (idsKey ? idsKey.split('|') : []), [idsKey]);
  const [active, setActive] = useState(observedIds[0]);

  useEffect(() => {
    const observers = observedIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.35 }
      );
      observer.observe(el);
      return observer;
    }).filter(Boolean);

    return () => observers.forEach((o) => o.disconnect());
  }, [observedIds]);

  return observedIds.includes(active) ? active : observedIds[0];
}
