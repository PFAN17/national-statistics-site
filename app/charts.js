// charts.js — small hand-built SVG charts. No libraries: every chart is drawn
// from the data in data.js, so the site stays light and fully offline.

const RED = '#a93226';
const RED_LIGHT = '#c65a4a';
const GOLD = '#b98a1d';
const SLATE = '#5b6b7a';
const INK = '#23262b';
const GRID = '#ddd5c7';

// Vertical bar chart with a value label on each bar and a year label below.
// points: [{ label, value, display }]; opts: { width, height, unit, color, highlight }
export function barChart(points, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 260;
  const padL = 8;
  const padR = 8;
  const padT = 30;
  const padB = 28;
  const max = Math.max(...points.map((p) => p.value));
  const floor = 0;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const slot = innerW / points.length;
  const bw = Math.min(64, slot * 0.58);
  let bars = '';
  points.forEach((p, i) => {
    const bh = Math.max(2, ((p.value - floor) / (max - floor)) * innerH);
    const x = padL + slot * i + (slot - bw) / 2;
    const y = padT + innerH - bh;
    const fill = opts.highlight === i ? RED : opts.color || RED_LIGHT;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${fill}">`
      + `<title>${p.label}: ${p.display}</title></rect>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${p.display}</text>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="12" fill="${SLATE}">${p.label}</text>`;
  });
  const base = padT + innerH;
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Bar chart">`
    + `<line x1="${padL}" y1="${base}" x2="${w - padR}" y2="${base}" stroke="${GRID}" stroke-width="1"/>`
    + bars + `</svg>`;
}

// Line chart with dots and value labels. points: [{ label, value, display }].
export function lineChart(points, opts = {}) {
  const w = opts.width || 560;
  const h = opts.height || 260;
  const padL = 46;
  const padR = 16;
  const padT = 28;
  const padB = 28;
  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const padMin = min - span * 0.25;
  const padMax = max + span * 0.25;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const x = (i) => padL + (innerW * i) / (points.length - 1);
  const y = (v) => padT + innerH * (1 - (v - padMin) / (padMax - padMin));
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  let dots = '';
  points.forEach((p, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="5" fill="${opts.color || RED}">`
      + `<title>${p.label}: ${p.display}</title></circle>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${p.display}</text>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-size="12" fill="${SLATE}">${p.label}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Line chart">`
    + `<line x1="${padL}" y1="${padT + innerH}" x2="${w - padR}" y2="${padT + innerH}" stroke="${GRID}" stroke-width="1"/>`
    + `<path d="${line}" fill="none" stroke="${opts.color || RED}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + dots + `</svg>`;
}

// Donut chart with a centre label and a legend. parts: [{ label, value, display, color }].
export function donutChart(parts, opts = {}) {
  const size = opts.size || 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r * 0.62;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let offset = 0;
  let arcs = '';
  parts.forEach((p) => {
    const frac = p.value / total;
    const a0 = offset * Math.PI * 2 - Math.PI / 2;
    const a1 = (offset + frac) * Math.PI * 2 - Math.PI / 2;
    offset += frac;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    arcs += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${p.color}">`
      + `<title>${p.label}: ${p.display}</title></path>`;
  });
  let legend = '';
  parts.forEach((p) => {
    legend += `<span class="legend-item"><span class="legend-swatch" style="background:${p.color}"></span>${p.label} — ${p.display}</span>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart">${arcs}`
    + `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${opts.centre || ''}</text>`
    + `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${opts.centreSub || ''}</text>`
    + `</svg><div class="legend">${legend}</div></div>`;
}

// Horizontal bars. rows: [{ label, value, display, max }]; value is 0..max.
export function hbarChart(rows, opts = {}) {
  const w = opts.width || 560;
  const rowH = opts.rowHeight || 44;
  const labelW = opts.labelWidth || 150;
  const h = rows.length * rowH + 8;
  const barX = labelW + 8;
  const barW = w - barX - 150;
  let out = '';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(2, (r.value / r.max) * barW);
    out += `<text x="0" y="${y + 19}" font-size="13" fill="${INK}">${r.label}</text>`;
    out += `<rect x="${barX}" y="${y + 6}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${r.color || RED_LIGHT}">`
      + `<title>${r.label}: ${r.display}</title></rect>`;
    out += `<text x="${(barX + bw + 8).toFixed(1)}" y="${y + 20}" font-size="13" font-weight="700" fill="${INK}">${r.display}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Horizontal bar chart">${out}</svg>`;
}
