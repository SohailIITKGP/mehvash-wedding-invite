/** A simple 2D "camera" for full-bleed SVG scenes: centre x, visible width W, bottom edge b (world units). */
export type Cam = { cx: number; W: number; b: number };

/** Writes a viewBox that exactly matches the element's aspect ratio. */
export function applyCam(el: SVGSVGElement | null, c: Cam, minH = 0) {
  if (!el) return;
  const aspect = (el.clientWidth || 1) / (el.clientHeight || 1);
  let W = c.W;
  let h = W / aspect;
  if (minH && h < minH) {
    h = minH;
    W = h * aspect;
  }
  el.setAttribute("viewBox", `${(c.cx - W / 2).toFixed(1)} ${(c.b - h).toFixed(1)} ${W.toFixed(1)} ${h.toFixed(1)}`);
}
