import { useEffect, useRef } from 'react';
import { useMotionCapabilities } from '@/src/lib/motion';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  speedY: number;
  phase: number;
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { allowDecorativeMotion } = useMotionCapabilities();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let isInViewport = true;
    let isTabVisible = typeof document === 'undefined' || document.visibilityState === 'visible';

    const initStars = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(80, Math.max(32, Math.floor((width * height) / 19000)));
      stars = Array.from({ length: count }, (_, idx) => ({
        x: (((idx * 173.3) % 1000) / 1000) * width,
        y: (((idx * 297.7) % 1000) / 1000) * height,
        radius: idx % 5 === 0 ? 1.3 : 0.85,
        baseAlpha: 0.14 + (idx % 6) * 0.055,
        speedY: 0.05 + (idx % 4) * 0.02,
        phase: idx * 0.7,
      }));
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (allowDecorativeMotion) {
          star.y -= star.speedY;
          if (star.y < -4) star.y = height + 4;
        }
        const twinkle = allowDecorativeMotion
          ? 0.72 + 0.28 * Math.sin(time * 0.0008 + star.phase)
          : 1;
        const alpha = star.baseAlpha * twinkle;
        ctx.fillStyle = `rgba(245, 245, 247, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = 0;
      }
    };

    const loop = (time: number) => {
      if (!allowDecorativeMotion || !isInViewport || !isTabVisible) {
        animationId = 0;
        return;
      }
      drawFrame(time);
      animationId = window.requestAnimationFrame(loop);
    };

    const syncLoopState = () => {
      if (allowDecorativeMotion && isInViewport && isTabVisible) {
        if (!animationId) {
          animationId = window.requestAnimationFrame(loop);
        }
      } else {
        stopLoop();
      }
    };

    initStars();

    if (!allowDecorativeMotion) {
      drawFrame(0);
    } else {
      syncLoopState();
    }

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isInViewport = entries.some((entry) => entry.isIntersecting);
          syncLoopState();
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas);
    }

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      syncLoopState();
    };

    const onResize = () => {
      initStars();
      if (!allowDecorativeMotion || !isInViewport || !isTabVisible) drawFrame(0);
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      stopLoop();
    };
  }, [allowDecorativeMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
