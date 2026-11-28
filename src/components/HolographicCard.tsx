import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

interface HolographicCardProps {
  children: ReactNode;
  isActive?: boolean;
  className?: string;
}

export function HolographicCard({
  children,
  isActive = false,
  className = '',
}: HolographicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isActive || !cardRef.current) return;
    // Skip tilt on coarse/touch pointers
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 12;

    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseEnter = () => {
    if (!isActive) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isActive
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
          : undefined,
        transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative overflow-hidden rounded-3xl border border-[var(--border-accent)] bg-[var(--bg-card)]/92 shadow-[var(--shadow-card)] backdrop-blur-xl ${className}`}
    >
      {/* Subtle Iridescent & Light Reflection Layer */}
      {isActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.65 : 0.18,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(232, 216, 195, 0.32) 0%, rgba(141, 64, 87, 0.14) 35%, transparent 72%)`,
          }}
        />
      )}

      {/* Subtle Iridescent Rim */}
      {isActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-3xl opacity-35"
          style={{
            background:
              'linear-gradient(125deg, rgba(232,216,195,0.22) 0%, rgba(100,30,50,0.08) 45%, rgba(232,216,195,0.18) 100%)',
            mixBlendMode: 'overlay',
          }}
        />
      )}

      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}

