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
    const px = (e.clientX - rect.left) / rect.width; // 0 -> 1
    const py = (e.clientY - rect.top) / rect.height; // 0 -> 1
    const cx = px - 0.5; // -0.5 -> +0.5
    const cy = py - 0.5;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      setTransform({
        x: cx * 18, // déplacement horizontal doux (px)
        y: cy * 12, // déplacement vertical doux (px)
        ry: cx * 5, // inclinaison gauche/droite (deg)
        rx: -cy * 4, // inclinaison haut/bas (deg)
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
      className={`relative [perspective:1200px] ${className}`}
    >
      <div
        style={{
          transform: `rotateX(${transform.rx}deg) rotateY(${transform.ry}deg) translate3d(${transform.x}px, ${transform.y}px, 0)`,
          transition: transform.active
            ? "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
        }}
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0B2545] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
      >
        <div
          style={{
            transform: `scale(1.04) translate3d(${-transform.x * 0.35}px, ${-transform.y * 0.35}px, 0)`,
            transition: transform.active
              ? "transform 140ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <Image
            src={src}
            alt={alt}
            width={1344}
            height={756}
            priority={priority}
            className="h-auto w-full object-cover"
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

        {/* Dégradé subtil en bas pour fondre la base dans le #0B2545 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B2545]/75 to-transparent"
        />
      </div>
    </div>
  );
}
