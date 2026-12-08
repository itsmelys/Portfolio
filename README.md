# Alyssa.dev — Personal Portfolio Website

A complete, responsive personal portfolio for **Alyssa Samrano Cabral**, a **3rd Year BS Computer Engineering** student from Senator Ninoy Aquino, Sultan Kudarat. Built with **HTML5, CSS3, and vanilla JavaScript** — no CSS or JS frameworks.

The site was created for the **CpE Elective 1** final project and is structured to be easy to explain during a live defense.

---

## Quick start

1. Open `index.html` in any modern browser, or
2. Serve the folder locally:

   ```bash
   npx serve .
   ```

   Then visit the URL printed in the terminal.

> Internet access is recommended on first load so the Google Fonts (Sora + Inter) can download. The site falls back to system fonts offline.

---

## File structure

```text
PORTFOLIO/
├── index.html                  # Semantic page markup + inline SVG icon sprite
├── style.css                   # Design tokens, layout, responsive rules, themes
├── script.js                   # All interactive features
├── assets/
│   ├── favicon.svg
│   ├── pic1.jpg               # Profile photo used in the hero
│   ├── pic2.jpg               # Senior High School photo
│   ├── pic3.jpg               # Junior High School photo
│   ├── pic4.jpg               # Elementary photo
│   ├── pic5.jpg               # Research Paper recognition certificate
│   ├── pic6.jpg               # FitFest participation certificate
│   ├── pic7.jpg               # NSTP leadership certificate
│   ├── pic8.jpg               # ICpEP regional convention certificate
│   ├── pic9.jpg               # Breadboarding project photo (solo project)
│   ├── pic10.jpg              # Power supply project photo (by pair)
│   ├── pic11.jpg              # Professional photo used in the hero
│   ├── graduation-college.svg # College photo placeholder
│   ├── profile-placeholder.svg # Original placeholder (kept as a fallback)
│   ├── project-home.jpg        # Home-page preview for the portfolio project card
│   └── resume.pdf              # Current resume (PDF, 2 pages)
├── docs/
│   ├── PROJECT_DOCUMENTATION.md
│   ├── PROJECT_DOCUMENTATION.pdf
│   └── PRESENTATION_SCRIPT.md
├── .htmlvalidate.json          # Optional HTML validation config
└── README.md
```

---

## Customization checklist

The following personal details are already filled in:

- Name: **Alyssa Samrano Cabral**
- Program: **BS Computer Engineering — 3rd Year**
- University: **Sultan Kudarat State University**
- Expected graduation: **2028**
- Location: **Senator Ninoy Aquino, Sultan Kudarat**
- Education: **Sewod Elementary School (2012–2018) → Sewod National High School (2018–2022) → Isulan National High School, HUMSS (2022–2024) → Sultan Kudarat State University (2024–2028 expected)**
- Profile photo: `assets/pic11.jpg`
- Contact: **alyssacabral@sksu.edu.ph**, **0912 040 0530**, Facebook **alyssa.cabral.71**, Instagram **tyangieee_e**

Then:

- **Photo** — the hero uses `assets/pic11.jpg`. To change it, replace that file (keep the filename) or update the `<img>` `src`, `alt`, and dimensions near the top of the hero.
- **Education photos** — elementary, junior high, and senior high already use `pic4.jpg`, `pic3.jpg`, and `pic2.jpg`. To change one, replace the file (keep the filename) or update that card's `<img>` `src`, `alt`, `width`, and `height`. The college card still uses `assets/graduation-college.svg` as a placeholder.
- **Achievement certificates** — the four cards use `pic8.jpg`, `pic5.jpg`, `pic6.jpg`, and `pic7.jpg`, with years read from the certificates. Swap an image or edit the year, title, issuer, and description in the card.
- **Project images** — the portfolio card uses `project-home.jpg`, a live home-page preview with a slow drift animation; Breadboarding uses `pic9.jpg` (solo project) and Power Supply uses `pic10.jpg` (by pair). Replace any file in `assets/` and update that card's `src`, `alt`, and dimensions.
- **Resume** — `assets/resume.pdf` is your current two-page resume. Replace it with an updated PDF whenever your CV changes; both download links point there.
- **Brand** — the header/footer use `alyssa.dev`; change it to your preferred name or handle if you like.
- **Theme colours** — the site uses one rose-champagne-blush palette across every section: `--bg #FADADD`, `--primary #b3486b`, and `--accent #b98a4b`. Edit the design tokens at the top of `style.css` (`--primary`, `--accent`, `--gradient`, surface colours, and the `[data-theme="dark"]` block) to change it.
- **Projects / achievements** — duplicate a `<article>` card and edit its content. For a project filter to work, keep `data-category="web"` or `data-category="hardware"` on the card.

---

## Features (rubric coverage)

### Sections
- Sticky navigation with smooth-scroll anchors and an active-link indicator
- Hero with a small "Hello, I'm" line and a bold "Alyssa Samrano Cabral" name in League Spartan, a circular professional portrait ringed by an animated champagne-and-rose orbit, floating achievement badges, hero statistics, tagline, course/year, two CTAs, and Facebook / Instagram / email links
- About Me with biography, educational background, interests, career goals, and mission statement
- Technical and soft skills as clean name-and-badge cards
- Education gallery (Elementary → Junior High → Senior High HUMSS → College) with framed photos for the first three stages, a College placeholder, and a short caption for each stage
- Three projects in a filterable grid with category, image, description, tech badges, and role: the portfolio site, breadboarding, and a power supply build
- Four achievement / certificate cards with certificate images, years, issuers, and descriptions
- Embedded PDF resume viewer with download and open-in-new-tab actions
- Contact details (city only for privacy) and a validated contact form

### JavaScript interactivity
1. **Mobile navigation** — hamburger toggle, focus management, Escape to close, outside-click close, active link on scroll
2. **Theme and layout switchers** — light/dark mode and landscape/portrait reading layout, both saved in `localStorage`; the theme respects the system preference when no choice has been saved
3. **Project filter** — All / Web Development / Hardware-CpE with an announced result count
4. **Scroll-to-top + form validation** — all animated where appropriate
5. **Click/tap hearts** — 1–3 themed hearts at the pointer position, floating up and removing themselves after about a second
6. **Scroll reveals** — IntersectionObserver-based reveal animations (with a no-JS fallback)

### Responsive & accessible
- Mobile-first layout using Flexbox, CSS Grid, and media queries
- Tested at 1440, 1280, 1024, 768, and 390 px
- Skip link, semantic landmarks, visible focus states, ARIA labels, live regions for form feedback and filter status
- `prefers-reduced-motion` support and a print stylesheet for the resume

---

## JavaScript map (for defense)

| Feature | Functions / listeners in `script.js` |
|---|---|
| Theme & layout | `applyTheme()`, `applyLayout()`, toggle click listeners, system-theme listener |
| Mobile nav | `openNav()`, `closeNav()`, `Escape` key listener, resize listener |
| Active link | `updateActiveLink()`, `onPageScroll()` + `requestAnimationFrame` |
| Filter | `applyProjectFilter()` + filter button listeners |
| Reveal | `IntersectionObserver` in section 6, CSS `.is-visible` transitions |
| Scroll-to-top | Button click + `.is-visible` class in `onPageScroll()` |
| Click hearts | `spawnHeart()` + `pointerdown` listener in section 6b |
| Form | `fieldRules`, `validateField()`, `setFieldState()`, submit handler |

Key code choices to mention in the defense:

- **Semantic structure** — `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<ol>`, `<table>`, `<form>`, `<footer>`.
- **CSS variables** — a single set of tokens powers both themes; swapping `data-theme` changes the whole palette.
- **Progressive enhancement** — the inline `<head>` script applies the saved theme before paint; the `.js` class lets CSS hide reveal elements only when JavaScript is available.
- **No frameworks** — every interaction is implemented with standard DOM APIs and CSS.

---

## Notes

- The contact form is a **front-end demonstration**. It validates input and shows an honest confirmation banner, but it does **not** send email or store data. To make it live, connect it to a backend or a service such as Formspree, Netlify Forms, or EmailJS.
- The resume section embeds your current `assets/resume.pdf`; replace that file whenever the CV changes.
- The profile photo and project images are bundled locally, so the site works offline apart from the web fonts.

---

## Documentation & defense materials

- [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md) — complete written documentation using the required section outline
- [`docs/PROJECT_DOCUMENTATION.pdf`](docs/PROJECT_DOCUMENTATION.pdf) — 11-page, submission-ready PDF version with a cover page
- [`docs/PRESENTATION_SCRIPT.md`](docs/PRESENTATION_SCRIPT.md) — 3-minute speaking script, code-snippet cues, and demo checklist

If you edit the Markdown documentation, regenerate the PDF by exporting it from your word processor, or ask for a refreshed PDF build.
