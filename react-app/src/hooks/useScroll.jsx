import { createContext, useContext, useEffect, useRef } from 'react';

const ScrollCtx = createContext(null);

export function ScrollProvider({ children }) {
  const scroll = useRef({ target: 0, current: 0, mouseX: 0, mouseY: 0, mtx: 0, mty: 0 });

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scroll.current.target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const onMove = (e) => {
      scroll.current.mtx = (e.clientX / window.innerWidth - 0.5) * 2;
      scroll.current.mty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <ScrollCtx.Provider value={scroll}>{children}</ScrollCtx.Provider>;
}

export const useScrollRef = () => useContext(ScrollCtx);
