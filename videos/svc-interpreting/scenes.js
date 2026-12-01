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

const NAME = 'Interpreting', AR_NAME = 'الترجمة الفورية';

export default {
  hook(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.icon('user-round', { x: left + w * 0.15, y: top + h * 0.55, size: u * 20, color: NAVY, bg: 'circle', at: -1 });
    s.icon('user-round', { x: left + w * 0.85, y: top + h * 0.55, size: u * 20, color: TEAL, bg: 'circle', at: 'people' });
    s.text('Hello', { x: left + w * 0.15, y: top + h * 0.2, size: u * 8, color: NAVY, bg: '#FFFFFF', padding: u * 2.5, radius: u * 3, at: 'two#2' });
    arabic(s, 'مرحبا', { x: left + w * 0.85, y: top + h * 0.19, size: u * 9, at: 'languages' });
    arc(s, { x1: left + w * 0.27, x2: left + w * 0.73, y: top + h * 0.55, lift: u * 13, at: '#one' });
    s.text('One conversation that *matters*', { x: s.cx, y: top + h * 0.9, size: u * 6.8, color: NAVY, at: '#one' });
  },

  what(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.text(NAME, { x: s.cx, y: top + h * 0.07, size: u * 9.5, color: NAVY, at: 0 });
    arabic(s, AR_NAME, { x: s.cx, y: top + h * 0.21, size: u * 6.5, at: 0 });
    s.text('Spoken English  ⇄  Arabic', { x: s.cx, y: top + h * 0.33, size: u * 5, color: 'muted', at: 'spoken' });
    s.box('Face to face', { id: 'f2f', x: left + w * 0.27, y: top + h * 0.58, w: w * 0.4, size: u * 6.5, icon: 'users', iconColor: NAVY, color: NAVY, at: '#f2f' });
    s.text('across Ireland', { x: left + w * 0.27, y: top + h * 0.78, size: u * 5.2, color: TEAL, at: 'Ireland' });
    s.box('Phone & video', { id: 'rem', x: left + w * 0.73, y: top + h * 0.58, w: w * 0.4, size: u * 6.5, icon: 'video', iconColor: NAVY, color: GOLD, at: '#remote' });
    s.text('anywhere', { x: left + w * 0.73, y: top + h * 0.78, size: u * 5.2, color: TEAL, at: 'anywhere' });
  },

  where(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    const xs = s.row(3, { width: w * 0.66 });
    const items = [
      { label: 'Appointments', icon: 'calendar-check', at: 'appointments' },
      { label: 'Meetings', icon: 'users', at: 'meetings' },
      { label: 'Interviews', icon: 'mic', at: 'interviews' },
      { label: 'Case work', icon: 'folder-open', at: 'case' },
      { label: 'Community settings', icon: 'house', at: '#community' },
    ];
    items.forEach((it, i) => {
      const row = i < 3 ? 0 : 1;
      const x = row === 0 ? xs[i] : s.cx + (i === 3 ? -1 : 1) * w * 0.2;
      s.box(it.label, { x, y: top + h * (row ? 0.68 : 0.3), w: w * (row ? 0.36 : 0.29), size: u * 5.2, icon: it.icon, iconColor: NAVY, color: i % 2 ? GOLD : NAVY, at: it.at });
    });
  },

  principle(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.icon('scale', { x: s.cx, y: top + h * 0.2, size: u * 16, color: NAVY, label: 'Impartial', labelSize: u * 6, at: '#impartial' });
    s.box('Everything said', { id: 'said', x: left + w * 0.18, y: top + h * 0.65, size: u * 5.6, icon: 'message-square-text', iconColor: NAVY, color: NAVY, at: '#everything' });
    s.box('Everything interpreted', { id: 'int', x: left + w * 0.78, y: top + h * 0.65, size: u * 5.6, icon: 'languages', iconColor: NAVY, color: GOLD, at: 'interpreted' });
    s.arrow('said', 'int', { at: 'interpreted', color: GOLD });
    s.text('Nothing added  ·  Nothing left out', { x: s.cx, y: top + h * 0.92, size: u * 5.8, color: TEAL, at: '#nothing' });
  },

  tip(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.icon('lightbulb', { x: left + w * 0.2, y: top + h * 0.45, size: u * 22, color: GOLD, bg: 'circle', at: '#tip' });
    s.text('Tip', { x: left + w * 0.2, y: top + h * 0.82, size: u * 7, color: NAVY, at: '#tip' });
    s.list([
      { text: 'Share the context', at: 'context' },
      { text: 'Share key terms beforehand', at: '#ready' },
    ], { x: left + w * 0.42, y: top + h * 0.3, width: w * 0.56, size: u * 6, bullet: 'check', bulletColor: GOLD });
  },

  cta(s) { cta(s, { name: NAME, ar: AR_NAME }); },
};
