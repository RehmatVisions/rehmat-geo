'use client';

import { useEffect, useRef, useState } from "react";

export default function AnimatedStat({ value, prefix = "", suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    let started = false;
    setDisplay(0);
    let startTime = 0;
    const duration = 1050;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      const animate = (now) => {
        if (!startTime) startTime = now;
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplay(Number((value * eased).toFixed(decimals)));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
      observer.disconnect();
    }, { threshold: 0.45 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value, decimals]);

  const formatted = decimals ? display.toFixed(decimals) : Math.round(display).toLocaleString("en-US");
  return <span ref={ref} className="animated-stat" aria-label={prefix + value + suffix}>{prefix}{formatted}{suffix}</span>;
}
