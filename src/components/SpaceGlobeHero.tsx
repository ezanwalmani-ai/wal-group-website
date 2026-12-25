import React, { useEffect, useRef } from 'react';
import { useReducedMotion, type MotionValue } from 'motion/react';

interface SpaceGlobeHeroProps {
  className?: string;
  /** Optional scroll progress MotionValue (0 -> 1) from hero section for 60fps scroll depth */
  scrollMotionValue?: MotionValue<number>;
}

interface Star {
  x: number;
  y: number;
  r: number;
  depth: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  tint: string;
}

interface GlobeNode {
  x: number;
  y: number;
  z: number;
  isAccent: boolean;
}

interface OrbitalSatellite {
  ring: number;
  angle: number;
  speed: number;
  size: number;
  color: string;
}

interface RingSpec {
  rx: number;
  ry: number;
  tilt: number;
  color: string;
}

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * WAL GROUPS — Generative 3D Space Background (exact 1:1 visual match).
 * Pure black void, 180-star drifting parallax field, centered 220-node
 * back-to-front sorted 3D Fibonacci dot-sphere, 3 crisp hairline tilted
 * elliptical rings, and 5 glowing circular satellites with no haze or tails.
 */
export const SpaceGlobeHero: React.FC<SpaceGlobeHeroProps> = ({
  className = '',
  scrollMotionValue,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const scrollRef = useRef(0);

  useEffect(() => {
    if (!scrollMotionValue) return;
    scrollRef.current = scrollMotionValue.get();
    return scrollMotionValue.on('change', (v) => {
      scrollRef.current = v;
    });
  }, [scrollMotionValue]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const rand = createRng(20260612);

    // 1. Multi-layer starfield & ambient cosmic dust particles
    const stars: Star[] = [];
    const STAR_COUNT = 180;
    for (let i = 0; i < STAR_COUNT; i++) {
      const depth = (i % 3) + 1;
      stars.push({
        x: rand(),
        y: rand(),
        r:
          depth === 1
            ? 0.6 + rand() * 0.5
            : depth === 2
            ? 0.9 + rand() * 0.8
            : 1.3 + rand() * 1.1,
        depth,
        baseAlpha: 0.25 + rand() * 0.7,
        twinkleSpeed: 0.008 + rand() * 0.018,
        phase: rand() * Math.PI * 2,
        tint: i % 10 === 0 ? '#FF6A00' : '#FFFFFF',
      });
    }

    // 2. 3D Fibonacci sphere dots
    const globeNodes: GlobeNode[] = [];
    const GLOBE_NODE_COUNT = 220;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < GLOBE_NODE_COUNT; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / GLOBE_NODE_COUNT);
      globeNodes.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.cos(phi),
        z: Math.sin(theta) * Math.sin(phi),
        isAccent: i % 6 === 0,
      });
    }

    // 3. Five clean glowing orbital satellites
    const orbitalSatellites: OrbitalSatellite[] = [
      { ring: 0, angle: 0.4, speed: 0.005, size: 3.6, color: '#FF6A00' },
      { ring: 0, angle: 2.9, speed: 0.005, size: 2.2, color: '#FFFFFF' },
      { ring: 1, angle: 1.5, speed: -0.0035, size: 2.8, color: '#FFFFFF' },
      { ring: 1, angle: 4.7, speed: -0.0035, size: 3.2, color: '#FF6A00' },
      { ring: 2, angle: 0.9, speed: 0.0026, size: 2.5, color: '#FF8C53' },
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let time = 0;
    let lastTimestamp = 0;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetMouseY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width || canvas.parentElement?.clientWidth || 1280));
      height = Math.max(1, Math.round(rect.height || canvas.parentElement?.clientHeight || 720));
      dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReduced) drawFrame(0);
    });
    resizeObserver.observe(canvas);

    const onWindowResize = () => {
      resize();
      if (prefersReduced) drawFrame(0);
    };
    window.addEventListener('resize', onWindowResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.parentElement?.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const drawRingHalf = (cx: number, cy: number, ring: RingSpec, isFront: boolean) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ring.tilt);
      ctx.strokeStyle = ring.color;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        ring.rx,
        ring.ry,
        0,
        isFront ? 0 : Math.PI,
        isFront ? Math.PI : Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = (t: number) => {
      // Transparent clear lets hero surface (#000000 Dark / #041e42 Day) show crisply
      ctx.clearRect(0, 0, width, height);

      const scroll = scrollRef.current;

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      // 1. Drifting Starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const driftX = prefersReduced ? 0 : t * 0.00002 * s.depth;
        const px = ((s.x + driftX) % 1) * width - mouseX * (s.depth * 12);
        const py = s.y * height - mouseY * (s.depth * 9) - scroll * (s.depth * 14);
        const twinkle = prefersReduced
          ? 1
          : 0.7 + 0.3 * Math.sin(t * s.twinkleSpeed + s.phase);
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(
          ((px % width) + width) % width,
          ((py % height) + height) % height,
          s.r,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 2. Right-side 3D Planetary System (keeps left headline completely uncluttered)
      const isDesktop = width >= 1024;
      const isTablet = width >= 768 && width < 1024;
      const centerX = isDesktop
        ? width * 0.77 + mouseX * 16
        : isTablet
        ? width * 0.8 + mouseX * 12
        : width * 0.5 + mouseX * 10;
      const centerY = isDesktop || isTablet
        ? height * 0.52 + mouseY * 14 + scroll * height * 0.06
        : height * 0.78 + mouseY * 10 + scroll * height * 0.05;
      const radius = isDesktop
        ? Math.min(width * 0.145, height * 0.25)
        : isTablet
        ? Math.min(width * 0.135, height * 0.2)
        : Math.min(width * 0.23, height * 0.18);

      const rings: RingSpec[] = [
        {
          rx: radius * 1.65,
          ry: radius * 0.45,
          tilt: -0.32 + mouseY * 0.08,
          color: 'rgba(255, 106, 0, 0.36)',
        },
        {
          rx: radius * 2.08,
          ry: radius * 0.62,
          tilt: 0.22 - mouseX * 0.07,
          color: 'rgba(255, 255, 255, 0.16)',
        },
        {
          rx: radius * 1.38,
          ry: radius * 0.35,
          tilt: -0.58 + mouseX * 0.05,
          color: 'rgba(255, 140, 83, 0.20)',
        },
      ];

      // Back halves of orbital rings
      for (let i = 0; i < rings.length; i++) {
        drawRingHalf(centerX, centerY, rings[i], false);
      }

      // 3D Rotating Dot Sphere
      const rotY = (prefersReduced ? 0.5 : t * 0.0045) + mouseX * 0.45 + scroll * 0.65;
      const rotX = 0.28 + mouseY * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = globeNodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;
        return {
          sx: centerX + x1 * radius,
          sy: centerY + y2 * radius,
          z: z2,
          isAccent: n.isAccent,
        };
      });

      // Sort back-to-front so foreground dots render cleanly over distant ones
      projected.sort((a, b) => a.z - b.z);

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const depthFactor = (p.z + 1) * 0.5; // 0 (back) -> 1 (front)
        const alpha = 0.12 + depthFactor * 0.88;
        const dotRadius =
          (p.isAccent ? 1.5 : 1.0) + depthFactor * (p.isAccent ? 1.6 : 1.0);
        ctx.fillStyle = p.isAccent
          ? `rgba(255, 106, 0, ${alpha.toFixed(2)})`
          : `rgba(255, 255, 255, ${(alpha * 0.85).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Front halves of orbital rings
      for (let i = 0; i < rings.length; i++) {
        drawRingHalf(centerX, centerY, rings[i], true);
      }

      // Orbital Satellites (crisp circular glowing dots, no trails)
      for (let i = 0; i < orbitalSatellites.length; i++) {
        const sat = orbitalSatellites[i];
        const ring = rings[sat.ring];
        const ang = sat.angle + (prefersReduced ? 0 : t * sat.speed);
        const lx = Math.cos(ang) * ring.rx;
        const ly = Math.sin(ang) * ring.ry;
        const cosT = Math.cos(ring.tilt);
        const sinT = Math.sin(ring.tilt);
        const sx = centerX + lx * cosT - ly * sinT;
        const sy = centerY + lx * sinT + ly * cosT;

        ctx.fillStyle = sat.color;
        ctx.shadowColor = sat.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(sx, sy, sat.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const render = (now: number) => {
      if (lastTimestamp === 0) lastTimestamp = now;
      const dt = Math.min((now - lastTimestamp) / 16.6667, 3);
      lastTimestamp = now;
      time += dt;
      drawFrame(time);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    if (prefersReduced) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', onWindowResize);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.parentElement?.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`w-full h-full block ${className}`}
    />
  );
};
