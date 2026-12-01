// WordLink static site builder — no dependencies.
// Edit files in src/, then run:  node build.mjs
// Output: English pages in the project root, Arabic pages in /ar/ (ready for GitHub Pages).
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const SITE = "https://www.wordlinks.ie";
const read = (p) => readFileSync(join(root, p), "utf8");

const LANGS = {
  en: {
    htmlLang: "en-IE", dir: "ltr", ogLocale: "en_IE", ogAlt: "ar_AR",
    srcDir: "src/pages", outDir: "", prefix: "",
    header: "src/partials/header.html", footer: "src/partials/footer.html",
    skip: "Skip to content", homeCrumb: "Home",
    fonts: "family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Noto+Naskh+Arabic:wght@500;600&family=Outfit:wght@300;400;500;600;700",
  },
  ar: {
    htmlLang: "ar", dir: "rtl", ogLocale: "ar_AR", ogAlt: "en_IE",
    srcDir: "src/pages/ar", outDir: "ar", prefix: "../",
    header: "src/partials/ar/header.html", footer: "src/partials/ar/footer.html",
    skip: "تخطَّ إلى المحتوى", homeCrumb: "الرئيسية",
    fonts: "family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Noto+Naskh+Arabic:wght@500;600;700&family=Outfit:wght@400;500;600;700",
  },
};

const icons = read("src/partials/icons.html");
const VER = Date.now().toString(36); // cache-busting for CSS/JS after each build
// Bundle + minify CSS (one request instead of two)
const minCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};,>])\s*/g, "$1").replace(/;}/g, "}").trim();
writeFileSync(join(root, "assets/css/site.min.css"), minCss(read("assets/css/styles.css") + "\n" + read("assets/css/app.css")));

// Organisation-wide structured data (every page)
const org = {
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": `${SITE}/#business`,
  name: "WordLink",
  alternateName: ["WordLink Translation & Language Services", "وورد لينك لخدمات الترجمة واللغات"],
  description:
    "English–Arabic translation, interpreting, localisation and intercultural advisory services in Ireland, founded by Adil Dennaoui. Remote interpreting and translation for clients worldwide.",
  url: `${SITE}/`,
  logo: `${SITE}/assets/img/logo.png`,
  image: `${SITE}/assets/img/og-image.jpg`,
  email: "info@wordlinks.ie",
  telephone: "+353 89 233 7122",
  address: { "@type": "PostalAddress", addressCountry: "IE" },
  areaServed: [{ "@type": "Country", name: "Ireland" }, { "@type": "Place", name: "Worldwide (remote services)" }],
  knowsLanguage: ["en", "ar"],
  founder: { "@id": `${SITE}/about.html#adil-dennaoui` },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+353 89 233 7122",
    email: "info@wordlinks.ie",
    availableLanguage: ["English", "Arabic"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Language services",
    itemListElement: [
      ["Translation", "translation"],
      ["Interpreting", "interpreting"],
      ["Localisation", "localisation"],
      ["Intercultural Advisory", "intercultural-advisory"],
    ].map(([name, id]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", "@id": `${SITE}/services.html#${id}`, name },
    })),
  },
};

const website = (lang) => ({
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: "WordLink",
  inLanguage: ["en-IE", "ar"],
  publisher: { "@id": `${SITE}/#business` },
});

const NAV = ["home", "services", "about", "contact", "quote"];

function fill(html, nav, alt) {
  for (const key of NAV) html = html.replaceAll(`{{current:${key}}}`, key === nav ? ' aria-current="page"' : "");
  return html.replaceAll("{{alt}}", alt);
}

function crumbs(meta, L, lang) {
  const home = lang === "ar" ? `${SITE}/ar/` : `${SITE}/`;
  const list = [{ name: L.homeCrumb, url: home }];
  if (meta.path !== "/" && meta.path !== "/ar/") list.push({ name: meta.crumb, url: SITE + meta.path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: list.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
}

const enPath = (f) => (f === "index.html" ? "/" : `/${f}`);
const arPath = (f) => (f === "index.html" ? "/ar/" : `/ar/${f}`);

function page(lang, file, hasTwin) {
  const L = LANGS[lang];
  const src = read(join(L.srcDir, file));
  const m = src.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
  if (!m) throw new Error(`${lang}/${file}: missing <!--meta {...} --> block`);
  const meta = JSON.parse(m[1]);
  meta.lang = lang;
  meta.file = file;
  meta.twin = hasTwin;
  const body = src.slice(m[0].length).replace(/(poster="[^"]*?-poster)\.jpg"/g, '$1.webp"');
  const url = SITE + meta.path;
  const graph = [org, website(lang), crumbs(meta, L, lang), ...(meta.schema || [])];
  const jsonld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

  // Relative link to the same page in the other language (used by the language switch)
  const alt = lang === "en" ? (hasTwin ? `ar/${file}` : "ar/index.html") : hasTwin ? `../${file}` : "../index.html";
  const hreflang = hasTwin
    ? `<link rel="alternate" hreflang="en" href="${SITE}${enPath(file)}">
<link rel="alternate" hreflang="ar" href="${SITE}${arPath(file)}">
<link rel="alternate" hreflang="x-default" href="${SITE}${enPath(file)}">`
    : "";
  const p = L.prefix;

  const html = `<!doctype html>
<html lang="${L.htmlLang}" dir="${L.dir}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.title}</title>
<meta name="description" content="${meta.description}">
<link rel="canonical" href="${url}">
${hreflang}
<meta name="robots" content="${meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
<meta name="theme-color" content="#14215e">
<meta name="author" content="Adil Dennaoui">
<meta name="geo.region" content="IE">
<meta name="twitter:title" content="${meta.ogTitle || meta.title}">
<meta name="twitter:description" content="${meta.description}">
<meta name="twitter:image" content="${SITE}/assets/img/og-image.jpg">
<meta property="og:type" content="website">
<meta property="og:site_name" content="WordLink">
<meta property="og:locale" content="${L.ogLocale}">
<meta property="og:locale:alternate" content="${L.ogAlt}">
<meta property="og:title" content="${meta.ogTitle || meta.title}">
<meta property="og:description" content="${meta.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/img/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="WordLink — Translation, Interpreting, Localisation and Intercultural Advisory">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${p}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${p}assets/img/apple-touch-icon.png">
<link rel="manifest" href="${p}site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?${L.fonts}&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?${L.fonts}&display=swap"></noscript>
<link rel="stylesheet" href="${p}assets/css/site.min.css?v=${VER}">
<script>document.documentElement.dataset.page=${JSON.stringify(file)};${lang === "en" && hasTwin ? `try{if(!localStorage.getItem("wl-lang")&&/^ar\\b/i.test((navigator.languages&&navigator.languages[0])||navigator.language||"")){localStorage.setItem("wl-lang","ar");location.replace(${JSON.stringify(alt)}+location.hash)}}catch(e){}` : ""}try{if(sessionStorage.getItem("wl-nav")){sessionStorage.removeItem("wl-nav");document.documentElement.classList.add("is-arriving");setTimeout(function(){document.documentElement.classList.remove("is-arriving")},1200)}}catch(e){}</script>
<script type="application/ld+json">${jsonld}</script>
</head>
<body class="app">
<a class="skip-link" href="#main">${L.skip}</a>
${icons}
${fill(read(L.header), meta.nav, alt)}
<main id="main" class="app-main">
${body.trim()}
${fill(read(L.footer), meta.nav, alt).replace("<!--/main-->", "</main>")}
<script src="${p}assets/js/main.js?v=${VER}" defer></script>
<script src="${p}assets/js/experience.js?v=${VER}" defer></script>
</body>
</html>
`;
  return { html, meta };
}

const list = (dir) => (existsSync(join(root, dir)) ? readdirSync(join(root, dir)).filter((f) => f.endsWith(".html")) : []);
const enFiles = list(LANGS.en.srcDir);
const arFiles = list(LANGS.ar.srcDir);
const built = [];

for (const [lang, files] of [["en", enFiles], ["ar", arFiles]]) {
  const L = LANGS[lang];
  const twins = lang === "en" ? arFiles : enFiles;
  if (L.outDir) mkdirSync(join(root, L.outDir), { recursive: true });
  for (const f of files) {
    let { html, meta } = page(lang, f, twins.includes(f) && f !== "404.html");
    // 404.html is served at any URL on GitHub Pages, so make its links root-absolute.
    if (f === "404.html") html = html.replace(/(href|src)="(?!https?:|mailto:|tel:|#|\/)([^"]+)"/g, '$1="/$2"');
    writeFileSync(join(root, L.outDir, f), html);
    built.push(meta);
    console.log("built", join(L.outDir, f));
  }
}

// sitemap.xml with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const esc = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const isoSecs = (d) => { const m = /PT(?:(\d+)M)?(?:(\d+)S)?/.exec(d || ""); return m ? (+(m[1] || 0)) * 60 + (+(m[2] || 0)) : 0; };
const videos = (m) =>
  (m.schema || [])
    .filter((x) => x["@type"] === "VideoObject")
    .map(
      (v) =>
        `\n    <video:video>\n      <video:thumbnail_loc>${esc(v.thumbnailUrl)}</video:thumbnail_loc>\n      <video:title>${esc(v.name)}</video:title>\n      <video:description>${esc(v.description)}</video:description>\n      <video:content_loc>${esc(v.contentUrl)}</video:content_loc>\n      <video:duration>${isoSecs(v.duration)}</video:duration>\n      <video:publication_date>${v.uploadDate}</video:publication_date>\n      <video:family_friendly>yes</video:family_friendly>\n    </video:video>`
    )
    .join("");
const alternates = (m) =>
  m.twin
    ? `\n    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${enPath(m.file)}"/>\n    <xhtml:link rel="alternate" hreflang="ar" href="${SITE}${arPath(m.file)}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${enPath(m.file)}"/>`
    : "";
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${built
  .filter((m) => !m.noindex)
  .sort((a, b) => (a.lang === b.lang ? (a.order || 9) - (b.order || 9) : a.lang === "en" ? -1 : 1))
  .map(
    (m) =>
      `  <url>\n    <loc>${SITE}${m.path}</loc>${alternates(m)}${videos(m)}\n    <lastmod>${today}</lastmod>\n    <priority>${m.path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`
  )
  .join("\n")}
</urlset>
`;
writeFileSync(join(root, "sitemap.xml"), sm);
console.log("built sitemap.xml");
