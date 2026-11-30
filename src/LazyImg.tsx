import { useEffect, useRef, useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

// Carica l'immagine solo quando sta per entrare nello schermo (anche nei caroselli orizzontali).
export default function LazyImg(props: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;
    if (!('IntersectionObserver' in window)) { setShow(true); return; }
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { setShow(true); io.disconnect(); } }, { rootMargin: '200px 200px' });
    io.observe(el);
    return () => io.disconnect();
  }, [show]);
  const { src, ...rest } = props;
  return <img ref={ref} src={show ? src : undefined} {...rest} />;
}
