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

const NAME = 'Intercultural Advisory', AR_NAME = 'الاستشارات بين الثقافات';

export default {
  hook(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    const r = u * 28;
    s.circle({ x: s.cx - r * 0.6, y: top + h * 0.45, r, fill: 'rgba(20,33,94,.10)', stroke: NAVY, label: '', at: -1, overlap: true });
    s.text('Language', { x: s.cx - r * 1.0, y: top + h * 0.45, size: u * 5.2, color: NAVY, at: '#words' });
    s.circle({ x: s.cx + r * 0.6, y: top + h * 0.45, r, fill: 'rgba(184,135,63,.14)', stroke: GOLD, label: '', at: '#context', overlap: true });
    s.text('Context', { x: s.cx + r * 1.0, y: top + h * 0.45, size: u * 5.2, color: '#9A6E2E', at: '#context' });
    s.icon('heart-handshake', { x: s.cx, y: top + h * 0.45, size: u * 9, color: TEAL, at: 'half#2' });
    s.text('= *real communication*', { x: s.cx, y: top + h * 0.92, size: u * 6.2, color: NAVY, at: 'context' });
  },

  what(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.text(NAME, { x: s.cx, y: top + h * 0.07, size: u * 8.5, color: NAVY, at: 0 });
    arabic(s, AR_NAME, { x: s.cx, y: top + h * 0.21, size: u * 6.2, at: 0 });
    s.icon('users', { id: 'team', x: left + w * 0.18, y: top + h * 0.6, size: u * 15, color: NAVY, bg: 'circle', label: 'Your team', labelSize: u * 5.2, at: 'team' });
    s.icon('handshake', { id: 'hs', x: s.cx, y: top + h * 0.6, size: u * 15, color: '#FFFFFF', bg: GOLD, at: 'well' });
    s.icon('user-round', { id: 'client', x: left + w * 0.82, y: top + h * 0.6, size: u * 15, color: TEAL, bg: 'circle', label: 'Arabic-speaking clients', labelSize: u * 5.2, at: 'clients' });
    s.arrow('team', 'hs', { at: 'well', color: GOLD });
    s.arrow('client', 'hs', { at: 'clients', color: GOLD });
  },

  offers(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.list([
      { text: 'Practical briefings for front-line staff', icon: 'presentation', at: '#brief' },
      { text: 'Review of letters, services & processes for cultural fit', icon: 'clipboard-check', at: '#review' },
      { text: 'Help where misunderstandings have built up', icon: 'heart-handshake', at: '#help' },
    ], { x: left + w * 0.04, y: top + h * 0.26, width: w * 0.92, size: u * 7.2, gap: u * 8, bulletColor: GOLD });
  },

  roots(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    const xs = s.row(3, { width: w * 0.74 });
    const r = [
      { label: 'Housing', icon: 'house', at: 'housing' },
      { label: 'Migration', icon: 'globe', at: 'migration' },
      { label: 'Community', icon: 'users', at: 'community' },
    ];
    r.forEach((x, i) => s.box(x.label, { id: `r${i}`, x: xs[i], y: top + h * 0.22, size: u * 6, icon: x.icon, iconColor: NAVY, color: NAVY, at: x.at }));
    s.box('Ireland', { id: 'ie', x: s.cx, y: top + h * 0.72, size: u * 7.5, icon: 'map-pin', iconColor: '#FFFFFF', fill: TEAL, textColor: '#FFFFFF', border: false, at: 'Ireland' });
    r.forEach((x, i) => s.arrow(`r${i}`, 'ie', { at: 'Ireland', color: GOLD, bend: i === 0 ? 0.15 : i === 2 ? -0.15 : 0 }));
    s.text('Real-world experience', { x: s.cx, y: top + h * 0.95, size: u * 5, color: 'muted', at: 'real' });
  },

  cta(s) { cta(s, { name: NAME, ar: AR_NAME }); },
};
