import { useEffect, useRef } from 'react';
import { computeScrollProgress } from '../lib/tiltMath';

interface Node3D {
  x: number;
  y: number;
  z: number;
  size: number;
}

const NODE_COUNT = 54;

function createDeterministicNodes(): Node3D[] {
  const nodes: Node3D[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const seedX = Math.sin(i * 12.9898 + 1.2) * 43758.5453;
    const seedY = Math.sin(i * 78.233 + 3.4) * 43758.5453;
    const fx = seedX - Math.floor(seedX);
    const fy = seedY - Math.floor(seedY);
    nodes.push({
      x: (fx - 0.5) * 1500,
      y: (fy - 0.5) * 860,
      z: (i / NODE_COUNT) * 960 + 120,
      size: 1.5 + (i % 3) * 0.85,
    });
  }
  return nodes;
}

/**
 * Lightweight 3D perspective-projected wireframe plane and floating depth nodes
 * on a 2D canvas. Reacts smoothly to scroll depth and pointer parallax with
 * zero WebGL software-renderer stalls.
 */
export function Scene3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = createDeterministicNodes();

    let width = 0;
    let height = 0;
    let targetMx = 0;
    let targetMy = 0;
    let mx = 0;
    let my = 0;
    let scrollProgress = computeScrollProgress(
      window.scrollY,
      document.documentElement.scrollHeight,
      window.innerHeight,
    );
    let rafId = 0;
    let isDisposed = false;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (width <= 0 || height <= 0) return;
      targetMx = (e.clientX / width - 0.5) * 2;
      targetMy = (e.clientY / height - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollProgress = computeScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      if (prefersReduced) {
        drawFrame(0);
      }
    };

    const drawFrame = (timestamp: number) => {
      if (isDisposed) return;

      mx += (targetMx - mx) * 0.06;
      my += (targetMy - my) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + mx * 36;
      const horizonY = height * 0.44 + my * 22 - scrollProgress * 44;
      const fov = 560;
      const zTravel = scrollProgress * 420 + (prefersReduced ? 0 : timestamp * 0.018);

      // 3D perspective floor grid in deep cobalt
      const floorY = 250;
      const gridNear = 110;
      const gridFar = 1080;

      ctx.strokeStyle = 'rgba(37, 99, 235, 0.13)';
      ctx.lineWidth = 1;

      for (let gx = -7; gx <= 7; gx++) {
        const x3d = gx * 165;
        const pNear = fov / (fov + gridNear);
        const pFar = fov / (fov + gridFar);
        ctx.beginPath();
        ctx.moveTo(cx + x3d * pNear, horizonY + floorY * pNear);
        ctx.lineTo(cx + x3d * pFar, horizonY + floorY * pFar);
        ctx.stroke();
      }

      const zStep = 110;
      const zOffset = zTravel % zStep;
      for (let gz = gridNear; gz <= gridFar; gz += zStep) {
        const z = gz - zOffset;
        if (z < 60) continue;
        const p = fov / (fov + z);
        const y2d = horizonY + floorY * p;
        const halfSpan = 7 * 165 * p;
        const alpha = Math.max(0.02, 0.16 * (1 - z / gridFar));
        ctx.strokeStyle = `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(cx - halfSpan, y2d);
        ctx.lineTo(cx + halfSpan, y2d);
        ctx.stroke();
      }

      // Project floating 3D depth nodes + subtle constellation links
      const projected: Array<{ x: number; y: number; z: number; alpha: number; r: number }> = [];
      for (const node of nodes) {
        const z = (((node.z - zTravel) % 960) + 960) % 960 + 100;
        const scale = fov / (fov + z);
        const sx = cx + node.x * scale;
        const sy = horizonY + node.y * scale;
        const alpha = Math.max(0.06, 0.56 * (1 - z / 1060));
        projected.push({
          x: sx,
          y: sy,
          z,
          alpha,
          r: Math.max(1.1, node.size * scale * 1.4),
        });
      }

      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 155 * 155) {
            const lineAlpha = (1 - Math.sqrt(distSq) / 155) * Math.min(a.alpha, b.alpha) * 0.35;
            ctx.strokeStyle = `rgba(96, 165, 250, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of projected) {
        ctx.fillStyle = `rgba(147, 197, 253, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    drawFrame(0);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="scene-3d-canvas"
      aria-hidden="true"
      className="fixed inset-0 h-full w-full pointer-events-none z-0 opacity-90"
    />
  );
}
