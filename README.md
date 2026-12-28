# Personal Portfolio — Md. Rahadul Islam

A responsive AI and machine learning portfolio with dark and light themes, a printable CV and a meeting request page. The site is plain HTML, CSS and JavaScript; no build step, server or database is required.

**Live website:** https://rahadul231.github.io/rahadul-portfolio/

## 1. Edit directly from GitHub

1. Open [this repository](https://github.com/rahadul231/rahadul-portfolio) and select the `main` branch.
2. Open the file you want to change. Click the pencil icon (Edit this file).
3. Find the relevant section using the comments, section ID or heading listed below. Edit the text or link rather than deleting surrounding HTML tags.
4. Review the change, enter a clear commit message and commit to `main`. For larger changes, create a branch first and merge after review.
5. Check the GitHub Actions **pages build and deployment** run. Once it succeeds, refresh the live website to see the changes.

The HTML comments (`<!-- ... -->`), CSS comments (`/* ... */`) and JavaScript comments explain where to edit. They do not appear as visible page content. All text edits must be saved in UTF-8.

## 2. File map

| File | What to edit |
| --- | --- |
| [`index.html`](index.html) | Homepage content, navigation, profile, projects, certificates and contact links |
| [`cv.html`](cv.html) | Public CV and printable sections; update separately when homepage facts change |
| [`booking.html`](booking.html) | Meeting request form, platform picker and page text |
| [`css/styles.css`](css/styles.css) | Both themes, typography, responsive layout, cards, print styles and buttons |
| [`js/theme-init.js`](js/theme-init.js) | Restores the saved theme before display |
| [`js/scripts.js`](js/scripts.js) | Theme switches, mobile navigation, active sections and optional analytics |
| [`js/certificates.js`](js/certificates.js) | Certificate category filters and displayed count |
| [`js/booking.js`](js/booking.js) | Meeting validation, platform links, selector and message preparation |
| [`profile-portrait.webp`](profile-portrait.webp) | Main profile image |
| [`cv-portrait.webp`](cv-portrait.webp) | CV image, including print output |
| [`favicon.png`](favicon.png) | Browser tab icon |
| [`sitemap.xml`](sitemap.xml) | Public canonical page URLs for search engine discovery |

Keep `.nojekyll`, `googlece88e1be3430942d.html` (Google Search Console verification) and `LICENSE-TEMPLATE` intact.

## 3. Update the homepage (`index.html`)

Search for the uppercase section comments or the exact section IDs below. Use the existing HTML structure and class names for consistent styling.

| Section | ID | How to update |
| --- | --- | --- |
| About / hero | `about` | Edit your name in `about-title`, role, location, introduction and profile links. Also update the sidebar `brand-name` if your display name changes. |
| Education | `education` | Edit or duplicate an `article` with class `timeline-item`; keep degree, institution, dates and grade together. |
| Internships & training | `internships` | Edit the `timeline-item` title, organization, description, list of duties, and date/completion status. |
| Research | `research` | Edit or duplicate a `feature-card`, including the research title, summary and repository `href`. |
| Projects | `projects` | Duplicate one `project-card` article and update the title, description and GitHub/Kaggle URLs. |
| Skills | `skills` | Edit the `tag` spans in the appropriate `feature-card`. |
| Achievements | `achievements` | Duplicate a timeline entry and add the verified contest title, result, organization and date. |
| Leadership | `leadership` | Update roles, organizations and date ranges in the leadership or activity timeline. |
| Certificates | `certificates` | Duplicate a `certificate-card`, choose a valid category and update the certificate count. |
| Contact | `contact` | Edit links for booking, email, GitHub, LinkedIn, X and Kaggle. |

The navigation links in `#sideNav` point to these exact IDs. If you add or rename a section, update its menu link (`href="#section-id"`), the section's unique `id`, and its `aria-labelledby` relationship. Do not reuse an ID elsewhere on the same page. Avoid changing existing IDs unnecessarily because old links/bookmarks and JavaScript may depend on them.

### Example: add a project

Copy an existing project card inside the `project-grid` element. The template below uses example values only; replace all of them with the real project details.

```html
<!-- PROJECT CARD — New project. -->
<article class="project-card">
    <div class="card-top">
        <span class="tag">Machine Learning</span>
    </div>
    <h3><a href="https://github.com/YOUR-USERNAME/YOUR-REPO">Project title</a></h3>
    <p>A short description of the problem, method and result.</p>
    <a class="project-link" href="https://github.com/YOUR-USERNAME/YOUR-REPO">View on GitHub <span aria-hidden="true">↗</span></a>
</article>
```

Update both project links to the same destination. Keep `class` attributes, opening and closing tags, and any accessibility attributes intact.

### Example: add a certificate

Duplicate an existing certificate card in the `certificate-grid` element:

```html
<!-- CERTIFICATE CARD — New certificate. -->
<article class="feature-card certificate-card" data-category="Training">
    <div class="card-top">
        <span class="tag">Training</span>
        <span class="credential-status">Completed</span>
    </div>
    <h3>Certificate title</h3>
    <p class="organization">Issuing organization</p>
    <p class="certificate-date">Completion date</p>
    <p>Short description of the training.</p>
</article>
```

Valid `data-category` values are `Awards`, `Training`, `Participation` and `Volunteering`. The visible category tag should match. The filter script recomputes the visible count when a filter is clicked; also update the initial text in `#certificate-count`. Dates not stated in a certificate are omitted. Add only verified credentials; avoid uploading original scans containing personal identifiers or family information.

## 4. Update the CV (`cv.html`)

Look for comments starting `CV SECTION` for education, skills, thesis research, internship, achievements, training and certificates, leadership and activities. Keep the same facts and dates as the homepage. Edit the text in the `h1`, `h2`, `p` and `li` elements rather than changing class names. The print-ready photo is `cv-portrait.webp`; the header and image border are styled in `css/styles.css`.

Open the [CV page](https://rahadul231.github.io/rahadul-portfolio/cv.html), then use **Print / Save PDF** to preview the A4 output. Check for awkward page breaks, clipping and excessive length whenever adding content. The print CSS hides interactive controls and preserves the portrait.

## 5. Update contact information and meeting booking

Email and professional profile links are maintained in more than one file:

- Homepage: `#about` professional links and `#contact` action links in `index.html`.
- CV: the `CV HEADER` professional links in `cv.html`.
- Booking: `recipient` and the `links` object inside `prepare()` in `js/booking.js`, plus the direct contact fallback in the `noscript` block of `booking.html`.

For WhatsApp, use the international phone number without `+`, spaces or hyphens in `https://wa.me/NUMBER`. Gmail uses the `recipient` constant and a pre-filled email body. LinkedIn and X open the corresponding profile, and the visitor may copy and paste the prepared message into a private conversation.

The meeting form uses `#name`, `#date`, `#time`, and `#topic`. The date and time are validated in Bangladesh time (UTC+6). Clicking Continue opens the vertical selector; choosing a method leaves only that method visible, and the adjacent arrow changes the choice. Keep `data-method` values and element IDs consistent with `js/booking.js`. The website does not store form submissions or automatically send a meeting request. Submission is completed on the chosen external platform.

## 6. Adjust colors and appearance (`css/styles.css`)

The first two rule blocks define the shared theme variables. Dark mode defaults to:

| Variable | Value | Purpose |
| --- | --- | --- |
| `--sidebar` | `#0B1120` | Sidebar / navigation background |
| `--bg` | `#0A192F` | Main background |
| `--accent` | `#60A5FA` | Accent, links and buttons |
| `--heading` | `#F8FAFC` | Main heading color |

Light mode overrides these in `:root[data-theme=light]`. `--text`, `--muted`, `--panel`, `--border`, `--hover` and `--on-accent` control the corresponding supporting colors. The existing fonts are Inter and Manrope. Bootstrap 5.2.3 and Google Fonts are loaded via CDN. Keep the order of CSS rules and responsive overrides: later rules can intentionally override earlier ones.

Use the existing comments to find global typography, sidebar, homepage sections, subpages, certificate cards, A4 print rules, theme switch, booking selector and responsive hero name. Test desktop and mobile in both themes after changing styles.

To change a photo while keeping the current design, upload a replacement image using the same filename and format. If the filename or extension changes, update its `src` attribute in the appropriate HTML file (and social preview metadata if relevant).

## 7. Optional Google Analytics and privacy

The current analytics consent mechanism is in `js/scripts.js`; the measurement ID is the `id` constant in the analytics section. The homepage and CV have a collapsible privacy preferences section. Analytics is loaded only after an affirmative choice; visitors can decline or withdraw consent. The current selection is disabled, and script-loading errors are reported without claiming that visits were recorded. The booking page has no analytics consent controls and sends no meeting form data to this tag. Keep the consent buttons, checks and storage keys intact. Do not add analytics scripts that bypass consent.

## 8. Preview, deploy and recover changes

- **Local preview:** after downloading or cloning the repository, run `python -m http.server 8000` from its root and visit `http://localhost:8000/`. No dependency installation is required. The external Bootstrap and fonts need internet access.
- **GitHub Pages setup:** Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save. The live URL is listed at the top of this README.
- **Cache:** refresh the browser if an update is not immediately visible. After changing CSS or JavaScript behavior, update the corresponding `?v=...` query in each page that loads the changed asset (or add a version query to unversioned assets).
- **Check before publishing:** verify mobile/desktop name and navigation, both themes, project links, certificate filters/count, CV print preview, meeting method selection, and analytics privacy controls. Avoid sending a real test meeting request.
- **Backup/rollback:** the repository's commit history preserves earlier versions. A backup branch, `backup-before-portfolio-migration-2026-12-28`, also preserves the original pre-migration site. To undo a specific change, restore the affected file from an earlier commit or revert the commit; avoid force-pushing over `main`.

## 9. Search engine optimization and Google Search Console

The homepage uses a descriptive title and description containing the full name and the actual academic focus. Each public page has its own canonical URL and social preview metadata. The homepage includes `ProfilePage` / `Person` structured data in its head, based only on the visible biography and public profile links.

- Keep the title, description, visible biography, and structured profile data accurate and consistent whenever your education or professional links change. The homepage's `profile-portrait.webp` is the only preferred search image and the social preview image across all pages. When replacing it, update its URL and dimensions in the Open Graph metadata, JSON-LD and image sitemap as appropriate. The CV's separate `cv-portrait.webp` remains visible on screen and in print, but the CV has `noimageindex` and disables search image previews. It is not advertised in the image sitemap. Search engines decide whether to display the homepage photograph.
- Edit `sitemap.xml` if you add or remove a public page. Include the preferred absolute URL for each page, consistent with its canonical link. Only the homepage lists the main profile portrait in the image-sitemap namespace; do not include the printable CV portrait.
- In [Google Search Console](https://search.google.com/search-console), select the URL-prefix property `https://rahadul231.github.io/rahadul-portfolio/`, open **Sitemaps**, and submit `sitemap.xml`.
- Use **URL inspection** to inspect the homepage and CV and request indexing after important updates. The existing Google verification file should not be removed.
- Check **Performance** (query impressions, clicks and average position) and **Page indexing**. Indexing, ranking, thumbnails and inclusion in AI Overviews are not guaranteed. Google does not require special AI markup; use accurate, crawlable content and keep your Search Console search-appearance settings up to date.
- This is a GitHub Pages project site under `/rahadul-portfolio/`; a crawler's `robots.txt` belongs at the host root, not the project subdirectory. Do not add a project-level file expecting it to control crawling.
- Use this permanent portfolio URL in your LinkedIn and GitHub profile website fields and other relevant profiles. Retire any duplicate demo website when you no longer need it.

For guidance, see [Google Search Central's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [sitemap documentation](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Attribution

Layout adapted from [Start Bootstrap Resume](https://github.com/StartBootstrap/startbootstrap-resume), v7.0.6, copyright 2013–2023 Start Bootstrap, MIT license. See `LICENSE-TEMPLATE`.
