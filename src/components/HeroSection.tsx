import React, { useEffect, useRef, useState, useCallback } from 'react';

const BG_IMAGE_1 = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260713_140344_79e1296a-86d7-43fd-9b5f-63ffe560f291.png&w=1280&q=85';
const FRONT_VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_162101_0d7498c5-29bb-47bf-a99f-2773c0a880a9.mp4';
const OVERLAY_IMAGE = 'https://soft-zoom-63098134.figma.site/_assets/v11/3f10f1876e118f72a396e05a6c2d099569478272.png';

const GridBackground: React.FC<{ mouseX: number; mouseY: number }> = ({ mouseX, mouseY }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const smoothRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const animate = () => {
      const targetX = (mouseX - window.innerWidth / 2) * 16;
      const targetY = (mouseY - window.innerHeight / 2) * 16;
      smoothRef.current.x += (targetX - smoothRef.current.x) * 0.06;
      smoothRef.current.y += (targetY - smoothRef.current.y) * 0.06;
      setOffset({ x: smoothRef.current.x, y: smoothRef.current.y });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}>
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" stroke="#64748b" strokeWidth="0.6" fill="none" />
          </pattern>
        </defs>
        <rect width="200%" height="200%" x="-50%" y="-50%" fill="url(#grid)" />
      </svg>
    </div>
  );
};

const SpotlightReveal: React.FC<{ mouseX: number; mouseY: number }> = ({ mouseX, mouseY }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const smoothRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const animate = () => {
      smoothRef.current.x += (mouseX - smoothRef.current.x) * 0.1;
      smoothRef.current.y += (mouseY - smoothRef.current.y) * 0.1;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const gradient = ctx.createRadialGradient(smoothRef.current.x, smoothRef.current.y, 0, smoothRef.current.x, smoothRef.current.y, 260);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.4, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.6, 'rgba(255,255,255,0.75)');
      gradient.addColorStop(0.75, 'rgba(255,255,255,0.4)');
      gradient.addColorStop(0.88, 'rgba(255,255,255,0.12)');
      gradient.addColorStop(1, 'rgba(255,255,255,0)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (maskRef.current) {
        const dataUrl = canvas.toDataURL();
        maskRef.current.style.webkitMaskImage = `url(${dataUrl})`;
        maskRef.current.style.maskImage = `url(${dataUrl})`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      <div ref={maskRef} className="absolute inset-0 z-30 pointer-events-none" style={{ clipPath: 'inset(40% 0 0 0)' }}>
        <video src={FRONT_VIDEO} autoPlay loop muted playsInline className="w-full h-full object-cover" />
      </div>
    </>
  );
};

export const HeroSection: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return (
    <section className="relative w-full h-screen overflow-hidden" style={{ fontFamily: "'Helvetica Neue', 'Inter', sans-serif" }}>
      <GridBackground mouseX={mousePos.x} mouseY={mousePos.y} />
      <div className="absolute inset-0 z-10 bg-center bg-cover bg-no-repeat" style={{ backgroundImage: `url(${BG_IMAGE_1})` }} />
      <div className="absolute inset-0 z-20 flex items-start justify-center pointer-events-none" style={{ top: '5rem' }}>
        <h1 className="text-white text-center leading-[0.9] text-[4.5rem] xs:text-[5.5rem] sm:text-[10rem] md:text-[13rem] lg:text-[16rem]" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Measured
        </h1>
      </div>
      <img src={OVERLAY_IMAGE} alt="" className="absolute inset-0 z-[25] w-full h-full object-cover pointer-events-none" />
      <SpotlightReveal mouseX={mousePos.x} mouseY={mousePos.y} />
    </section>
  );
};