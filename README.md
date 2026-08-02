# Chiropody Clinic Website

A static, single-page website template for a chiropodist / foot care clinic — plain HTML, CSS, and JavaScript only (no frameworks, no build step). All clinic-specific content (name, address, hours, services, etc.) lives in one JSON file, so you can update the site without touching any code.

## 1. Project structure

```
main-website/
├── index.html          Page markup (structure only — text comes from content.json)
├── css/
│   └── styles.css      All styling
├── js/
│   └── main.js         Fetches data/content.json and injects it into index.html
├── data/
│   └── content.json    ← Edit THIS file to change clinic name, address, hours, services, etc.
└── README.md            This file
```

`main.js` reads `data/content.json` on page load and fills in every piece of text, the navigation menu, the services grid, the foot care library, the hours table, and the footer. You should not need to edit `index.html`, `styles.css`, or `main.js` for routine content updates.

## 2. Editing the content

Open [`data/content.json`](data/content.json) in any text editor. It's grouped by section:

| JSON key | Controls |
|---|---|
| `site` | Page `<title>`, meta description, theme color |
| `clinic` | Clinic name, logo initials, phone, email, address, hours, social links |
| `nav` | Header/footer navigation links |
| `hero` | Homepage banner heading, subheading, call-to-action buttons, highlight badges |
| `about` | Introduction section — bio, credentials, stats |
| `services` | The "Our Services" cards grid |
| `footCareInfo` | The "Foot Care Library" patient-education accordion |
| `whyChooseUs` | The 4-point trust/benefits row |
| `location` | Hours & Location section text (parking/transit notes) |
| `contact` | Contact section heading/intro |
| `footer` | Footer disclaimer and copyright name |

**Placeholders to replace before publishing:** search the file for square brackets, e.g. `[Your Clinic Name]`, `[Chiropodist Name]`, `[123 Main Street, Suite 100]`, `(000) 000-0000`. Every one of these should be replaced with your real clinic details.

Notes on a few fields:
- `clinic.phoneHref` should be digits only with a country code, e.g. `"+14165551234"` — it's used to build `tel:` links.
- `clinic.address.mapQuery` is the text used to build a "Get Directions" Google Maps link — a full address works well here.
- Each item under `services.items` and `footCareInfo.items` supports an `icon` name. Available icons are defined in `js/main.js` at the top (`STROKE_PATHS` / `FILL_PATHS`) — reuse any existing key, or add a new SVG path there if you need a new icon.
- The JSON must stay valid (matching quotes/commas/brackets). If the page shows a "Content failed to load" message, you likely have a JSON syntax error — check it with a linter such as [jsonlint.com](https://jsonlint.com) or run `python -m json.tool data/content.json`.

## 3. Previewing locally

Because `main.js` loads `data/content.json` with `fetch()`, most browsers will **block that request if you just double-click `index.html`** (the `file://` protocol doesn't allow it). You need to serve the folder over `http://` instead. From inside the `main-website` folder, use any one of these:

**Python (already on most systems):**
```bash
python -m http.server 8000
```
Then open http://localhost:8000 in your browser.

**Node.js:**
```bash
npx serve .
```

**VS Code:** install the "Live Server" extension, right-click `index.html`, and choose **Open with Live Server**.

After editing `content.json`, just refresh the browser tab to see your changes (no build step needed).

## 4. Publishing with GitHub Pages

### Step 1 — Create a GitHub repository
1. Go to [github.com/new](https://github.com/new) and create a new repository (public repos get free GitHub Pages hosting).
2. Do **not** initialize it with a README (you already have one here) unless you plan to merge histories manually.

### Step 2 — Push this folder to GitHub
From inside the `main-website` folder:

```bash
git init
git add .
git commit -m "Initial commit: chiropody clinic website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. On GitHub, open your repository → **Settings** → **Pages** (left sidebar, under "Code and automation").
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. Under **Branch**, select `main` and folder `/ (root)`, then click **Save**.
4. Wait 1–2 minutes. GitHub will show your live URL at the top of the Pages settings screen, typically:
   ```
   https://<your-username>.github.io/<your-repo-name>/
   ```

### Step 4 (optional) — Custom domain
If you own a domain (e.g. `www.yourclinic.com`):
1. In the same **Settings → Pages** screen, enter it under **Custom domain** and save. This creates a `CNAME` file in your repo automatically.
2. At your domain registrar/DNS provider, add either:
   - A `CNAME` record pointing `www` to `<your-username>.github.io`, or
   - `A` records for the apex domain pointing to GitHub's Pages IP addresses (GitHub's docs list the current addresses: https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. Wait for DNS to propagate (can take up to 24 hours), then re-check the Pages settings page — GitHub will confirm once it's verified and offer to enforce HTTPS (recommended: turn this on).

### Step 5 — Updating the live site later
Any time you edit `data/content.json` (or anything else), just commit and push again:

```bash
git add .
git commit -m "Update clinic hours"
git push
```

GitHub Pages automatically rebuilds within a minute or two — no extra steps required, since this is a static site with no build process.

## 5. Accessibility & responsiveness

- The layout is fully responsive (mobile, tablet, desktop) using CSS Grid/Flexbox and media queries — no additional setup needed.
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), a "Skip to main content" link, and visible focus outlines are included for keyboard and screen-reader users.
- If you add real photos, always set a meaningful `alt` attribute.

## 6. Things intentionally left out

- **No contact form** — this is a static site with no backend, so a form can't actually deliver email on its own. The Contact section links directly to `tel:` and `mailto:` instead. If you want a working form later, consider a third-party form endpoint service (e.g. Formspree, Getform) and wire the form's `action` to it.
- **No embedded map iframe** — a "Get Directions" link opens Google Maps with your address instead, avoiding a third-party embed on the page. You can add a Google Maps `<iframe>` in the "Hours & Location" section of `index.html` if you'd prefer an inline map.
