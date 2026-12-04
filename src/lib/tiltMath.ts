export interface TiltResult {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  transform: string;
}

export interface TiltInput {
  clientX: number;
  clientY: number;
  rect: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
  maxTiltDeg?: number;
  scale?: number;
  perspectivePx?: number;
  reducedMotion?: boolean;
}

export const NEUTRAL_TILT: TiltResult = {
  rotateX: 0,
  rotateY: 0,
  glareX: 50,
  glareY: 50,
  transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Pure 3D pointer-tilt calculation for interactive cards and hero stages.
 * Returns normalized glare coordinates (0..100%) and clamped CSS 3D transform.
 */
export function computeTiltTransform({
  clientX,
  clientY,
  rect,
  maxTiltDeg = 10,
  scale = 1.02,
  perspectivePx = 1100,
  reducedMotion = false,
}: TiltInput): TiltResult {
  if (reducedMotion || rect.width <= 0 || rect.height <= 0) {
    return NEUTRAL_TILT;
  }

  const ratioX = clamp((clientX - rect.left) / rect.width, 0, 1);
  const ratioY = clamp((clientY - rect.top) / rect.height, 0, 1);

  const rotateY = Number(((ratioX - 0.5) * 2 * maxTiltDeg).toFixed(2));
  const rotateX = Number(((0.5 - ratioY) * 2 * maxTiltDeg).toFixed(2));
  const glareX = Number((ratioX * 100).toFixed(1));
  const glareY = Number((ratioY * 100).toFixed(1));

  return {
    rotateX,
    rotateY,
    glareX,
    glareY,
    transform: `perspective(${perspectivePx}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`,
  };
}

/**
 * Computes scroll progress in [0, 1] safely even when document height equals viewport height.
 */
export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number,
): number {
  const maxScroll = scrollHeight - viewportHeight;
  if (maxScroll <= 0) return 0;
  return clamp(scrollY / maxScroll, 0, 1);
}

/**
 * Computes a clamped 3D depth offset (px) and subtle tilt angle (deg) from scroll progress.
 */
export function computeScrollDepthState(progress: number, reducedMotion = false): {
  translateY: number;
  rotateX: number;
  depthZ: number;
} {
  if (reducedMotion) {
    return { translateY: 0, rotateX: 0, depthZ: 0 };
  }
  const clamped = clamp(progress, 0, 1);
  return {
    translateY: Number((clamped * -36).toFixed(2)),
    rotateX: Number((clamped * 6).toFixed(2)),
    depthZ: Number((clamped * 280).toFixed(2)),
  };
}
