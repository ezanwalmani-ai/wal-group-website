import React, { useEffect, useRef } from 'react';

interface Motion1CinematicBackgroundProps {
  className?: string;
}

interface ArchitecturalDatum {
  type: 'horizontal' | 'vertical' | 'diagonal';
  pos: number; // 0 to 1
  start: number;
  end: number;
  dash: number[];
  alpha: number;
  crosshairs?: number[]; // positions along line
}

interface FlowingCurveRibbon {
  startNorm: { x: number; y: number };
  endNorm: { x: number; y: number };
  ctrl1Norm: { x: number; y: number };
  ctrl2Norm: { x: number; y: number };
  oscillation: {
    ampX: number;
    ampY: number;
    speed1: number;
    speed2: number;
    phase1: number;
    phase2: number;
  };
  baseAlpha: number;
  lineWidth: number;
  photons: Array<{
    progress: number;
    speed: number;
    size: number;
    trailLength: number;
  }>;
}

export const Motion1CinematicBackground: React.FC<Motion1CinematicBackgroundProps> = ({
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let time = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;
    let isPageVisible = typeof document === 'undefined' ? true : !document.hidden;
    let hasStaticCache = false;
    const canDrawImage = typeof ctx.drawImage === 'function';

    const staticCanvas =
      typeof document !== 'undefined' ? document.createElement('canvas') : null;
    const staticCtx = staticCanvas ? staticCanvas.getContext('2d') : null;

    // Check reduced motion preference safely
    const isReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 2. Thin Amber Architectural Datum & Grid Lines
    const architecturalDatums: ArchitecturalDatum[] = [
      // Horizontal coordinate datums
      { type: 'horizontal', pos: 0.14, start: 0.02, end: 0.98, dash: [4, 8], alpha: 0.12, crosshairs: [0.08, 0.32, 0.58, 0.85] },
      { type: 'horizontal', pos: 0.44, start: 0.04, end: 0.96, dash: [2, 10], alpha: 0.09, crosshairs: [0.46, 0.72, 0.93] },
      { type: 'horizontal', pos: 0.76, start: 0.02, end: 0.98, dash: [5, 7], alpha: 0.11, crosshairs: [0.14, 0.38, 0.64, 0.88] },
      { type: 'horizontal', pos: 0.90, start: 0.08, end: 0.92, dash: [1, 5], alpha: 0.08, crosshairs: [0.50] },

      // Vertical structural guides
      { type: 'vertical', pos: 0.08, start: 0.06, end: 0.94, dash: [3, 9], alpha: 0.09, crosshairs: [0.14, 0.44, 0.76] },
      { type: 'vertical', pos: 0.50, start: 0.05, end: 0.95, dash: [2, 8], alpha: 0.07, crosshairs: [0.90] },
      { type: 'vertical', pos: 0.72, start: 0.08, end: 0.92, dash: [4, 6], alpha: 0.10, crosshairs: [0.44, 0.76] },
      { type: 'vertical', pos: 0.92, start: 0.06, end: 0.94, dash: [3, 7], alpha: 0.09, crosshairs: [0.14, 0.44] },
    ];

    // 3. Flowing Amber Harmonic Curves (Fluid Arteries)
    const flowingCurves: FlowingCurveRibbon[] = [
      // Major upper sweeping curve
      {
        startNorm: { x: -0.05, y: 0.22 },
        endNorm: { x: 1.05, y: 0.28 },
        ctrl1Norm: { x: 0.30, y: 0.05 },
        ctrl2Norm: { x: 0.68, y: 0.42 },
        oscillation: { ampX: 25, ampY: 35, speed1: 0.00035, speed2: 0.00028, phase1: 0.2, phase2: 1.5 },
        baseAlpha: 0.20,
        lineWidth: 1.3,
        photons: [
          { progress: 0.12, speed: 0.00065, size: 3.5, trailLength: 0.10 },
          { progress: 0.65, speed: 0.00055, size: 2.8, trailLength: 0.08 },
        ],
      },
      // Central organic flow (dipping gently under the hero headline)
      {
        startNorm: { x: -0.05, y: 0.52 },
        endNorm: { x: 1.05, y: 0.48 },
        ctrl1Norm: { x: 0.35, y: 0.65 },
        ctrl2Norm: { x: 0.75, y: 0.30 },
        oscillation: { ampX: 30, ampY: 40, speed1: 0.00028, speed2: 0.00032, phase1: 2.1, phase2: 0.8 },
        baseAlpha: 0.17,
        lineWidth: 1.1,
        photons: [
          { progress: 0.35, speed: 0.00070, size: 3.0, trailLength: 0.12 },
          { progress: 0.88, speed: 0.00060, size: 2.5, trailLength: 0.07 },
        ],
      },
      // Lower sweeping transit ribbon
      {
        startNorm: { x: -0.05, y: 0.82 },
        endNorm: { x: 1.05, y: 0.68 },
        ctrl1Norm: { x: 0.28, y: 0.95 },
        ctrl2Norm: { x: 0.70, y: 0.60 },
        oscillation: { ampX: 22, ampY: 32, speed1: 0.00040, speed2: 0.00025, phase1: 1.1, phase2: 2.6 },
        baseAlpha: 0.18,
        lineWidth: 1.2,
        photons: [
          { progress: 0.20, speed: 0.00058, size: 3.2, trailLength: 0.09 },
          { progress: 0.74, speed: 0.00064, size: 2.6, trailLength: 0.08 },
        ],
      },
      // Diagonal interconnecting arch (subtle secondary depth)
      {
        startNorm: { x: 0.15, y: 0.05 },
        endNorm: { x: 0.88, y: 0.95 },
        ctrl1Norm: { x: 0.48, y: 0.25 },
        ctrl2Norm: { x: 0.52, y: 0.75 },
        oscillation: { ampX: 20, ampY: 28, speed1: 0.00030, speed2: 0.00038, phase1: 0.8, phase2: 1.9 },
        baseAlpha: 0.12,
        lineWidth: 0.9,
        photons: [
          { progress: 0.45, speed: 0.00050, size: 2.6, trailLength: 0.07 },
        ],
      },
    ];

    // Helper: evaluate cubic bezier curve at parameter u (0 <= u <= 1)
    const getCubicPoint = (
      p0: { x: number; y: number },
      p1: { x: number; y: number },
      p2: { x: number; y: number },
      p3: { x: number; y: number },
      u: number
    ) => {
      const invU = 1 - u;
      const invU2 = invU * invU;
      const invU3 = invU2 * invU;
      const u2 = u * u;
      const u3 = u2 * u;

      return {
        x: invU3 * p0.x + 3 * invU2 * u * p1.x + 3 * invU * u2 * p2.x + u3 * p3.x,
        y: invU3 * p0.y + 3 * invU2 * u * p1.y + 3 * invU * u2 * p2.y + u3 * p3.y,
      };
    };

    const drawStaticLayers = (targetCtx: CanvasRenderingContext2D, w: number, h: number) => {
      // 1. AMBIENT AMBER CHROMATIC FIELD
      const ambientGlow1 = targetCtx.createRadialGradient(
        w * 0.78, h * 0.32, 20,
        w * 0.78, h * 0.32, w * 0.45
      );
      ambientGlow1.addColorStop(0, 'rgba(255, 119, 0, 0.07)');
      ambientGlow1.addColorStop(0.6, 'rgba(200, 80, 0, 0.02)');
      ambientGlow1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      targetCtx.fillStyle = ambientGlow1;
      targetCtx.fillRect(0, 0, w, h);

      const ambientGlow2 = targetCtx.createRadialGradient(
        w * 0.18, h * 0.85, 20,
        w * 0.18, h * 0.85, w * 0.35
      );
      ambientGlow2.addColorStop(0, 'rgba(255, 140, 20, 0.05)');
      ambientGlow2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      targetCtx.fillStyle = ambientGlow2;
      targetCtx.fillRect(0, 0, w, h);

      // 2. THIN AMBER ARCHITECTURAL LINES & RETICLES
      architecturalDatums.forEach((datum) => {
        targetCtx.save();
        targetCtx.strokeStyle = `rgba(255, 130, 20, ${datum.alpha.toFixed(3)})`;
        targetCtx.lineWidth = 0.85;
        targetCtx.setLineDash(datum.dash);
        targetCtx.beginPath();

        if (datum.type === 'horizontal') {
          const y = datum.pos * h;
          targetCtx.moveTo(datum.start * w, y);
          targetCtx.lineTo(datum.end * w, y);
          targetCtx.stroke();

          if (datum.crosshairs) {
            targetCtx.setLineDash([]);
            targetCtx.strokeStyle = `rgba(255, 150, 40, ${(datum.alpha * 1.8).toFixed(3)})`;
            targetCtx.lineWidth = 1;
            datum.crosshairs.forEach((chNorm) => {
              const chX = chNorm * w;
              targetCtx.beginPath();
              targetCtx.moveTo(chX - 4, y);
              targetCtx.lineTo(chX + 4, y);
              targetCtx.moveTo(chX, y - 4);
              targetCtx.lineTo(chX, y + 4);
              targetCtx.stroke();
            });
          }
        } else if (datum.type === 'vertical') {
          const x = datum.pos * w;
          targetCtx.moveTo(x, datum.start * h);
          targetCtx.lineTo(x, datum.end * h);
          targetCtx.stroke();

          if (datum.crosshairs) {
            targetCtx.setLineDash([]);
            targetCtx.strokeStyle = `rgba(255, 150, 40, ${(datum.alpha * 1.8).toFixed(3)})`;
            targetCtx.lineWidth = 1;
            datum.crosshairs.forEach((chNorm) => {
              const chY = chNorm * h;
              targetCtx.beginPath();
              targetCtx.moveTo(x - 4, chY);
              targetCtx.lineTo(x + 4, chY);
              targetCtx.moveTo(x, chY - 4);
              targetCtx.lineTo(x, chY + 4);
              targetCtx.stroke();
            });
          }
        }
        targetCtx.restore();
      });

      // 4. TYPOGRAPHY CONTRAST MASK (HERO TEXT READABILITY PROTECTION)
      const textVignette = targetCtx.createRadialGradient(
        w * 0.30, h * 0.48, 50,
        w * 0.30, h * 0.48, w * 0.48
      );
      textVignette.addColorStop(0, 'rgba(0, 0, 0, 0.35)');
      textVignette.addColorStop(0.65, 'rgba(0, 0, 0, 0.18)');
      textVignette.addColorStop(1, 'rgba(0, 0, 0, 0)');
      targetCtx.fillStyle = textVignette;
      targetCtx.fillRect(0, 0, w, h);
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    // Resize canvas with DPR capped at 1.5 and rebuild static offscreen layer once per resize
    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = container.clientWidth;
      height = container.clientHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      if (typeof ctx.setTransform === 'function') {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } else {
        ctx.scale(dpr, dpr);
      }

      if (canDrawImage && staticCanvas && staticCtx && width > 0 && height > 0) {
        staticCanvas.width = Math.round(width * dpr);
        staticCanvas.height = Math.round(height * dpr);
        if (typeof staticCtx.setTransform === 'function') {
          staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        } else {
          staticCtx.scale(dpr, dpr);
        }
        staticCtx.clearRect(0, 0, width, height);
        drawStaticLayers(staticCtx, width, height);
        hasStaticCache = true;
      } else {
        hasStaticCache = false;
      }
    };

    const renderFrame = () => {
      time += 0.5;
      ctx.clearRect(0, 0, width, height);

      if (hasStaticCache && staticCanvas && canDrawImage) {
        ctx.drawImage(staticCanvas, 0, 0, width, height);
      } else {
        drawStaticLayers(ctx, width, height);
      }

      // 3. FLOWING AMBER CURVES (DYNAMIC BEZIER ARTERIES)
      flowingCurves.forEach((curve) => {
        const osc = curve.oscillation;
        const cp1X =
          curve.ctrl1Norm.x * width +
          Math.sin(time * osc.speed1 + osc.phase1) * osc.ampX;
        const cp1Y =
          curve.ctrl1Norm.y * height +
          Math.cos(time * osc.speed2 + osc.phase2) * osc.ampY;

        const cp2X =
          curve.ctrl2Norm.x * width +
          Math.cos(time * osc.speed1 + osc.phase2) * osc.ampX;
        const cp2Y =
          curve.ctrl2Norm.y * height +
          Math.sin(time * osc.speed2 + osc.phase1) * osc.ampY;

        const p0 = { x: curve.startNorm.x * width, y: curve.startNorm.y * height };
        const p1 = { x: cp1X, y: cp1Y };
        const p2 = { x: cp2X, y: cp2Y };
        const p3 = { x: curve.endNorm.x * width, y: curve.endNorm.y * height };

        const curveGrad = ctx.createLinearGradient(p0.x, p0.y, p3.x, p3.y);
        curveGrad.addColorStop(0, `rgba(255, 119, 0, 0)`);
        curveGrad.addColorStop(0.2, `rgba(255, 130, 20, ${curve.baseAlpha.toFixed(3)})`);
        curveGrad.addColorStop(0.5, `rgba(255, 170, 40, ${(curve.baseAlpha * 1.3).toFixed(3)})`);
        curveGrad.addColorStop(0.8, `rgba(220, 80, 0, ${curve.baseAlpha.toFixed(3)})`);
        curveGrad.addColorStop(1, `rgba(255, 119, 0, 0)`);

        ctx.strokeStyle = curveGrad;
        ctx.lineWidth = curve.lineWidth;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
        ctx.stroke();

        if (!isReducedMotion) {
          curve.photons.forEach((photon) => {
            photon.progress = (photon.progress + photon.speed) % 1.0;
            const u = photon.progress;
            const head = getCubicPoint(p0, p1, p2, p3, u);
            const tailU = Math.max(0, u - photon.trailLength);
            const tail = getCubicPoint(p0, p1, p2, p3, tailU);

            const photonGrad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
            photonGrad.addColorStop(0, 'rgba(255, 119, 0, 0)');
            photonGrad.addColorStop(0.7, 'rgba(255, 140, 20, 0.4)');
            photonGrad.addColorStop(1, 'rgba(255, 200, 80, 0.95)');

            ctx.strokeStyle = photonGrad;
            ctx.lineWidth = curve.lineWidth + 1.2;
            ctx.beginPath();
            ctx.moveTo(tail.x, tail.y);
            ctx.lineTo(head.x, head.y);
            ctx.stroke();

            const photonCore = ctx.createRadialGradient(
              head.x, head.y, 0,
              head.x, head.y, photon.size * 2.5
            );
            photonCore.addColorStop(0, 'rgba(255, 230, 160, 0.95)');
            photonCore.addColorStop(0.3, 'rgba(255, 140, 20, 0.6)');
            photonCore.addColorStop(1, 'rgba(255, 100, 0, 0)');

            ctx.fillStyle = photonCore;
            ctx.beginPath();
            ctx.arc(head.x, head.y, photon.size * 2.5, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      });
    };

    const renderLoop = () => {
      if (!isVisible || !isPageVisible) {
        animationFrameId = 0;
        return;
      }
      renderFrame();
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    const startLoopIfActive = () => {
      if (!isReducedMotion && isVisible && isPageVisible && !animationFrameId) {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      renderFrame();
    });
    resizeObserver.observe(container);

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) {
            startLoopIfActive();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(container);
    }

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) {
        startLoopIfActive();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    resizeCanvas();
    renderFrame();
    if (!isReducedMotion) {
      animationFrameId = requestAnimationFrame(renderLoop);
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden z-[1] ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
