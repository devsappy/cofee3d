import { useEffect, useRef } from 'react';

export default function ScrollHint() {
  const fillRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${p})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="scroll-hint" aria-hidden="true">
      <span>SCROLL</span>
      <div className="scroll-bar">
        <div className="scroll-bar-fill" ref={fillRef} />
      </div>
    </div>
  );
}