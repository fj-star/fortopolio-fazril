'use client';

import { useRef, useState } from 'react';

export default function Photo4D() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glow, setGlow] = useState<React.CSSProperties>({});

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const rotateY = (px - 0.5) * 16; // left-right tilt
    const rotateX = (0.5 - py) * 16; // up-down tilt

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`,
    });
    setGlow({
      background: `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(43,92,230,0.16), transparent 60%)`,
    });
  }

  function handleLeave() {
    setStyle({
      transform:
        'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
    });
    setGlow({ background: 'transparent' });
  }

  return (
    <div
      className="relative w-full max-w-[320px] mx-auto md:mx-0"
      style={{ perspective: '900px' }}
    >
      {/* offset back layer for depth */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-line" />

      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative rounded-2xl border border-line bg-white overflow-hidden transition-transform duration-200 ease-out will-change-transform"
        style={style}
      >
        {/* Replace src below with your own photo in /public */}
        <img
          src="/photo.jpg"
          alt="Foto profil"
          className="w-full aspect-[4/5] object-cover grayscale-[15%]"
        />
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-200"
          style={glow}
        />
        <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 rounded-2xl" />
      </div>

      <p className="mt-3 text-center md:text-left text-xs font-mono text-graphite">
        gerakkan kursor di atas foto ↑
      </p>
    </div>
  );
}
