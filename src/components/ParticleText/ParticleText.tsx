import { useEffect, useRef } from 'react';

interface ParticleTextProps {
  text?: string;
  className?: string;
}

const STRIDE = 8; // x, y, vx, vy, tx, ty, brightness, phase

function sampleTextTargets(
  text: string,
  width: number,
  height: number,
  dpr: number,
  count: number,
): Float32Array {
  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext('2d');
  const data = new Float32Array(count * STRIDE);
  if (!ctx || width === 0 || height === 0) return data;

  const fontFamily = '"Space Grotesk", system-ui, sans-serif';
  let fontSize = Math.floor(height * 0.55);
  ctx.font = `700 ${fontSize}px ${fontFamily}`;
  const measured = ctx.measureText(text).width || 1;
  fontSize = Math.floor(fontSize * ((width * 0.7) / measured));
  fontSize = Math.min(fontSize, Math.floor(height * 0.72));

  ctx.fillStyle = '#fff';
  ctx.font = `700 ${fontSize}px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height * 0.34);

  const pixels = ctx.getImageData(0, 0, width, height).data;
  const edges: number[] = [];
  const interior: number[] = [];
  const band = Math.max(2, Math.round(2 * dpr));

  for (let y = band; y < height - band; y++) {
    for (let x = band; x < width - band; x++) {
      const idx = y * width + x;
      if (pixels[idx * 4 + 3] <= 128) continue;

      const isEdge =
        pixels[((y - band) * width + x) * 4 + 3] <= 128 ||
        pixels[((y + band) * width + x) * 4 + 3] <= 128 ||
        pixels[(y * width + (x - band)) * 4 + 3] <= 128 ||
        pixels[(y * width + (x + band)) * 4 + 3] <= 128;

      if (isEdge) edges.push(idx);
      else interior.push(idx);
    }
  }

  const edgeTargetCount = Math.floor(count * 0.82);
  for (let i = 0; i < count; i++) {
    const useEdge =
      edges.length > 0 && (i < edgeTargetCount || interior.length === 0);
    const pool = useEdge ? edges : interior;
    const pixelIdx = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : 0;
    const tx = pixelIdx % width;
    const ty = (pixelIdx / width) | 0;
    const base = i * STRIDE;

    data[base] = Math.random() * width;
    data[base + 1] = Math.random() * height;
    data[base + 2] = 0;
    data[base + 3] = 0;
    data[base + 4] = tx;
    data[base + 5] = ty;
    data[base + 6] = useEdge
      ? 175 + Math.random() * 80
      : 55 + Math.random() * 75;
    data[base + 7] = Math.random() * Math.PI * 2;
  }

  return data;
}

export function ParticleText({ text = 'ANE', className }: ParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let count = 0;
    let particles: Float32Array = new Float32Array(0);
    let imgData: ImageData | null = null;
    let buf32: Uint32Array | null = null;
    let rafId = 0;
    let resizeTimer = 0;
    let startTime = 0;
    let isVisible = true;
    let isCancelled = false;

    const pointer = { x: -9999, y: -9999, active: false };

    function renderFrame(time: number) {
      if (!ctx || !imgData || !buf32) return;

      if (!startTime) startTime = time;
      const elapsed = time - startTime;
      const gather = reducedMotion ? 1 : Math.min(1, elapsed / 1400);
      const spring = 0.045 + gather * 0.095;
      const radius = 85 * dpr;
      const radiusSq = radius * radius;
      const driftTime = time * 0.0012;

      buf32.fill(0xff000000);

      for (let i = 0; i < count; i++) {
        const b = i * STRIDE;
        let x = particles[b];
        let y = particles[b + 1];
        let vx = particles[b + 2];
        let vy = particles[b + 3];
        const tx = particles[b + 4];
        const ty = particles[b + 5];
        const lum = particles[b + 6] | 0;
        const phase = particles[b + 7];

        if (reducedMotion) {
          x = tx;
          y = ty;
        } else {
          const restX = tx + Math.cos(driftTime + phase) * 0.65 * dpr;
          const restY = ty + Math.sin(driftTime * 1.1 + phase) * 0.65 * dpr;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = ((radius - dist) / radius) * 3.8 * dpr;
              vx += (dx / dist) * force;
              vy += (dy / dist) * force;
            }
          }

          vx = (vx + (restX - x) * spring) * 0.82;
          vy = (vy + (restY - y) * spring) * 0.82;
          x += vx;
          y += vy;

          particles[b] = x;
          particles[b + 1] = y;
          particles[b + 2] = vx;
          particles[b + 3] = vy;
        }

        const px = x | 0;
        const py = y | 0;
        if (px >= 0 && px < width && py >= 0 && py < height) {
          const idx = py * width + px;
          const existing = buf32[idx] & 0xff;
          const next = lum > existing ? lum : existing;
          buf32[idx] = 0xff000000 | (next << 16) | (next << 8) | next;
        }
      }

      ctx.putImageData(imgData, 0, 0);
    }

    function tick(time: number) {
      if (isCancelled || !isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      renderFrame(time);
      rafId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (reducedMotion) {
        renderFrame(performance.now());
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function setup() {
      if (!canvas || isCancelled) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;

      count = window.innerWidth < 768 ? 7000 : 20000;
      particles = sampleTextTargets(text, width, height, dpr, count);
      imgData = new ImageData(width, height);
      buf32 = new Uint32Array(imgData.data.buffer);
      startTime = 0;
      startLoop();
    }

    function updatePointer(clientX: number, clientY: number) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = (clientX - rect.left) * dpr;
      pointer.y = (clientY - rect.top) * dpr;
      pointer.active = true;
    }

    const onPointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setup, 200);
    };
    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('touchstart', onTouchMove, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onPointerLeave, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    void document.fonts.ready.then(() => {
      if (!isCancelled) setup();
    });

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('touchstart', onTouchMove);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onPointerLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [text]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        touchAction: 'pan-y',
      }}
    />
  );
}
