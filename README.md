# WordLink website

**Live site:** https://wordlink.ie · **Repo:** https://github.com/SutirthaBoss/wordlink-website (GitHub Pages, custom domain `wordlink.ie`)

A static website for **WordLink — English–Arabic Translation, Interpreting, Localisation & Intercultural Advisory** (Ireland).
It has no server and no database, so it runs **free on GitHub Pages** under the custom domain **wordlink.ie**.

| Page | File |
|---|---|
| Home (hero, explainer video, services, live Arabic RTL demo, FAQ) | `index.html` |
| Services (Translation, Interpreting, Localisation, Intercultural Advisory) | `services.html` |
| About (Adil Dennaoui, background, values) | `about.html` |
| Contact (phone, email, contact form) | `contact.html` |
| Get a Quote (quote form with file upload) | `quote.html` |
| Thank-you page after a form is sent / custom 404 | `thank-you.html`, `404.html` |
| **Full Arabic version** (right-to-left) of every page | `ar/` folder |

### It adapts to every visitor
- **Country**: detected privately from the visitor's time zone (no tracking, no cookies, no third-party lookup). The welcome bar, hero line and "Wherever you are" text change for Ireland, the UK/Europe, the Arab world or anywhere else.
- **Language**: visitors whose browser is set to Arabic go straight to the Arabic site on their first visit. Visitors located in an Arabic-speaking country get a one-tap "تصفّح بالعربية" button. The choice is remembered.
- **Phone number**: shows `089 233 7122` in Ireland and `+353 89 233 7122` everywhere else.
- **Live link card**: the visitor's local time beside Dublin time, the distance, the time difference and whether WordLink is open now. Visitors can change their country if it's wrong.
- **Office hours** for the "available now" badge are set at the top of `assets/js/experience.js` (`OFFICE`, currently Mon–Fri 09:00–18:00 Irish time).

### One-screen design
Every page is a single app-like screen. On laptops and desktops everything fits without scrolling: the layout and type scale with both window width and height, and it was tested at 1024×700, 1280×720, 1366×650, 1440×820, 1536×760 and 1920×960. Smaller windows scroll inside the screen area only. Phones get a bottom tab bar (Home · Services · About · Contact · Quote).

### Videos
- `assets/video/wordlink-explainer.mp4`: 1-minute intro (Home → "Watch 1-min intro").
- `assets/video/svc-translation.mp4`, `svc-interpreting.mp4`, `svc-localisation.mp4`, `svc-intercultural-advisory.mp4`: about 35 s each, one per service on the Services screen.
- All videos have English and Arabic subtitles, on-page transcripts, `VideoObject` schema and a video sitemap.

### Effects
Branded page transitions (a navy curtain with the gold arc), a floating English/Arabic letter constellation in the hero, a bilingual word marquee, magnetic buttons, 3D-tilt service cards, a scroll-drawn "how it works" line, a back-to-top button and Arabic captions on the video. All motion switches off for people who turn on "reduce motion" on their device.

---

## 1. Put it on GitHub Pages (free)

1. Create a free account at <https://github.com> and click **New repository**.
   - Name: `wordlink-website` (any name works). Visibility: **Public**. This is needed for free Pages.
2. Upload this folder's contents:
   - **Easiest:** on the new repo page click **uploading an existing file** and drag in everything in this folder **except** `videos/` and `src/` (they are optional source files). Make sure the `ar` folder is included. Click **Commit changes**.
   - **Or with git:**
     ```bash
     git init && git add . && git commit -m "WordLink website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/wordlink-website.git
     git push -u origin main
     ```
3. In the repo, go to **Settings → Pages**:
   - **Source:** *Deploy from a branch*
   - **Branch:** `main`, folder **/ (root)**, then **Save**.
4. After about a minute the site is live at `https://<your-username>.github.io/wordlink-website/`.

> The site is published from this repo to **https://wordlink.ie**. To publish changes: `node build.mjs`, then commit and push. GitHub Pages redeploys in about a minute.

## 2. Domain & DNS: how wordlink.ie is connected (done 3 Dec 2026)

`wordlink.ie` is registered with **Maxer** (maxer.ie). Its DNS is hosted for free on **Cloudflare**. The business card's `wordlinks.ie` (with an "s") was never registered, so the site uses **wordlink.ie** and **info@wordlink.ie** everywhere.

| Where | Setting |
|---|---|
| Maxer → wordlink.ie → Nameservers | Custom: `galilea.ns.cloudflare.com`, `rommy.ns.cloudflare.com` |
| Cloudflare → wordlink.ie → DNS (Free plan) | `A @ 185.199.108.153`, `A @ 185.199.109.153`, `A @ 185.199.110.153`, `A @ 185.199.111.153`, `CNAME www sutirthaboss.github.io`, all **DNS only** (grey cloud) |
| GitHub → Settings → Pages | Source `main` / root · Custom domain `wordlink.ie` (also the `CNAME` file) · Enforce HTTPS once the certificate is issued |

- **Propagation:** after the nameserver change, the .ie registry and resolvers update within minutes to a few hours, occasionally up to 24 h.
- **HTTPS:** GitHub issues a free certificate automatically once DNS resolves. Then tick **Enforce HTTPS** in Settings → Pages.
- **Keep the records "DNS only":** turning on Cloudflare's orange-cloud proxy stops GitHub from renewing the certificate.
- **Optional, recommended:** under your GitHub profile go to **Settings → Pages → Add a domain** and verify `wordlink.ie`. This stops anyone else from claiming it on GitHub.

### Email: info@wordlink.ie
The quote forms deliver to **info@wordlink.ie**, so that mailbox has to exist. The free option is **Cloudflare → wordlink.ie → Email → Email Routing**, which forwards info@wordlink.ie to an existing inbox such as Gmail. Cloudflare adds the MX/SPF records itself. Google Workspace or Microsoft 365 also work, using the MX records they give you.

## 3. Turn on the forms (one-time, free)

GitHub Pages can't process forms itself, so the Get a Quote form (English and Arabic) uses **[FormSubmit](https://formsubmit.co)**. It's free, needs no account, and supports file uploads. Submissions are emailed to **info@wordlink.ie**.

1. Once the site is live **and the info@wordlink.ie mailbox exists** (section 2, Email), send one test request from the **Get a Quote** page.
2. FormSubmit emails **info@wordlink.ie** an **"Activate form"** link. Click it. Do the same once for the Arabic quote form if asked.
3. That's it. Every enquiry now arrives in the inbox, with any uploaded files attached, and the visitor sees `thank-you.html`.

*Tip:* After activation, FormSubmit's email shows a random alias such as `https://formsubmit.co/abc123…`. To hide the email address from spam bots, replace `https://formsubmit.co/info@wordlink.ie` with that alias in `src/pages/quote.html` and `src/pages/ar/quote.html`, then rebuild (see section 5).

## 4. Search engines & AI search (SEO / GEO / AEO)

Already built in:
- Unique titles and descriptions, a canonical URL, Open Graph and Twitter cards on every page
- `schema.org` JSON-LD: `ProfessionalService` and `LocalBusiness`, `Person` (Adil), `Service` ×4, `FAQPage`, `VideoObject` and `BreadcrumbList`
- `sitemap.xml`, `robots.txt` (AI crawlers welcome) and `llms.txt` (a summary for AI assistants)
- Question-style FAQ headings with short direct answers, plus a video transcript

After launch:
1. Add the site to **Google Search Console** (<https://search.google.com/search-console>) and submit `https://wordlink.ie/sitemap.xml`.
2. Do the same in **Bing Webmaster Tools**. It also feeds ChatGPT and Copilot search.
3. Create a free **Google Business Profile** for WordLink with the same name, phone and website.

## 5. Editing the site

The header, footer, icons and SEO tags are shared, so pages are generated from `src/`:

```
src/partials/   header.html, footer.html, icons.html   (Arabic: src/partials/ar/)
src/pages/      one file per page (the content) + a small meta block at the top   (Arabic: src/pages/ar/)
assets/css/     styles.css (brand colours are at the top as CSS variables)
assets/js/      main.js (menu, forms, demo) · experience.js (location, language, clocks, effects)
```

After editing anything in `src/`, rebuild (needs Node.js 18+) and upload the changed `.html` files:

```bash
node build.mjs
```

Quick text changes can also be made directly in the root `.html` files. Just remember a later `node build.mjs` overwrites them from `src/`.

Preview locally:

```bash
python3 -m http.server 8080
```

…then open <http://localhost:8080>.

## 6. The explainer videos

The videos were made with [explainroo](https://www.explainroo.com) from the projects in `videos/` (`script.md` holds the narration and `scenes.js` the visuals). To change the wording and re-render one, for example:

```bash
npx --yes explainroo render videos/wordlink-explainer
```

Then copy the new `out/video.mp4` over the matching file in `assets/video/`, re-encoding it to 1280×720 if needed.

## 7. SEO results
Lighthouse (local build) gives **SEO 100**, **Accessibility 100** and **Best Practices 100** on the English and Arabic pages. Performance is 79–97 locally; GitHub Pages adds the compression the local server lacks.

## 8. Content standards (agreed with Adil)
- **Arabic service names** (use these everywhere: pages, menus, videos, subtitles):
  Translation **الترجمة التحريرية** · Interpreting **الترجمة الشفوية** · Localisation **التوطين** · Intercultural Advisory **المشورة الثقافية**.
  Interpreter = مترجم شفوي, Intercultural Adviser = مستشار ثقافي. Never use الترجمة الفورية or الاستشارات بين الثقافات.
- **Arabic is always right-to-left and right-aligned**, on every page and section, including Arabic shown on English pages. Any element with `lang="ar"` gets this automatically (rule at the end of `assets/css/app.css`), so always mark Arabic text with `lang="ar"`.
- **Adil's background, in this order:** IOM Ireland → Respond Housing Association → Facebook Ireland (Community Operations Analyst). Education: BA in Linguistics; CIOL certification.

## 9. Privacy & cookies (GDPR)
- `privacy.html` / `ar/privacy.html`: the Privacy & Cookie Policy, linked from the footer, the phone menu and the quote form's consent box.
- The site sets **no cookies** and has no analytics or trackers. It only keeps small settings in the browser's local storage (language, country, notice seen). Those are strictly necessary, so no consent banner with choices is required; a short notice explains this on the first visit.
- If you ever add analytics (Google Analytics, Meta Pixel…) or embed YouTube, you **must** add a real consent banner first and update the policy.
- Things Adil should confirm in the policy: the retention periods (12 months for unused quotes, 6 years for invoices) and that files are kept in password-protected accounts.
