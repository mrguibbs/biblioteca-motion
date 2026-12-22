// Liquid glass with real refraction. Each .lg element gets a displacement map of its rounded edge (the bezel bends light toward
// the centre); the backdrop runs through it once per RGB channel, which gives the colour fringe. Only Chromium applies SVG
// filters to backdrop-filter, so Safari and Firefox keep the frosted fallback set in the CSS.
const chromium = !!navigator.userAgentData?.brands?.some(b => b.brand === "Chromium") && !matchMedia("(prefers-reduced-transparency: reduce)").matches;
const NS = "http://www.w3.org/2000/svg"; let host, uid = 0, ro, timer;
const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
function mapFor(w, h, r, bezel, lens) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"), im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const px = x + .5 - w / 2, py = y + .5 - h / 2;
    if (lens) { const u = px / (w / 2), v = py / (h / 2), q = Math.hypot(u, v), m = q < 1 ? 2 * Math.sqrt(1 - q * q) : 0, i = (y * w + x) * 4; d[i] = 128 - u * m * 127; d[i + 1] = 128 - v * m * 127; d[i + 2] = 128; d[i + 3] = 255; continue; }   // magnifier: strongest halfway, still at the rim
    const qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
    const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy), sd = len + Math.min(Math.max(qx, qy), 0) - r;   // distance to the edge, negative inside
    let nx = 0, ny = 0; if (len > 0) { nx = ox / len * Math.sign(px); ny = oy / len * Math.sign(py); } else if (qx > qy) nx = Math.sign(px); else ny = Math.sign(py);
    const k = Math.min(1, Math.max(0, 1 + sd / bezel)), m = k * k, i = (y * w + x) * 4;   // 0 in the flat middle, 1 at the rim
    d[i] = 128 - nx * m * 127; d[i + 1] = 128 - ny * m * 127; d[i + 2] = 128; d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0); return c.toDataURL();
}
function build(n) {
  const w = Math.round(n.offsetWidth), h = Math.round(n.offsetHeight), key = w + "x" + h; if (!w || !h || n._lg === key) return; n._lg = key;
  const r = Math.min(parseFloat(getComputedStyle(n).borderTopLeftRadius) || 0, w / 2, h / 2), bez = Math.min(+n.dataset.bezel || 26, h / 2), sc = +n.dataset.bend || 50, id = "lg" + ++uid;
  const f = el("filter", { id, x: 0, y: 0, width: w, height: h, filterUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
  f.append(el("feGaussianBlur", { in: "SourceGraphic", stdDeviation: n.dataset.frost ?? 3, result: "b" }), el("feImage", { href: mapFor(w, h, r, bez, "lens" in n.dataset), x: 0, y: 0, width: w, height: h, result: "m", preserveAspectRatio: "none" }));
  [["r", 1, "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"], ["g", .92, "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"], ["b", .84, "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"]].forEach(([c, k, m]) =>
    f.append(el("feDisplacementMap", { in: "b", in2: "m", scale: sc * k, xChannelSelector: "R", yChannelSelector: "G", result: "d" + c }), el("feColorMatrix", { in: "d" + c, type: "matrix", values: m, result: "c" + c })));
  f.append(el("feBlend", { in: "cr", in2: "cg", mode: "screen", result: "rg" }), el("feBlend", { in: "rg", in2: "cb", mode: "screen" }));
  host.append(f); n.style.backdropFilter = `url(#${id}) saturate(1.3)`; if (n._lgf) n._lgf.remove(); n._lgf = f;
}
export function glass(root = document) {
  if (!chromium) return;
  if (!host) { host = el("svg", { width: 0, height: 0, "aria-hidden": "true", style: "position:absolute" }); document.body.append(host); const q = new Set(); ro = new ResizeObserver(es => { es.forEach(e => q.add(e.target)); clearTimeout(timer); timer = setTimeout(() => { q.forEach(build); q.clear(); }, 80); }); }
  root.querySelectorAll(".lg").forEach(n => ro.observe(n));
}
