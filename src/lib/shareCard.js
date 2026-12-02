// Renders a personalized, shareable PNG card for a Nakshatra or Rashi result,
// sized for WhatsApp Status / Instagram Stories (1080x1920). Pure Canvas 2D —
// no new dependency.
//
// v1 of this card used the light "vedic" parchment palette and a generic
// geometric mandala (matching scripts/og-images.mjs, the build-time OG-image
// generator for Learn guides). That's the right look for an editorial guide
// card, but it made the share card itself flat and forgettable — it didn't
// look like Jyotishly's actual hero experience. This version uses the dark
// "cosmic" night-sky theme (see the [data-theme='cosmic'] tokens in
// src/index.css and the palette in components/sky/skyEngine.js) and real
// bespoke art instead of a stand-in: the Nakshatra's own star pattern (the
// same data that drives the living sky behind the whole app,
// lib/nakshatra/nakshatraData.js via getNakshatraData) for Nakshatra cards,
// and the landing page's zodiac wheel (components/landing/ZodiacWheel.jsx,
// ported to canvas) with the viewer's own sign lit up for Rashi cards.

import { getNakshatraData } from './nakshatra/nakshatraUtils.js';

const W = 1080;
const H = 1920;
const PAD = 72;

// Cosmic theme tokens (src/index.css [data-theme='cosmic']), as hex.
const BG_TOP = '#04101a';
const BG_BOTTOM = '#0a1a28';
const INK = '#e6f6f4';
const MUTED = '#96b6ba';
const ACCENT = '#2ee6c5'; // teal — feature constellation lines, wheel highlight
const FEATURE_STAR = '#9bf2a1'; // soft green — feature constellation stars
const LINE = '#1e384a';

// Same 12-sign order as components/chart/chartDataNormalizer.js ZODIAC_SIGNS
// and components/landing/ZodiacWheel.jsx's RASHIS array — kept local here so
// this module has no React/App dependency and can run off the main thread's
// DOM-free canvas just as easily as in a component.
const WESTERN_ORDER = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const RASHI_DEVANAGARI = ['मेष', 'वृषभ', 'मिथुन', 'कर्क', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुम्भ', 'मीन'];

let markImagePromise = null;
function loadMark() {
  if (!markImagePromise) {
    markImagePromise = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = '/brand/mark-dark.webp'; // the badge styled for dark backgrounds
    });
  }
  return markImagePromise;
}

// Deterministic PRNG so the same card always gets the same background star
// field instead of visibly re-rolling on every regeneration.
function mulberry32(seed) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function seedFrom(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Greedy word-wrap. Returns the y position after the last line drawn.
function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = Infinity) {
  const words = String(text).split(' ');
  let line = '';
  let lines = 1;
  let cursorY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(test).width > maxWidth) {
      if (lines >= maxLines) {
        let truncated = line;
        while (truncated && ctx.measureText(`${truncated}…`).width > maxWidth) {
          truncated = truncated.slice(0, -1);
        }
        ctx.fillText(`${truncated}…`, x, cursorY);
        return cursorY;
      }
      ctx.fillText(line, x, cursorY);
      line = word;
      cursorY += lineHeight;
      lines += 1;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cursorY);
  return cursorY;
}

function drawBackground(ctx, seedKey) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, BG_TOP);
  grad.addColorStop(1, BG_BOTTOM);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Faint twinkling field, same spirit as skyEngine.js's background star
  // layer — just a static scatter here, seeded so re-renders match.
  const rand = mulberry32(seedFrom(seedKey));
  ctx.save();
  for (let i = 0; i < 140; i += 1) {
    const x = rand() * W;
    const y = rand() * H;
    const r = rand() * 1.6 + 0.3;
    ctx.globalAlpha = rand() * 0.5 + 0.15;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawStar(ctx, x, y, r, glowR) {
  ctx.save();
  ctx.shadowColor = FEATURE_STAR;
  ctx.shadowBlur = glowR;
  ctx.fillStyle = FEATURE_STAR;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// The Nakshatra's own star pattern — the same NAKSHATRA_CONSTELLATIONS data
// that drives the living sky behind the whole app — scaled to fit centered
// in the given vertical band.
function drawNakshatraArt(ctx, nakshatraName, cy, maxR) {
  if (maxR <= 60) return;
  const def = getNakshatraData(nakshatraName);
  const xs = def.stars.map((s) => s.x);
  const ys = def.stars.map((s) => s.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;
  const scale = (maxR * 2 * 0.82) / Math.max(spanX, spanY);
  const cx0 = (minX + maxX) / 2;
  const cy0 = (minY + maxY) / 2;
  const toCanvas = (px, py) => [W / 2 + (px - cx0) * scale, cy + (py - cy0) * scale];

  // Constellation line path — parsed from the SVG path string (only M/L/Z
  // appear anywhere in nakshatraData.js), drawn with a soft glow pass then a
  // crisp pass, mirroring the teal "featureLine" look in skyEngine.js. Z has
  // to be honored explicitly or a constellation's outline is left open on
  // whichever edge closed the shape in the original SVG.
  const commands = def.path.match(/[MLZ][^MLZ]*/g) || [];
  const drawPath = () => {
    ctx.beginPath();
    for (const cmd of commands) {
      const type = cmd[0];
      if (type === 'Z') {
        ctx.closePath();
        continue;
      }
      const nums = cmd.slice(1).trim().split(/\s+/).filter(Boolean).map(Number);
      const [cx, cyy] = toCanvas(nums[0], nums[1]);
      if (type === 'M') {
        ctx.moveTo(cx, cyy);
      } else {
        ctx.lineTo(cx, cyy);
      }
    }
  };

  ctx.save();
  ctx.strokeStyle = ACCENT;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.globalAlpha = 0.5;
  ctx.shadowColor = ACCENT;
  ctx.shadowBlur = 18;
  ctx.lineWidth = 5;
  drawPath();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 2.5;
  drawPath();
  ctx.stroke();
  ctx.restore();

  for (const s of def.stars) {
    const [sx, sy] = toCanvas(s.x, s.y);
    const r = s.type === 'bright' ? 7 : s.type === 'secondary' ? 5.2 : 3.8;
    drawStar(ctx, sx, sy, r, r * 3.2);
  }
}

// The landing page's zodiac wheel, ported to canvas: 12 Rashi wedges with
// Devanagari labels and the 27-tick Nakshatra ring, with the viewer's own
// Rashi lit up in the feature teal instead of left the same muted line color
// as the other eleven.
function drawRashiWheel(ctx, westernSign, cy, maxR) {
  if (maxR <= 60) return;
  const activeIdx = WESTERN_ORDER.indexOf(westernSign);
  const R = maxR;
  const rOuter = R;
  const rInner = R * 0.848;
  const rLabel = R * 0.924;
  const rNak = R * 0.76;

  const polar = (r, deg) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [W / 2 + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const upright = (deg) => (deg > 90 && deg < 270 ? deg + 180 : deg);

  ctx.save();

  // Highlight wedge behind everything else, so the active sign reads first.
  if (activeIdx >= 0) {
    const a0 = ((activeIdx * 30 - 90) * Math.PI) / 180;
    const a1 = (((activeIdx + 1) * 30 - 90) * Math.PI) / 180;
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = ACCENT;
    ctx.beginPath();
    ctx.moveTo(W / 2, cy);
    ctx.arc(W / 2, cy, rOuter, a0, a1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.4;
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.arc(W / 2, cy, rOuter, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(W / 2, cy, rInner, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 12; i += 1) {
    const isActive = i === activeIdx;
    const [x1, y1] = polar(rInner, i * 30);
    const [x2, y2] = polar(rOuter, i * 30);
    ctx.save();
    ctx.strokeStyle = isActive ? ACCENT : LINE;
    ctx.globalAlpha = isActive ? 0.9 : 0.6;
    if (isActive) {
      ctx.shadowColor = ACCENT;
      ctx.shadowBlur = 10;
    }
    ctx.lineWidth = isActive ? 2.4 : 1.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();

    const [tx, ty] = polar(rLabel, i * 30 + 15);
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate((upright(i * 30 + 15) * Math.PI) / 180);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${isActive ? 600 : 400} ${isActive ? 30 : 24}px 'Noto Serif Devanagari', 'Fraunces', serif`;
    ctx.fillStyle = isActive ? FEATURE_STAR : MUTED;
    ctx.globalAlpha = isActive ? 1 : 0.75;
    if (isActive) {
      ctx.shadowColor = FEATURE_STAR;
      ctx.shadowBlur = 10;
    }
    ctx.fillText(RASHI_DEVANAGARI[i], 0, 0);
    ctx.restore();
  }

  // 27-tick Nakshatra ring, same proportion as ZodiacWheel.jsx.
  ctx.globalAlpha = 0.4;
  ctx.strokeStyle = LINE;
  ctx.setLineDash([2, 7]);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(W / 2, cy, rNak, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  for (let i = 0; i < 27; i += 1) {
    const [x1, y1] = polar(rNak * 0.94, (i * 360) / 27);
    const [x2, y2] = polar(rNak, (i * 360) / 27);
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Matches ZodiacWheel.jsx's own center disc (fill-accent/[0.06]) — kept
  // subtle so it reads as depth, not a competing shape next to the wedge.
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.arc(W / 2, cy, rInner * 0.56, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

async function render({ eyebrow, title, facts, body, footerNote, artKey, drawArt }) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  if (document.fonts?.load) {
    await Promise.all([
      document.fonts.load("600 30px 'Manrope'"),
      document.fonts.load("400 34px 'Manrope'"),
      document.fonts.load("500 92px 'Fraunces'"),
      document.fonts.load("400 24px 'Noto Serif Devanagari'"),
      document.fonts.load("600 30px 'Noto Serif Devanagari'"),
    ]).catch(() => {});
    await document.fonts.ready.catch(() => {});
  }

  drawBackground(ctx, artKey);
  ctx.textBaseline = 'alphabetic';

  let y = 150;
  const mark = await loadMark();
  if (mark) {
    ctx.drawImage(mark, PAD, y - 48, 60, 60);
  }
  ctx.fillStyle = INK;
  ctx.font = "500 44px 'Fraunces', serif";
  ctx.fillText('Jyotishly', PAD + (mark ? 78 : 0), y);

  y += 120;
  ctx.fillStyle = ACCENT;
  ctx.font = "600 30px 'Manrope', sans-serif";
  ctx.fillText(eyebrow.toUpperCase(), PAD, y);

  y += 86;
  ctx.fillStyle = INK;
  ctx.font = "500 92px 'Fraunces', serif";
  y = wrapText(ctx, title, PAD, y, W - PAD * 2, 102, 2);

  y += 90;
  const colGap = 28;
  const colW = (W - PAD * 2 - colGap) / 2;
  facts.forEach((fct, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const fx = PAD + col * (colW + colGap);
    const fy = y + row * 128;
    ctx.fillStyle = MUTED;
    ctx.font = "600 26px 'Manrope', sans-serif";
    ctx.fillText(fct.label.toUpperCase(), fx, fy);
    ctx.fillStyle = INK;
    ctx.font = "500 40px 'Fraunces', serif";
    wrapText(ctx, fct.value, fx, fy + 48, colW, 44, 1);
  });
  y += Math.ceil(facts.length / 2) * 128 + 60;

  ctx.fillStyle = MUTED;
  ctx.font = "400 34px 'Manrope', sans-serif";
  const bodyEndY = wrapText(ctx, body, PAD, y, W - PAD * 2, 48, 5);

  const gapTop = bodyEndY + 90;
  const gapBottom = H - 230;
  if (gapBottom - gapTop > 160) {
    const cy = (gapTop + gapBottom) / 2;
    const maxR = Math.min(360, (gapBottom - gapTop) / 2 - 10, W / 2 - 60);
    drawArt(ctx, cy, maxR);
  }

  ctx.fillStyle = ACCENT;
  ctx.font = "600 32px 'Manrope', sans-serif";
  ctx.fillText('jyotishly.com', PAD, H - 140);
  ctx.fillStyle = MUTED;
  ctx.font = "400 27px 'Manrope', sans-serif";
  ctx.fillText(footerNote, PAD, H - 98);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
}

export async function renderNakshatraCard(n, pada) {
  return render({
    eyebrow: 'My Moon Nakshatra',
    title: n.name,
    facts: [
      { label: 'Ruling planet', value: n.lord },
      { label: 'Symbol', value: n.symbol },
      { label: 'Deity', value: n.deity },
      { label: 'Pada', value: pada ? String(pada) : n.span },
    ],
    body: n.short,
    footerNote: 'Find your Nakshatra free — ask your Kundli anything at jyotishly.com',
    artKey: `nakshatra:${n.slug}`,
    drawArt: (ctx, cy, maxR) => drawNakshatraArt(ctx, n.name, cy, maxR),
  });
}

export async function renderRashiCard(r) {
  return render({
    eyebrow: 'My Moon Sign (Rashi)',
    title: `${r.name} · ${r.western}`,
    facts: [
      { label: 'Ruling planet', value: r.lord },
      { label: 'Symbol', value: r.symbol },
      { label: 'Element', value: r.element },
      { label: 'Quality', value: r.quality },
    ],
    body: r.short,
    footerNote: 'Find your Rashi free — ask your Kundli anything at jyotishly.com',
    artKey: `rashi:${r.slug}`,
    drawArt: (ctx, cy, maxR) => drawRashiWheel(ctx, r.western, cy, maxR),
  });
}
