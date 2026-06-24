'use client';

import { useEffect, useState, useRef } from 'react';

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number; // duration in ms
}

export default function StatCounter({
  value,
  suffix = '',
  prefix = '',
  label,
  duration = 2000
}: StatCounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = elementRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);
      const currentVal = Math.floor(easeProgress * value);
      
      setCount(currentVal);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasAnimated, value, duration]);

  return (
    <div 
      ref={elementRef}
      className="flex flex-col items-center justify-center p-6 text-center"
    >
      <span className="font-display text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl light:text-black">
        <span className="text-gradient-purple-cyan">{prefix}</span>
        {count}
        <span className="text-gradient-orange-gold">{suffix}</span>
      </span>
      <span className="mt-2 text-xs font-semibold tracking-wider text-[#9999BB] uppercase md:text-sm light:text-[#555577]">
        {label}
      </span>
    </div>
  );
}
