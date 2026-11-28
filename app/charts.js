// Hand-written SVG chart helpers. No libraries: every chart is plain SVG
// built from the data, so the site works with no network and no dependencies.
const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs = {}, text = '') {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  if (text !== '') n.textContent = text;
  return n;
}
function svgRoot(w, h, label) {
  const s = el('svg', { viewBox: `0 0 ${w} ${h}`, class: 'chart', role: 'img', 'aria-label': label });
  return s;
}
function fmt(v, d = 1) { return v.toFixed(d); }

// Vertical bar chart. rows: [label, value]. opts: {height, color, unit, decimals}
export function barChart(rows, opts = {}) {
  const W = 640, H = opts.height || 300, pad = { l: 46, r: 12, t: 14, b: 34 };
  const max = Math.max(...rows.map((r) => r[1])) * 1.08;
  const s = svgRoot(W, H, opts.label || 'Bar chart');
  const bw = (W - pad.l - pad.r) / rows.length;
  rows.forEach(([label, value], i) => {
    const h = ((H - pad.t - pad.b) * value) / max;
    const x = pad.l + i * bw + bw * 0.14;
    s.appendChild(el('rect', { x: x.toFixed(1), y: (H - pad.b - h).toFixed(1), width: (bw * 0.72).toFixed(1), height: h.toFixed(1), rx: 3, fill: opts.color || '#0d5c4d' }));
    s.appendChild(el('text', { x: (x + bw * 0.36).toFixed(1), y: (H - pad.b - h - 6).toFixed(1), 'text-anchor': 'middle', 'font-size': 12, fill: '#14201d' }, fmt(value, opts.decimals ?? 1) + (opts.unit || '')));
    s.appendChild(el('text', { x: (x + bw * 0.36).toFixed(1), y: H - 12, 'text-anchor': 'middle', 'font-size': 11, fill: '#5a6b66' }, label));
  });
  s.appendChild(el('line', { x1: pad.l, y1: H - pad.b, x2: W - pad.r, y2: H - pad.b, stroke: '#e3ddd0' }));
  return s;
}

// Line chart. rows: [label, value].
export function lineChart(rows, opts = {}) {
  const W = 640, H = 300, pad = { l: 46, r: 16, t: 16, b: 34 };
  const vals = rows.map((r) => r[1]);
  const min = Math.min(0, ...vals) * 1.1, max = Math.max(...vals) * 1.1;
  const s = svgRoot(W, H, opts.label || 'Line chart');
  const X = (i) => pad.l + (i * (W - pad.l - pad.r)) / (rows.length - 1);
  const Y = (v) => pad.t + ((max - v) * (H - pad.t - pad.b)) / (max - min);
  const d = rows.map(([_, v], i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  s.appendChild(el('path', { d, fill: 'none', stroke: opts.color || '#0d5c4d', 'stroke-width': 2.5 }));
  rows.forEach(([label, v], i) => {
    s.appendChild(el('circle', { cx: X(i).toFixed(1), cy: Y(v).toFixed(1), r: 4, fill: '#fff', stroke: opts.color || '#0d5c4d', 'stroke-width': 2 }));
    s.appendChild(el('text', { x: X(i).toFixed(1), y: Y(v).toFixed(1) - 9, 'text-anchor': 'middle', 'font-size': 11, fill: '#14201d' }, fmt(v, 1) + (opts.unit || '%')));
    s.appendChild(el('text', { x: X(i).toFixed(1), y: H - 12, 'text-anchor': 'middle', 'font-size': 11, fill: '#5a6b66' }, label));
  });
  s.appendChild(el('line', { x1: pad.l, y1: Y(0).toFixed(1), x2: W - pad.r, y2: Y(0).toFixed(1), stroke: '#e3ddd0' }));
  return s;
}

// Donut chart. rows: [label, value, color].
export function donutChart(rows, opts = {}) {
  const W = 640, H = 320, cx = 170, cy = 160, r = 120, ir = 70;
  const total = rows.reduce((a, b) => a + b[1], 0);
  const s = svgRoot(W, H, opts.label || 'Donut chart');
  let a0 = -Math.PI / 2;
  rows.forEach(([label, value, color]) => {
    const a1 = a0 + (value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + ir * Math.cos(a1), y2 = cy + ir * Math.sin(a1);
    const x3 = cx + ir * Math.cos(a0), y3 = cy + ir * Math.sin(a0);
    s.appendChild(el('path', { d: `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${x3.toFixed(1)},${y3.toFixed(1)} Z`, fill: color }));
    a0 = a1;
  });
  const t = el('text', { x: cx, y: cy - 6, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: '#14201d' }, '100%');
  const t2 = el('text', { x: cx, y: cy + 18, 'text-anchor': 'middle', 'font-size': 12, fill: '#5a6b66' }, 'of generation');
  s.appendChild(t); s.appendChild(t2);
  rows.forEach(([label, value, color], i) => {
    const y = 40 + i * 40;
    s.appendChild(el('rect', { x: 330, y: y - 12, width: 14, height: 14, rx: 3, fill: color }));
    s.appendChild(el('text', { x: 352, y: y, 'font-size': 13, fill: '#14201d' }, `${label} — ${fmt(value, 1)}%`));
  });
  return s;
}

// Population pyramid. rows: [ageGroup, maleMillions, femaleMillions].
export function pyramidChart(rows) {
  const W = 640, H = 460, mid = 320, pad = { t: 10, b: 26 };
  const max = Math.max(...rows.flatMap((r) => [r[1], r[2]])) * 1.05;
  const s = svgRoot(W, H, 'Population pyramid, Indonesia 2024');
  const rh = (H - pad.t - pad.b) / rows.length;
  rows.forEach(([age, m, f], i) => {
    const y = pad.t + i * rh + 1;
    s.appendChild(el('rect', { x: (mid - (m / max) * 210).toFixed(1), y: y.toFixed(1), width: ((m / max) * 210).toFixed(1), height: (rh - 2).toFixed(1), fill: '#0d5c4d' }));
    s.appendChild(el('rect', { x: mid, y: y.toFixed(1), width: ((f / max) * 210).toFixed(1), height: (rh - 2).toFixed(1), fill: '#d98a1f' }));
    s.appendChild(el('text', { x: mid - 218, y: (y + rh / 2 + 4).toFixed(1), 'text-anchor': 'end', 'font-size': 11, fill: '#5a6b66' }, age));
  });
  s.appendChild(el('text', { x: mid - 105, y: H - 6, 'text-anchor': 'middle', 'font-size': 12, fill: '#0d5c4d', 'font-weight': 700 }, 'Men'));
  s.appendChild(el('text', { x: mid + 105, y: H - 6, 'text-anchor': 'middle', 'font-size': 12, fill: '#d98a1f', 'font-weight': 700 }, 'Women'));
  return s;
}
