// WordLink service explainer. Brand: navy #14215E, gold #B8873F, teal #3FA59B, off-white #FAF8F3.
const NAVY = '#14215E';
const GOLD = '#B8873F';
const TEAL = '#2E8C83';
const DOT = '#3FA59B';
const AR = 'hand';

// The WordLink wordmark: bold navy word, teal dot on the i, gold arc beneath.
function logo(s, { x, y, size, at, out, dur = 1.1 }) {
  const wEst = size * 3.9;
  return s.draw(
    { x, y, at, out, enter: 'fade', dur, box: { x: 0, y: size * 0.05, w: wEst, h: size * 1.45 } },
    (ctx, life) => {
      ctx.save();
      ctx.font = `700 ${size}px Outfit`;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      const a = 'WordL', b = 'ı', c = 'nk';
      const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width, wc = ctx.measureText(c).width;
      const total = wa + wb + wc;
      const x0 = -total / 2;
      const base = size * 0.3;
      ctx.fillStyle = NAVY;
      ctx.fillText(a, x0, base);
      ctx.fillText(b, x0 + wa, base);
      ctx.fillText(c, x0 + wa + wb, base);
      const dp = s.ease.outBack(s.clamp((life.local - 0.35) / 0.5, 0, 1));
      ctx.fillStyle = DOT;
      ctx.beginPath();
      ctx.arc(x0 + wa + wb / 2, base - size * 0.84, size * 0.085 * dp, 0, Math.PI * 2);
      ctx.fill();
      const ap = s.ease.inOut(s.clamp((life.local - 0.2) / 0.9, 0, 1));
      const ax = total * 0.4, ay = base + size * 0.42, lift = size * 0.2, t = size * 0.05;
      ctx.save();
      ctx.beginPath();
      ctx.rect(-ax - 10, ay - lift - 40, (ax * 2 + 20) * ap, lift + 80);
      ctx.clip();
      ctx.fillStyle = GOLD;
      ctx.beginPath();
      ctx.moveTo(-ax, ay);
      ctx.quadraticCurveTo(0, ay - lift * 2 - t, ax, ay);
      ctx.quadraticCurveTo(0, ay - lift * 2 + t, -ax, ay);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    },
  );
}

// Arabic text drawn natively right to left (canvas direction = rtl keeps the word order correct).
function arabic(s, str, { x, y, size, color = TEAL, at, out, id, align = 'center' }) {
  const lines = String(str).split('\n');
  const estW = Math.max(...lines.map((l) => l.length)) * size * 0.56;
  const lh = size * 1.55;
  const hgt = lines.length * lh;
  const bx = align === 'left' ? estW / 2 : align === 'right' ? -estW / 2 : 0;
  const opts = { x, y, at, out, enter: 'fade', dur: 0.5, box: { x: bx, y: 0, w: estW, h: hgt } };
  if (id) opts.id = id;
  return s.draw(opts, (ctx) => {
    ctx.save();
    ctx.font = `700 ${size}px "Noto Kufi Arabic"`;
    ctx.direction = 'rtl';
    ctx.textAlign = align === 'left' ? 'left' : align === 'right' ? 'right' : 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * lh));
    ctx.restore();
  });
}

// Gold arc between two points (a "link"), drawn left to right.
function arc(s, { x1, x2, y, lift, at, out, color = GOLD, width = 5 }) {
  const cx = (x1 + x2) / 2;
  return s.path(`M ${x1} ${y} Q ${cx} ${y - lift * 2} ${x2} ${y}`, { color, width, at, out });
}

// Title card used at the start of each service: icon, English name, Arabic name.
function titleCard(s, { name, ar, icon, at }) {
  const { top, h } = s.safe;
  const u = Math.min(s.safe.w, h) / 100;
  s.icon(icon, { x: s.cx, y: top + h * 0.2, size: u * 13, color: '#FFFFFF', bg: 'circle', bgScale: 1.5, at });
  const t = s.text(name, { x: s.cx, y: top + h * 0.47, size: u * 11, color: NAVY, at });
  arabic(s, ar, { x: s.cx, y: t.bottom + u * 8, size: u * 8, at });
  return t;
}

// Closing call to action (same on every service video).
function cta(s, { name, ar }) {
  const { left, top, w, h } = s.safe;
  const u = Math.min(w, h) / 100;
  s.camera([]);
  logo(s, { x: s.cx, y: top + h * 0.17, size: u * 13, at: 0 });
  s.text('Get a *free quote*', { x: s.cx, y: top + h * 0.45, size: u * 9.5, color: NAVY, at: 'free' });
  s.box('wordlinks.ie', { id: 'web', x: left + w * 0.3, y: top + h * 0.7, size: u * 6.8, icon: 'globe', iconColor: NAVY, color: GOLD, at: 'wordlinks.ie' });
  s.box('089 233 7122', { id: 'tel', x: left + w * 0.7, y: top + h * 0.7, size: u * 6.8, icon: 'phone', iconColor: NAVY, color: GOLD, at: 'wordlinks.ie' });
  s.text(name, { x: s.cx - u * 3, y: top + h * 0.93, size: u * 4.6, color: 'muted', align: 'right', at: 'wordlinks.ie' });
  s.circle({ x: s.cx, y: top + h * 0.93, r: u * 0.8, fill: GOLD, border: false, at: 'wordlinks.ie', sfx: false });
  arabic(s, ar, { x: s.cx + u * 3, y: top + h * 0.93, size: u * 4.4, align: 'left', at: 'wordlinks.ie' });
}

const NAME = 'Translation', AR_NAME = 'الترجمة التحريرية';

export default {
  hook(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    const xs = s.row(3, { width: w * 0.7 });
    const docs = [
      { label: 'Letter', icon: 'mail', at: -1 },
      { label: 'Certificate', icon: 'award', at: 'certificate' },
      { label: 'Report', icon: 'file-chart-pie', at: 'report' },
    ];
    docs.forEach((d, i) => {
      s.icon(d.icon, { x: xs[i], y: top + h * 0.26, size: u * 14, color: NAVY, bg: 'square', label: d.label, labelSize: u * 5.2, at: d.at, out: '#arabic' });
    });
    s.text('English', { id: 'en', x: left + w * 0.2, y: top + h * 0.55, size: u * 9, color: NAVY, at: '#arabic' });
    arabic(s, 'العربية', { id: 'ar', x: left + w * 0.8, y: top + h * 0.53, size: u * 11, at: '#arabic' });
    arc(s, { x1: left + w * 0.3, x2: left + w * 0.7, y: top + h * 0.55, lift: u * 10, at: '#arabic' });
    s.text('Every word *counts*', { x: s.cx, y: top + h * 0.86, size: u * 8, color: NAVY, at: 'every' });
  },

  what(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.text(NAME, { x: left + w * 0.25, y: top + h * 0.08, size: u * 9.5, color: NAVY, at: 0 });
    arabic(s, AR_NAME, { x: left + w * 0.25, y: top + h * 0.22, size: u * 6.5, at: 0 });
    s.list([
      { text: 'Letters', at: 'letters' },
      { text: 'Forms', at: 'forms' },
      { text: 'Tenancy documents', at: 'tenancy' },
      { text: 'Personal documents', at: 'personal' },
    ], { x: left + w * 0.04, y: top + h * 0.36, width: w * 0.42, size: u * 5.4, bullet: 'file-text', bulletColor: GOLD });
    s.circle({ id: 'ling', x: left + w * 0.6, y: top + h * 0.3, r: u * 11, fill: NAVY, border: false, at: '#linguist' });
    s.icon('user-pen', { x: left + w * 0.6, y: top + h * 0.3, size: u * 10, color: '#FFFFFF', at: '#linguist', sfx: false });
    s.text('Professional linguist', { x: left + w * 0.6 + u * 14, y: top + h * 0.3, size: u * 5, color: NAVY, align: 'left', at: '#linguist' });
    s.circle({ id: 'proof', x: left + w * 0.6, y: top + h * 0.72, r: u * 11, fill: GOLD, border: false, at: '#proof' });
    s.icon('file-check-corner', { x: left + w * 0.6, y: top + h * 0.72, size: u * 10, color: '#FFFFFF', at: '#proof', sfx: false });
    s.text('Proof-read\nagainst the source', { x: left + w * 0.6 + u * 14, y: top + h * 0.72, size: u * 5, color: NAVY, align: 'left', at: '#proof' });
    s.arrow('ling', 'proof', { at: '#proof', color: GOLD });
  },

  quality(s) {
    const { top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    const xs = s.row(3, { width: w * 0.78 });
    const q = [
      { label: 'Consistent\nterminology', icon: 'book-open', at: '#terms' },
      { label: 'Formatting\npreserved', icon: 'layout-template', at: '#format' },
      { label: 'Confidential', icon: 'lock', at: '#private' },
    ];
    q.forEach((it, i) => {
      s.circle({ x: xs[i], y: top + h * 0.35, r: u * 14, fill: i === 2 ? TEAL : NAVY, border: false, at: it.at });
      s.icon(it.icon, { x: xs[i], y: top + h * 0.35, size: u * 12, color: '#FFFFFF', at: it.at, sfx: false });
      s.text(it.label, { x: xs[i], y: top + h * 0.72, size: u * 6, color: NAVY, at: it.at });
    });
  },

  how(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.text('How it works', { x: s.cx, y: top + h * 0.08, size: u * 8, color: NAVY, at: 0 });
    s.line([[left + w * 0.1, top + h * 0.48], [left + w * 0.9, top + h * 0.48]], { color: '#D9CBB0', width: 4, at: 0 });
    const xs = [left + w * 0.17, s.cx, left + w * 0.83];
    const st = [
      { label: 'Send your document', icon: 'upload', at: '#send' },
      { label: 'Fixed quote', icon: 'receipt-euro', at: '#quote' },
      { label: 'Translation by email', icon: 'mail-check', at: '#deliver' },
    ];
    st.forEach((x, i) => {
      s.circle({ id: `s${i}`, x: xs[i], y: top + h * 0.48, r: u * 10, fill: i === 2 ? GOLD : NAVY, border: false, at: x.at });
      s.icon(x.icon, { x: xs[i], y: top + h * 0.48, size: u * 9, color: '#FFFFFF', at: x.at, sfx: false });
      s.text(x.label, { x: xs[i], y: top + h * 0.76, size: u * 5.4, color: NAVY, maxWidth: w * 0.28, at: x.at });
    });
  },

  cta(s) { cta(s, { name: NAME, ar: AR_NAME }); },
};
