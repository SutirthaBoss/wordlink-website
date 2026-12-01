# WordLink website

A static website for **WordLink — English–Arabic Translation, Interpreting, Localisation & Intercultural Advisory** (Ireland).
It has no server and no database, so it runs **free on GitHub Pages** under the custom domain **www.wordlinks.ie**.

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

> The `CNAME` file already contains `www.wordlinks.ie`, so GitHub will set up the custom domain automatically. Do step 2 below so it resolves.

## 2. Point the domain wordlinks.ie at GitHub (redirect)

Log in to wherever **wordlinks.ie** was bought (e.g. Blacknight, Register365, GoDaddy, Namecheap, Cloudflare) and open **DNS settings**. Add these records, and delete any old `A`/`CNAME` records for `@` and `www`:

| Type | Host / Name | Value |
|---|---|---|
| `CNAME` | `www` | `<your-username>.github.io` |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `AAAA` *(optional, IPv6)* | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |

Then, back in **GitHub → Settings → Pages**:

1. **Custom domain:** `www.wordlinks.ie`, then **Save**. GitHub runs a DNS check, which can take from a few minutes up to 24 hours.
2. Tick **Enforce HTTPS** once it becomes available. The free SSL certificate is issued automatically.

Result: `wordlinks.ie`, `http://…` and the `github.io` address all **redirect automatically** to `https://www.wordlinks.ie`.

*(Optional, recommended)* Under your GitHub profile go to **Settings → Pages → Add a domain** and verify `wordlinks.ie`. This stops anyone else from claiming it on GitHub.

## 3. Turn on the forms (one-time, free)

GitHub Pages can't process forms itself, so the Contact and Quote forms use **[FormSubmit](https://formsubmit.co)**. It's free, needs no account, and supports file uploads. Submissions are emailed to **info@wordlinks.ie**.

1. Once the site is live, send one test message from the **Contact** page.
2. FormSubmit emails **info@wordlinks.ie** an **"Activate form"** link. Click it. Do the same once for the **Quote** form if asked.
3. That's it. Every enquiry now arrives in the inbox, with any uploaded files attached, and the visitor sees `thank-you.html`.

*Tip:* After activation, FormSubmit's email shows a random alias such as `https://formsubmit.co/abc123…`. To hide the email address from spam bots, replace `https://formsubmit.co/info@wordlinks.ie` with that alias in `src/pages/contact.html` and `src/pages/quote.html`, then rebuild (see section 5).

## 4. Search engines & AI search (SEO / GEO / AEO)

Already built in:
- Unique titles and descriptions, a canonical URL, Open Graph and Twitter cards on every page
- `schema.org` JSON-LD: `ProfessionalService` and `LocalBusiness`, `Person` (Adil), `Service` ×4, `FAQPage`, `VideoObject` and `BreadcrumbList`
- `sitemap.xml`, `robots.txt` (AI crawlers welcome) and `llms.txt` (a summary for AI assistants)
- Question-style FAQ headings with short direct answers, plus a video transcript

After launch:
1. Add the site to **Google Search Console** (<https://search.google.com/search-console>) and submit `https://www.wordlinks.ie/sitemap.xml`.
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

## 6. The explainer video

`assets/video/wordlink-explainer.mp4` (64 s, with English captions in `.vtt`) was made with [explainroo](https://www.explainroo.com) from `videos/wordlink-explainer/` (`script.md` holds the narration and `scenes.js` the visuals). To change the wording and re-render:

```bash
npx --yes explainroo render videos/wordlink-explainer
```

Then copy the new `out/video.mp4` over `assets/video/wordlink-explainer.mp4`.
