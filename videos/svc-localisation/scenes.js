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

const NAME = 'Localisation', AR_NAME = 'التوطين';

// A simple page wireframe that mirrors from left-to-right to right-to-left as p goes 0 → 1.
function wireframe(s, { x, y, w, h, at, mirrorAt, out }) {
  return s.draw({ x, y, at, out, enter: 'fade', dur: 0.6, box: { x: 0, y: 0, w, h } }, (ctx) => {
    const t = mirrorAt == null ? 0 : s.ease.inOut(s.clamp((s.t - s.time(mirrorAt)) / 1.2, 0, 1));
    const L = -w / 2, T = -h / 2;
    // place a block: fx is its left edge as a fraction for LTR; mirrored version goes to 1 - fx - fw
    const bx = (fx, fw) => L + w * s.lerp(fx, 1 - fx - fw, t);
    ctx.save();
    // page
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = 'rgba(20,33,94,.18)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(L, T, w, h, 22); ctx.fill(); ctx.stroke();
    // header bar
    ctx.fillStyle = NAVY;
    ctx.beginPath(); ctx.roundRect(L, T, w, h * 0.16, [22, 22, 0, 0]); ctx.fill();
    // logo block + nav dots
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(bx(0.05, 0.18), T + h * 0.05, w * 0.18, h * 0.06, 8); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(bx(0.6 + i * 0.12, 0.09), T + h * 0.065, w * 0.09, h * 0.03, 6); ctx.fill(); }
    // image block
    ctx.fillStyle = 'rgba(63,165,155,.25)'; ctx.beginPath(); ctx.roundRect(bx(0.05, 0.38), T + h * 0.24, w * 0.38, h * 0.42, 14); ctx.fill();
    ctx.fillStyle = DOT; ctx.beginPath(); ctx.arc(bx(0.05, 0.38) + w * 0.19, T + h * 0.45, h * 0.07, 0, Math.PI * 2); ctx.fill();
    // text lines (anchored to the reading edge)
    ctx.fillStyle = 'rgba(20,33,94,.75)';
    const lines = [0.42, 0.36, 0.4, 0.3];
    lines.forEach((lw, i) => { ctx.beginPath(); ctx.roundRect(bx(0.5 + (0.45 - lw) * t * 0 , lw) + (t > 0 ? 0 : 0), T + h * (0.26 + i * 0.09), w * lw, h * 0.045, 6); ctx.fill(); });
    // button
    ctx.fillStyle = GOLD; ctx.beginPath(); ctx.roundRect(bx(0.5, 0.2), T + h * 0.68, w * 0.2, h * 0.09, 20); ctx.fill();
    // footer
    ctx.fillStyle = 'rgba(20,33,94,.12)'; ctx.beginPath(); ctx.roundRect(L + w * 0.05, T + h * 0.85, w * 0.9, h * 0.06, 8); ctx.fill();
    ctx.restore();
  });
}

export default {
  hook(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    wireframe(s, { x: left + w * 0.3, y: top + h * 0.48, w: w * 0.48, h: h * 0.7, at: -1 });
    s.text('English ✓', { x: left + w * 0.3, y: top + h * 0.95, size: u * 5.4, color: TEAL, at: 'works' });
    s.box('Translation alone', { id: 'alone', x: left + w * 0.78, y: top + h * 0.35, size: u * 5.6, icon: 'languages', iconColor: NAVY, color: NAVY, at: 'translation' });
    s.text('is *not enough*', { x: left + w * 0.78, y: top + h * 0.58, size: u * 6.5, color: NAVY, mark: '#B4432F', at: 'enough' });
    arabic(s, 'للقرّاء العرب', { x: left + w * 0.78, y: top + h * 0.78, size: u * 6.5, at: 'Arabic' });
  },

  what(s) {
    const { top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.text(NAME, { x: s.cx, y: top + h * 0.07, size: u * 9.5, color: NAVY, at: 0 });
    arabic(s, AR_NAME, { x: s.cx, y: top + h * 0.21, size: u * 7, at: 0 });
    const xs = s.row(4, { width: w * 0.86 });
    const it = [
      { label: 'Websites', icon: 'monitor', at: 'websites' },
      { label: 'Apps', icon: 'smartphone', at: 'apps' },
      { label: 'Leaflets', icon: 'file-text', at: 'leaflets' },
      { label: 'Campaigns', icon: 'megaphone', at: 'campaigns' },
    ];
    it.forEach((x, i) => s.icon(x.icon, { x: xs[i], y: top + h * 0.55, size: u * 12, color: i % 2 ? GOLD : NAVY, bg: 'square', label: x.label, labelSize: u * 5.2, at: x.at }));
    s.text('for Arabic-speaking audiences', { x: s.cx, y: top + h * 0.93, size: u * 5.4, color: TEAL, at: '#audience' });
  },

  rtl(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    wireframe(s, { x: s.cx, y: top + h * 0.5, w: w * 0.48, h: h * 0.74, at: 0, mirrorAt: '#mirror' });
    s.text('LTR  →', { x: left + w * 0.08, y: top + h * 0.5, size: u * 6, color: 'muted', at: 0, out: '#mirror' });
    s.text('←  RTL', { x: left + w * 0.92, y: top + h * 0.5, size: u * 6, color: GOLD, at: 'mirrored' });
    arabic(s, 'من اليمين\nإلى اليسار', { x: left + w * 0.9, y: top + h * 0.68, size: u * 4.4, at: 'mirrored' });
  },

  details(s) {
    const { top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    const xs = [s.cx - w * 0.31, s.cx, s.cx + w * 0.31];
    const d = [
      { label: 'Natural,\nculturally fitting\nwording', icon: 'message-square-text', at: '#words' },
      { label: 'Dates, numbers\n& names', icon: 'calendar', at: '#dates' },
      { label: 'Final check\nin context', icon: 'scan-eye', at: '#check' },
    ];
    d.forEach((x, i) => {
      s.box(x.label, { x: xs[i], y: top + h * 0.5, w: w * 0.27, h: h * 0.5, size: u * 5.6, icon: x.icon, iconSize: u * 13, iconColor: i === 2 ? GOLD : NAVY, color: i === 2 ? GOLD : NAVY, at: x.at });
    });
  },

  cta(s) { cta(s, { name: NAME, ar: AR_NAME }); },
};
