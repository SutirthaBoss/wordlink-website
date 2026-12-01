// WordLink explainer. Brand: navy #14215E, gold #B8873F, teal #3FA59B, off-white #FAF8F3.
const NAVY = '#14215E';
const GOLD = '#B8873F';
const TEAL = '#2E8C83'; // a touch darker than the logo teal so it reads as text on off-white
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
      // teal dot over the dotless i, pops in after the word
      const dp = s.ease.outBack(s.clamp((life.local - 0.35) / 0.5, 0, 1));
      ctx.fillStyle = DOT;
      ctx.beginPath();
      ctx.arc(x0 + wa + wb / 2, base - size * 0.84, size * 0.085 * dp, 0, Math.PI * 2);
      ctx.fill();
      // gold arc, drawn left to right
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

// Arabic text drawn with the Arabic font, right to left.
function arabic(s, str, { x, y, size, color = TEAL, at, out }) {
  return s.text('\u202B' + str + '\u202C', { x, y, size, font: AR, color, at, out });
}

export default {
  hook(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    const xs = s.row(3, { width: w * 0.74 });
    const items = [
      { label: 'Letter from\nthe council', icon: 'mail', at: -1 },
      { label: "Doctor's\nadvice", icon: 'stethoscope', at: '#doctor' },
      { label: 'Tenancy\nagreement', icon: 'signature', at: '#tenancy' },
    ];
    items.forEach((it, i) => {
      s.box(it.label, {
        id: `doc${i}`, x: xs[i], y: top + h * 0.42, w: w * 0.27, size: u * 6.2,
        icon: it.icon, iconColor: NAVY, color: i === 1 ? GOLD : NAVY, at: it.at, out: '#lost',
      });
    });
    // When the languages don't meet, the meaning breaks.
    s.box('Hello', { id: 'en', x: left + w * 0.18, y: top + h * 0.42, size: u * 8.5, color: NAVY, at: '#lost' });
    s.text('مرحبا', { id: 'ar', x: left + w * 0.82, y: top + h * 0.4, size: u * 12, font: AR, color: TEAL, at: 'Arabic' });
    s.icon('unlink', { x: s.cx, y: top + h * 0.42, size: u * 17, color: '#B4432F', at: 'meaning' });
    s.text('Meaning gets *lost*', { x: s.cx, y: top + h * 0.8, size: u * 9, color: NAVY, mark: '#B4432F', at: 'lost' });
  },

  intro(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    logo(s, { x: s.cx, y: top + h * 0.2, size: u * 15, at: 0.2 });
    s.text('English  ·  Arabic  ·  Ireland', { x: s.cx, y: top + h * 0.39, size: u * 5.2, color: 'muted', at: 'English' });
    s.box('Adil Dennaoui', {
      id: 'adil', x: left + w * 0.2, y: top + h * 0.7, size: u * 6.2, icon: 'user-round', iconColor: NAVY,
      color: GOLD, at: '#founder',
    });
    s.text('Founder', { x: left + w * 0.2, y: top + h * 0.9, size: u * 4.6, color: 'muted', at: 'founder' });
    s.box('IOM Ireland', {
      id: 'iom', x: left + w * 0.72, y: top + h * 0.58, w: w * 0.44, size: u * 5.6, icon: 'globe', iconColor: NAVY,
      color: NAVY, at: '#iom',
    });
    s.box('Respond Housing Association', {
      id: 'respond', x: left + w * 0.72, y: top + h * 0.86, w: w * 0.44, size: u * 5.6, icon: 'house', iconColor: NAVY,
      color: NAVY, at: 'Respond',
    });
    s.arrow('adil', 'iom', { at: '#iom', color: GOLD, bend: -0.15 });
    s.arrow('adil', 'respond', { at: 'Respond', color: GOLD, bend: 0.15 });
  },

  services1(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    const cols = [left + w * 0.25, left + w * 0.75];
    const svc = [
      {
        name: 'Translation', ar: 'ترجمة', icon: 'file-text', at: '#translation',
        items: [
          { text: 'Documents', at: 'documents' },
          { text: 'Certificates', at: 'certificates' },
          { text: 'Reports', at: 'reports' },
        ],
      },
      {
        name: 'Interpreting', ar: 'ترجمة فورية', icon: 'mic', at: '#interpreting',
        items: [
          { text: 'Face to face', at: 'face#1' },
          { text: 'Phone', at: 'phone' },
          { text: 'Video', at: 'video' },
        ],
      },
    ];
    svc.forEach((v, i) => {
      const card = s.box(v.name, { x: cols[i], y: top + h * 0.2, w: w * 0.42, size: u * 7.5, icon: v.icon, iconColor: NAVY, color: GOLD, at: v.at });
      arabic(s, v.ar, { x: cols[i], y: card.bottom + u * 8, size: u * 7.5, at: v.at });
      s.list(v.items, { x: cols[i] - w * 0.17, y: card.bottom + u * 17, width: w * 0.34, size: u * 5.6, bullet: 'check', bulletColor: GOLD });
    });
    s.text('Accurate  ·  Confidential', { x: cols[0], y: top + h * 0.9, size: u * 4.8, color: 'muted', at: 'accurate' });
  },

  services2(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    const cols = [left + w * 0.25, left + w * 0.75];
    const svc = [
      {
        name: 'Localisation', ar: 'توطين', icon: 'monitor-smartphone', at: '#localisation',
        items: [
          { text: 'Websites', at: 'websites' },
          { text: 'Apps', at: 'apps' },
          { text: 'Marketing', at: 'marketing' },
        ],
      },
      {
        name: 'Intercultural Advisory', ar: 'استشارات ثقافية', icon: 'handshake', at: '#advisory',
        items: [
          { text: 'Your team', at: 'team' },
          { text: 'Arabic-speaking communities', at: 'communities' },
        ],
      },
    ];
    svc.forEach((v, i) => {
      const card = s.box(v.name, { x: cols[i], y: top + h * 0.2, w: w * 0.46, size: u * 7.5, icon: v.icon, iconColor: NAVY, color: GOLD, at: v.at });
      arabic(s, v.ar, { x: cols[i], y: card.bottom + u * 8, size: u * 7.5, at: v.at });
      s.list(v.items, { x: cols[i] - w * 0.2, y: card.bottom + u * 17, width: w * 0.4, size: u * 5.6, bullet: 'check', bulletColor: GOLD });
    });
  },

  steps(s) {
    const { top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    const xs = s.row(3, { width: w * 0.74 });
    const steps = [
      { label: 'Send your request', icon: 'send', at: '#send' },
      { label: 'Get a clear quote', icon: 'receipt-euro', at: '#quote' },
      { label: 'Accurate work\non time', icon: 'badge-check', at: '#deliver' },
    ];
    s.text('How it works', { x: s.cx, y: top + h * 0.08, size: u * 9, color: NAVY, at: 0 });
    steps.forEach((st, i) => {
      s.circle({ id: `n${i}`, x: xs[i], y: top + h * 0.42, r: u * 11, fill: i === 2 ? GOLD : NAVY, border: false, at: st.at });
      s.icon(st.icon, { x: xs[i], y: top + h * 0.42, size: u * 10, color: '#FFFFFF', at: st.at, sfx: false });
      s.text(st.label, { x: xs[i], y: top + h * 0.7, size: u * 6, color: NAVY, maxWidth: w * 0.3, at: st.at });
      if (i) s.arrow(`n${i - 1}`, `n${i}`, { at: st.at, color: GOLD });
    });
  },

  cta(s) {
    const { left, top, w, h } = s.safe;
    const u = Math.min(w, h) / 100;
    s.camera([]);
    s.text('Get a *free quote*', { x: s.cx, y: top + h * 0.08, size: u * 10, color: NAVY, at: 0 });
    s.box('wordlinks.ie', { id: 'web', x: left + w * 0.27, y: top + h * 0.34, size: u * 7.5, icon: 'globe', iconColor: NAVY, color: GOLD, at: 'wordlinks.ie' });
    s.box('089 233 7122', { id: 'tel', x: left + w * 0.73, y: top + h * 0.34, size: u * 7.5, icon: 'phone', iconColor: NAVY, color: GOLD, at: 'call' });
    logo(s, { x: s.cx, y: top + h * 0.66, size: u * 16, at: '#end' });
    s.text('Translation · Interpreting · Localisation · Intercultural Advisory', {
      x: s.cx, y: top + h * 0.95, size: u * 4.6, color: 'muted', at: 'understood',
    });
  },
};
