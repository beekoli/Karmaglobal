'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';

interface ServiceCardProps {
  slug: string;
  title: string;
  iconName: string;
  description: string;
}

export default function ServiceCard({
  slug,
  title,
  iconName,
  description
}: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Detect mobile to skip heavy 3D calculations on touch devices
    const checkTouch = () => {
      setIsMobile(
        window.matchMedia('(max-width: 1023px)').matches || 
        ('ontouchstart' in window) || 
        (navigator.maxTouchPoints > 0)
      );
    };
    checkTouch();
    window.addEventListener('resize', checkTouch);
    return () => window.removeEventListener('resize', checkTouch);
  }, []);

  // Dynamically load Lucide Icon
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[iconName] || Icons.HelpCircle;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation based on center of card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((centerY - y) / centerY) * 10; // max 10 degrees tilt
    const rotateY = ((x - centerX) / centerX) * 10;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    
    // Set coordinates for radial spotlight glow
    setCoords({ x, y });
  };

  const handleMouseEnter = () => {
    if (isMobile) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (isMobile || !cardRef.current) return;
    setIsHovered(false);
    
    // Reset card transform smoothly
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative h-full rounded-2xl border border-white/10 bg-[#16161F] p-8 transition-all duration-300 ease-out hover:border-[#6C63FF]/40 hover:shadow-[0_10px_30px_rgba(108,99,255,0.15)] light:bg-white light:border-black/5 light:hover:border-[#6C63FF]/30 light:hover:shadow-lg"
      style={{
        transformStyle: 'preserve-3d',
        transition: isHovered ? 'none' : 'transform 0.5s ease-out, border-color 0.3s, box-shadow 0.3s'
      }}
    >
      {/* Spotlight Flashlight Effect (desktop only) */}
      {isHovered && !isMobile && (
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, rgba(108, 99, 255, 0.12), transparent 80%)`
          }}
        />
      )}

      {/* Card Content */}
      <div className="relative flex flex-col h-full z-10" style={{ transform: 'translateZ(40px)' }}>
        {/* Icon container */}
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#6C63FF]/10 text-[#6C63FF] transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-[#6C63FF] group-hover:to-[#00D4FF] group-hover:text-white group-hover:shadow-[0_0_15px_rgba(108,99,255,0.4)]">
          <IconComponent className="h-6 w-6" />
        </div>

        {/* Title */}
        <h3 className="font-display text-xl font-bold text-white group-hover:text-[#00D4FF] transition-colors light:text-black light:group-hover:text-[#6C63FF]">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-[#9999BB] light:text-[#555577]">
          {description}
        </p>

        {/* Learn More Link */}
        <div className="mt-auto pt-6">
          <Link
            href={`/services/${slug}`}
            className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-[#6C63FF] uppercase hover:text-[#00D4FF] transition-colors"
          >
            Learn More
            <Icons.ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
