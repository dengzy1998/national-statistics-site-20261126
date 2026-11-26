// StatAtlas chart builders. Hand-rolled SVG, no libraries. Each builder takes
// a container element and an options object and writes one inline SVG into
// it. Every mark carries a data-tip attribute; main.js turns those into the
// shared hover tooltip, so charts stay free of event wiring.

const CHART = {
  ink: "#1c2b4a",
  accent: "#c8401f",
  gold: "#b8860b",
  teal: "#1f6f6b",
  grid: "#e3dcc9",
  axisText: "#6b7280",
};

// Round a chart maximum up to a "nice" value so gridlines land on round
// numbers (1, 2, 2.5 or 5 times a power of ten).
function niceCeil(v) {
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Vertical bar chart. opts: { labels, values, format(v)->string, color,
// height, yLabel }. Bars grow from a zero baseline; value labels sit on top.
function barChart(el, opts) {
  const w = 720, h = opts.height || 300;
  const padL = 46, padR = 10, padT = 26, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const max = niceCeil(Math.max(...opts.values) * 1.08);
  const slot = iw / opts.values.length;
  const bw = Math.min(52, slot * 0.62);
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.aria || "bar chart")}">`;
  for (let g = 0; g <= 4; g++) {
    const y = padT + ih - (ih * g) / 4;
    const val = (max * g) / 4;
    s += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${CHART.grid}" stroke-width="1"/>`;
    s += `<text x="${padL - 7}" y="${y + 4}" class="axis" text-anchor="end">${esc(opts.format(val))}</text>`;
  }
  s += `<line x1="${padL}" y1="${padT + ih}" x2="${w - padR}" y2="${padT + ih}" stroke="${CHART.axisText}" stroke-width="1.2"/>`;
  opts.values.forEach((v, i) => {
    const bh = (v / max) * ih;
    const x = padL + slot * i + (slot - bw) / 2;
    const y = padT + ih - bh;
    const tip = `${opts.labels[i]}: ${opts.format(v)}${opts.tipSuffix || ""}`;
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="3" fill="${opts.color || CHART.accent}" data-tip="${esc(tip)}"><title>${esc(tip)}</title></rect>`;
    s += `<text x="${x + bw / 2}" y="${y - 7}" class="barval" text-anchor="middle">${esc(opts.format(v))}</text>`;
    s += `<text x="${x + bw / 2}" y="${h - 10}" class="axis" text-anchor="middle">${esc(opts.labels[i])}</text>`;
  });
  s += "</svg>";
  el.innerHTML = s;
}

// Line chart with a soft area fill and a dot per point. opts as barChart,
// plus optional min to set a non-zero baseline for tightly-ranged series.
function lineChart(el, opts) {
  const w = 720, h = opts.height || 300;
  const padL = 52, padR = 30, padT = 24, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const rawMin = Math.min(...opts.values), rawMax = Math.max(...opts.values);
  const span = rawMax - rawMin || 1;
  const min = opts.min !== undefined ? opts.min : Math.max(0, rawMin - span * 0.25);
  const max = opts.max !== undefined ? opts.max : niceCeil(rawMax + span * 0.12);
  const X = (i) => padL + (iw * i) / (opts.values.length - 1);
  const Y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.aria || "line chart")}">`;
  for (let g = 0; g <= 4; g++) {
    const val = min + ((max - min) * g) / 4;
    const y = Y(val);
    s += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${CHART.grid}" stroke-width="1"/>`;
    s += `<text x="${padL - 7}" y="${y + 4}" class="axis" text-anchor="end">${esc(opts.format(val))}</text>`;
  }
  const pts = opts.values.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
  s += `<polygon points="${padL},${padT + ih} ${pts} ${X(opts.values.length - 1)},${padT + ih}" fill="${opts.color || CHART.teal}" opacity="0.12"/>`;
  s += `<polyline points="${pts}" fill="none" stroke="${opts.color || CHART.teal}" stroke-width="2.5" stroke-linejoin="round"/>`;
  opts.values.forEach((v, i) => {
    const tip = `${opts.labels[i]}: ${opts.format(v)}${opts.tipSuffix || ""}`;
    s += `<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="#fff" stroke="${opts.color || CHART.teal}" stroke-width="2" data-tip="${esc(tip)}"><title>${esc(tip)}</title></circle>`;
    if (i === opts.values.length - 1 || i === 0) {
      s += `<text x="${X(i)}" y="${Y(v) - 10}" class="barval" text-anchor="middle">${esc(opts.format(v))}</text>`;
    }
    s += `<text x="${X(i)}" y="${h - 10}" class="axis" text-anchor="middle">${esc(opts.labels[i])}</text>`;
  });
  s += "</svg>";
  el.innerHTML = s;
}

// Horizontal bar chart for ranked lists. opts: { items: [{label, value,
// note}], format, color, max }.
function hBarChart(el, opts) {
  const rowH = 34, padT = 6, padB = 8, labelW = 108, valW = 86;
  const w = 720, h = padT + padB + opts.items.length * rowH;
  const iw = w - labelW - valW;
  const max = opts.max || Math.max(...opts.items.map((d) => d.value));
  let s = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.aria || "ranked bar chart")}">`;
  opts.items.forEach((d, i) => {
    const y = padT + i * rowH;
    const bw = Math.max(3, (d.value / max) * iw);
    const tip = `${d.label}: ${opts.format(d.value)}${d.note ? " · " + d.note : ""}`;
    s += `<text x="${labelW - 10}" y="${y + rowH / 2 + 4}" class="axis hlabel" text-anchor="end">${esc(d.label)}</text>`;
    s += `<rect x="${labelW}" y="${y + 7}" width="${bw}" height="${rowH - 14}" rx="3" fill="${d.color || opts.color || CHART.ink}" data-tip="${esc(tip)}"><title>${esc(tip)}</title></rect>`;
    s += `<text x="${labelW + bw + 8}" y="${y + rowH / 2 + 4}" class="barval">${esc(opts.format(d.value))}</text>`;
  });
  s += "</svg>";
  el.innerHTML = s;
}

// Donut chart with a legend rendered beside it as HTML. opts: { parts:
// [{label, detail, share, value}], colors }.
function donutChart(el, opts) {
  const size = 240, r = 92, cx = size / 2, cy = size / 2, width = 40;
  const colors = opts.colors || [CHART.teal, CHART.ink, CHART.gold];
  let angle = -Math.PI / 2;
  let s = `<svg viewBox="0 0 ${size} ${size}" class="donut" role="img" aria-label="sector shares donut chart">`;
  opts.parts.forEach((p, i) => {
    const sweep = (p.share / 100) * Math.PI * 2;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(angle + sweep), y2 = cy + r * Math.sin(angle + sweep);
    const large = sweep > Math.PI ? 1 : 0;
    const tip = `${p.label}: ${p.share}% (${p.value})`;
    s += `<path d="M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="${width}" data-tip="${esc(tip)}"><title>${esc(tip)}</title></path>`;
    angle += sweep;
  });
  s += `<text x="${cx}" y="${cy - 4}" class="donut-big" text-anchor="middle">2024</text>`;
  s += `<text x="${cx}" y="${cy + 18}" class="donut-small" text-anchor="middle">GDP by sector</text>`;
  s += "</svg>";
  const legend = opts.parts
    .map(
      (p, i) =>
        `<li><span class="swatch" style="background:${colors[i % colors.length]}"></span><span class="legend-label">${esc(p.label)} <em>${esc(p.detail)}</em></span><strong>${p.share}%</strong><span class="legend-value">${esc(p.value)}</span></li>`
    )
    .join("");
  el.innerHTML = `<div class="donut-wrap">${s}<ul class="legend">${legend}</ul></div>`;
}
