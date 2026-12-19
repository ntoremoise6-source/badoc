"use client";

import * as React from "react";
import Image from "next/image";

type HeroParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function HeroParallaxImage({
  src,
  alt,
  className = "",
  priority = true,
}: HeroParallaxImageProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const frameRef = React.useRef<number | null>(null);
  const [transform, setTransform] = React.useState({
    x: 0,
    y: 0,
    rx: 0,
    ry: 0,
    glowX: 50,
    glowY: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const cx = px - 0.5;
    const cy = py - 0.5;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      setTransform({
        x: cx * 14,
        y: cy * 10,
        ry: cx * 4,
        rx: -cy * 3.5,
        glowX: px * 100,
        glowY: py * 100,
        active: true,
      });
    });
  };

  const handleMouseLeave = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    setTransform({
      x: 0,
      y: 0,
      rx: 0,
      ry: 0,
      glowX: 50,
      glowY: 50,
      active: false,
    });
  };

  React.useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full overflow-hidden [perspective:1200px] ${className}`}
    >
      <div
        style={{
          transform: `rotateX(${transform.rx}deg) rotateY(${transform.ry}deg) translate3d(${transform.x}px, ${transform.y}px, 0) scale(1.06)`,
          transition: transform.active
            ? "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
        }}
        className="relative w-full"
      >
        <Image
          src={src}
          alt={alt}
          width={1344}
          height={756}
          priority={priority}
          className="block h-auto w-full object-cover"
        />
      </div>

      {/* Reflet lumineux discret façon verre liquide qui suit le curseur */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(420px circle at ${transform.glowX}% ${transform.glowY}%, rgba(255,255,255,0.14), transparent 60%)`,
          opacity: transform.active ? 1 : 0,
          transition: "opacity 350ms ease",
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Dégradé subtil en bas pour fondre la photo dans la légende */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/55 to-transparent"
      />
    </div>
  );
}
