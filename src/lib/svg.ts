/** Small geometry helpers used to build the original ornamental SVG artwork procedurally. */

export const r2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Mughal pointed arch outline (optionally cusped / multifoil).
 * Origin is the top-left of the bounding box; the arch is `w` wide, `h` tall
 * with straight jambs from `h` up to `spring`.
 */
export function archPath(w: number, h: number, spring: number, lobes = 0, rRatio = 0.8): string {
  const r = w * rRatio;
  const apexDy = Math.sqrt(r * r - (w / 2 - r) ** 2);
  const apexY = spring - apexDy;
  // angle range on the left circle (centre (r, spring))
  const a0 = Math.PI; // at (0, spring)
  const a1 = Math.PI + Math.acos((r - w / 2) / r); // at apex
  const left: [number, number][] = [];
  const steps = Math.max(1, lobes);
  for (let i = 0; i <= steps; i++) {
    const a = a0 + ((a1 - a0) * i) / steps;
    left.push([r + r * Math.cos(a), spring + r * Math.sin(a)]);
  }
  left[left.length - 1] = [w / 2, apexY];
  const right = left
    .slice(0, -1)
    .reverse()
    .map(([x, y]) => [w - x, y] as [number, number]);

  let d = `M0 ${r2(h)} L0 ${r2(spring)} `;
  const seq = [...left.slice(1), ...right];
  let prev = left[0];
  for (const p of seq) {
    if (lobes > 0) {
      const chord = Math.hypot(p[0] - prev[0], p[1] - prev[1]);
      const rad = chord * 0.56;
      d += `A${r2(rad)} ${r2(rad)} 0 0 0 ${r2(p[0])} ${r2(p[1])} `;
    } else {
      // smooth arc for plain pointed arch
      d += `A${r2(r)} ${r2(r)} 0 0 1 ${r2(p[0])} ${r2(p[1])} `;
    }
    prev = p;
  }
  d += `L${r2(w)} ${r2(h)} Z`;
  return d;
}

/** Points along a hanging chain (catenary-ish parabola) between two anchors. */
export function sagPoints(x1: number, y1: number, x2: number, y2: number, sag: number, n: number) {
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + sag * 4 * t * (1 - t);
    pts.push([x, y]);
  }
  return pts;
}

export function sagPath(x1: number, y1: number, x2: number, y2: number, sag: number) {
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + sag * 2;
  return `M${r2(x1)} ${r2(y1)} Q${r2(cx)} ${r2(cy)} ${r2(x2)} ${r2(y2)}`;
}

/** A single petal pointing up from the origin. */
export function petal(len: number, wid: number, tip = 0.62) {
  return `M0 0 C${r2(wid)} ${r2(-len * 0.25)} ${r2(wid * tip)} ${r2(-len * 0.92)} 0 ${r2(-len)} C${r2(
    -wid * tip,
  )} ${r2(-len * 0.92)} ${r2(-wid)} ${r2(-len * 0.25)} 0 0Z`;
}

/** Ring of `n` petals as a single path (for compact SVG output). */
export function petalRing(n: number, inner: number, len: number, wid: number, rot = 0) {
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rot;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    // transform petal points: rotate so "up" points outward, then translate by inner radius
    const tf = (x: number, y: number) => {
      const yy = y - inner;
      return [r2(x * ca - yy * sa), r2(x * sa + yy * ca)];
    };
    const [x0, y0] = tf(0, 0);
    const [c1x, c1y] = tf(wid, -len * 0.25);
    const [c2x, c2y] = tf(wid * 0.62, -len * 0.92);
    const [tx, ty] = tf(0, -len);
    const [c3x, c3y] = tf(-wid * 0.62, -len * 0.92);
    const [c4x, c4y] = tf(-wid, -len * 0.25);
    d += `M${x0} ${y0}C${c1x} ${c1y} ${c2x} ${c2y} ${tx} ${ty}C${c3x} ${c3y} ${c4x} ${c4y} ${x0} ${y0}Z`;
  }
  return d;
}

/** Deterministic pseudo-random generator so SSR and client render the same art. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
