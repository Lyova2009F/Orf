import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  hue: 'sky' | 'amber' | 'slate';
}

/**
 * Анимированный ночной фон с орбитальными кольцами,
 * мягкими световыми волнами и живым полотном дрейфующих частиц,
 * приглушённых в центральной зоне чтения ради фокуса на карточке.
 */
export const AmbientBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = Math.min(54, Math.max(26, Math.floor((width * height) / 34000)));
    const hues: Array<'sky' | 'amber' | 'slate'> = ['sky', 'sky', 'amber', 'slate', 'slate'];

    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.24 - 0.06,
      radius: Math.random() * 1.6 + 0.7,
      baseAlpha: Math.random() * 0.35 + 0.14,
      phase: Math.random() * Math.PI * 2,
      hue: hues[idx % hues.length],
    }));

    let rafId = 0;
    let time = 0;

    const drawFrame = () => {
      time += 0.014;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;
      const safeRx = Math.max(240, width * 0.34);
      const safeRy = Math.max(180, height * 0.3);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          // Subtle orbital swirl around screen center
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.hypot(dx, dy) || 1;
          p.x += p.vx - (dy / dist) * 0.08;
          p.y += p.vy + (dx / dist) * 0.04;

          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;
          if (p.y < -30) p.y = height + 30;
          if (p.y > height + 30) p.y = -30;
        }

        // Attenuate brightness near the central study card so focus stays razor-sharp
        const normDist = Math.hypot((p.x - cx) / safeRx, (p.y - cy) / safeRy);
        const centerDamp = Math.min(1, Math.max(0.18, (normDist - 0.45) * 0.95));
        const twinkle = 0.65 + 0.35 * Math.sin(time * 1.4 + p.phase);
        const alpha = p.baseAlpha * centerDamp * twinkle;

        const color =
          p.hue === 'sky'
            ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
            : p.hue === 'amber'
              ? `rgba(245, 158, 11, ${(alpha * 0.85).toFixed(3)})`
              : `rgba(148, 163, 184, ${alpha.toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        // Delicate constellation lines between nearby outer particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const lx = p.x - q.x;
          const ly = p.y - q.y;
          const d = Math.hypot(lx, ly);
          if (d < 135) {
            const lineAlpha = (1 - d / 135) * 0.09 * centerDamp;
            if (lineAlpha > 0.008) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(148, 163, 184, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.75;
              ctx.stroke();
            }
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060911]"
    >
      {/* Глубокий ночной градиент */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(125% 95% at 50% 0%, #101A31 0%, #080C16 52%, #05070D 100%)',
        }}
      />

      {/* Движущиеся аврора-волны по периферии */}
      <div
        className="animate-ambient-drift absolute -left-[16%] -top-[20%] h-[62vw] max-h-[720px] w-[62vw] max-w-[720px] rounded-full opacity-35 blur-[125px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(37, 99, 235, 0.18) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-ambient-drift-reverse absolute -bottom-[24%] -right-[14%] h-[58vw] max-h-[680px] w-[58vw] max-w-[680px] rounded-full opacity-30 blur-[135px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(13, 148, 136, 0.16) 46%, transparent 74%)',
        }}
      />
      <div
        className="animate-ambient-wave absolute left-[12%] top-[28%] h-[46vw] max-h-[540px] w-[76vw] max-w-[900px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(99, 102, 241, 0.24) 0%, rgba(14, 165, 233, 0.12) 45%, transparent 74%)',
        }}
      />

      {/* Живое полотно частиц и тонких созвездий */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Двойное вращающееся астролябическое кольцо с центральной маской спокойствия */}
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            'radial-gradient(ellipse 64% 58% at 50% 48%, rgba(0,0,0,0.14) 0%, rgba(0,0,0,0.68) 54%, rgba(0,0,0,0.96) 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 64% 58% at 50% 48%, rgba(0,0,0,0.14) 0%, rgba(0,0,0,0.68) 54%, rgba(0,0,0,0.96) 100%)',
        }}
      >
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1440 900"
        >
          <defs>
            <pattern
              id="ortho-grid"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 72 0 L 0 0 0 72"
                fill="none"
                stroke="rgba(148, 163, 184, 0.05)"
                strokeWidth="1"
              />
            </pattern>
            <linearGradient id="arc-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.26)" />
              <stop offset="50%" stopColor="rgba(148, 163, 184, 0.05)" />
              <stop offset="100%" stopColor="rgba(245, 158, 11, 0.22)" />
            </linearGradient>
            <linearGradient id="arc-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(129, 140, 248, 0.2)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0.04)" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#ortho-grid)" />

          {/* Внешнее медленно вращающееся кольцо */}
          <g className="animate-ambient-spin" style={{ transformOrigin: '720px 450px' }}>
            <circle
              cx="720"
              cy="450"
              r="555"
              fill="none"
              stroke="url(#arc-grad-1)"
              strokeWidth="1.25"
              strokeDasharray="8 14"
            />
            <circle cx="165" cy="450" r="3" fill="rgba(56, 189, 248, 0.45)" />
            <circle cx="1275" cy="450" r="3" fill="rgba(245, 158, 11, 0.4)" />
          </g>

          {/* Внутренний встречный эллипс */}
          <g className="animate-ambient-spin-reverse" style={{ transformOrigin: '720px 450px' }}>
            <circle
              cx="720"
              cy="450"
              r="420"
              fill="none"
              stroke="url(#arc-grad-2)"
              strokeWidth="1"
              strokeDasharray="3 18"
            />
            <ellipse
              cx="720"
              cy="450"
              rx="670"
              ry="315"
              transform="rotate(-14 720 450)"
              fill="none"
              stroke="rgba(148, 163, 184, 0.08)"
              strokeWidth="1"
            />
            <circle cx="720" cy="30" r="2.5" fill="rgba(129, 140, 248, 0.4)" />
            <circle cx="720" cy="870" r="2.5" fill="rgba(56, 189, 248, 0.35)" />
          </g>
        </svg>
      </div>

      {/* Зернистая фактура бумаги */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.032] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-grain)" />
      </svg>

      {/* Мягкая виньетка по краям */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 42%, rgba(3, 5, 10, 0.7) 100%)',
        }}
      />
    </div>
  );
};
