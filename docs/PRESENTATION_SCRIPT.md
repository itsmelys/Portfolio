# 3-Minute Presentation Script

**Project:** Alyssa.dev — Personal Portfolio Website
**Course:** CpE Elective 1
**Live defense:** December 9, 2026
**Presenter:** Alyssa Samrano Cabral

---

## Before you start (2-minute setup checklist)

- Open the site in a browser at **100% zoom** (Chrome or Edge).
- Open a second tab with `index.html`, `style.css`, and `script.js` ready in your editor.
- Make sure you are in **light mode** before the presentation.
- Test the contact form once, then reload the page so it starts empty.
- Keep a real screenshot folder handy in case the live demo has an issue.
- Breathe. You built this — explain it like you would to a classmate.

---

## The 3-minute script

### 0:00 – 0:20 — Opening

> Good morning, panelists. I'm **Alyssa Samrano Cabral**, a **3rd Year** Computer Engineering student from Senator Ninoy Aquino, Sultan Kudarat. This is **Alyssa.dev** — my personal portfolio, built with **HTML5, CSS3, and vanilla JavaScript**, without frameworks.

**Cue:** Keep the hero visible. Point to the name, role, and two CTA buttons.

---

### 0:20 – 0:45 — Design choices and structure

> I used a pastel-pink canvas with rose, champagne, and blush accents, **Sora** for headings, and **Inter** for body text. The layout is mobile-first, using Flexbox, Grid, and media queries.
>
> The page has eight semantic sections, marked up with `header`, `nav`, `main`, `section`, `article`, `table`, `form`, and `footer` to support accessibility and a clear code structure.

**Cue:** Briefly point to the sticky navigation. Do not scroll yet.

---

### 0:45 – 1:10 — Hero introduction and theme switcher

> At the top, the hero introduces me with a small **“Hello, I’m”** line and my name, **“Alyssa Samrano Cabral,”** set in League Spartan. It presents my course, year, introduction, and two calls to action, plus a circular professional portrait ringed by a clockwise champagne-and-rose light orbit with dotted tracks, comet trails, and sparkles. The portrait stays still while only the lights move. Two floating achievement badges show my ICpEP Regional Convention participation and my NSTP leadership recognition, and the quick statistics match the site content: three projects, sixteen skills, and four recognitions.
>
> This is the **dark-mode switcher**. It changes the whole palette through CSS variables and saves the choice in **localStorage**.

**Cue:** Click the moon/sun button, then reload the page.

> After a reload, the theme stays. A small head script applies it before paint, so there is no flash. With no saved choice, it follows the system preference.

**Cue:** Switch back to light mode for the rest of the demo.

---

### 1:10 – 1:35 — Navigation, skills, and education

> As I scroll, the sticky navigation highlights the active section. On smaller screens, it becomes a hamburger menu. The layout button beside the theme switch toggles between the wide landscape view and a portrait reading column, and it remembers my choice.
>
> The skill cards show only the skill name and its badge, arranged in a clean grid. The cards reveal through **IntersectionObserver**, and reduced-motion users see the final state immediately.
>
> The education gallery covers elementary, junior high, senior high under HUMSS, and my current Computer Engineering program. The first three stages show my photos, College keeps a placeholder, and each card has its years, school, honors, and a short reflection. Junior High notes graduation with honors, and Senior High lists High Honors, Best in Research, Best in Immersion, and Perfect Attendance.

**Cue:** Scroll slowly through Skills and Education so the cards reveal.

---

### 1:35 – 2:10 — Projects, achievements, and resume

> The Projects section has three entries: my portfolio website on the web side, plus breadboarding and a power supply build on the hardware side. Each card includes a framed project image, a short description, component or technology badges, and my role. The portfolio card previews the actual home page with a slow drift animation. Breadboarding was a solo project, while the power supply was done by pair.
>
> With the filter, **Web Development** shows the portfolio and announces the count; **Hardware / CpE** shows the breadboarding and power supply projects; **All** restores everything.

**Cue:** Click **Web Development**, then **All**.

> Below are four achievement cards, each showing the actual certificate: the 2026 ICpEP regional convention, a 2024 research paper recognition, a 2024 participation certificate, and a 2025 NSTP leadership award. Then comes my resume, embedded as the actual PDF in portrait, with **Open in new tab** and a working **Download Resume** button.

---

### 2:10 – 2:40 — Contact form validation

> Contact shows my email, optional phone, Facebook, Instagram, and only my **city** for privacy.
>
> The form validates name, email, subject, and message. If I submit it empty…

**Cue:** Click **Send Message** with the form empty.

> …each field shows a clear error, and an invalid email is caught too.

**Cue:** Fill in a name, an invalid email, a subject, and a message. Submit, then correct the email.

> When everything is valid, it displays a confirmation banner that clearly states this is a **front-end demonstration** and **no message was sent**. There is no backend yet, so I did not claim otherwise.

**Cue:** Submit the valid form and leave the banner visible.

---

### 2:40 – 3:00 — Technical summary and closing

> The site is three files: `index.html`, `style.css`, and `script.js`. JavaScript handles navigation, theme and layout persistence, filtering, scroll reveals, scroll-to-top, and form validation.
>
> My biggest lessons were semantic structure, a consistent design system, and accessible interactions. Next, I would connect a real backend and replace the placeholders.
>
> Thank you — I'm ready for your questions.

---

## If the panel asks you to explain the code

Keep these snippets open in your editor and walk through them calmly.

### 1. Semantic page structure (`index.html`)

```html
<header class="site-header">…</header>
<main id="main">
  <section class="hero" id="home">…</section>
  <section class="section" id="about">…</section>
  <section class="section section--muted" id="skills">…</section>
  <section class="section" id="education">…</section>
  <section class="section section--muted" id="projects">…</section>
  <section class="section" id="achievements">…</section>
  <section class="section section--muted" id="resume">…</section>
  <section class="section" id="contact">…</section>
</main>
<footer class="site-footer">…</footer>
```

**What to say:** "The page is organized by landmark and section, so the document outline is meaningful even before styling is applied."

### 2. Design tokens and responsive grid (`style.css`)

```css
:root {
  --font-heading: "Sora", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --primary: #0b7d73;
  --accent: #6366f1;
  --radius-lg: 24px;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: clamp(2.5rem, 6vw, 5.5rem);
}

@media (max-width: 1024px) {
  .hero-grid { grid-template-columns: 1fr; }
}
```

**What to say:** "The custom properties are the single source of truth for the visual system. The grid switches to one column on smaller screens, and `minmax(0, …)` prevents content from forcing horizontal overflow."

### 3. Theme persistence (`index.html` + `script.js`)

```html
<script>
  var saved = localStorage.getItem("portfolio-theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));
</script>
```

```js
function applyTheme(theme, persist = true) {
  document.documentElement.setAttribute("data-theme", theme);
  if (persist) localStorage.setItem("portfolio-theme", theme);
}
```

**What to say:** "The inline script runs before paint to avoid a flash. The main script handles clicks and saves the choice."

### 4. Scroll reveal with IntersectionObserver (`script.js`)

```js
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
```

**What to say:** "Each card fades in only when it enters the viewport, and the observer stops watching it after that. Without JavaScript, the `.js` class is absent, so everything is visible by default."

### 5. Project filtering (`script.js`)

```js
projectCards.forEach((card) => {
  const matches = filter === "all" || card.dataset.category === filter;
  card.classList.toggle("is-hidden", !matches);
});
```

**What to say:** "Each card has a `data-category`. The filter compares that value with the button's `data-filter` and toggles a class. The status message updates for screen readers."

### 6. Form validation (`script.js`)

```js
const invalidKeys = fieldKeys.filter((key) => !validateField(key));
if (invalidKeys.length) {
  firstInvalidInput.focus();
  return;
}
banner.hidden = false; // honest demo confirmation
```

**What to say:** "The form prevents submission, validates every field, focuses the first invalid one, and only shows the demo banner when all rules pass."

---

## Common panel questions — quick answers

**Why did you not use Bootstrap or React?**
> The requirement was to demonstrate fundamentals. Using plain HTML, CSS, and JavaScript keeps the project lightweight, makes every behavior visible in the code, and shows that I understand what frameworks abstract away.

**How did you make it responsive?**
> Mobile-first CSS, Flexbox and Grid, fluid `clamp()` spacing, and breakpoints at roughly 1024, 760, and 560 pixels. I tested at 1440, 1280, 1024, 768, and 390 pixels and checked for horizontal overflow.

**How does dark mode remember my choice?**
> The click handler writes `portfolio-theme` to `localStorage`. A small head script reads it before the page paints. If no value exists, it checks `prefers-color-scheme`.

**Does the contact form actually send email?**
> No. It is intentionally a front-end demonstration. It performs real browser validation and shows an honest confirmation banner. A backend or form service would be needed to send messages.

**What makes the site accessible?**
> Semantic landmarks, a skip link, visible focus styles, ARIA states on the mobile menu and filters, live regions for errors and filter results, reduced-motion support, and sufficient color contrast.

**What was the hardest part?**
> Coordinating the mobile navigation's visual state with keyboard focus and ARIA states, and making sure the reveal animations did not hide content for users without JavaScript or with reduced motion enabled.

**What would you improve next?**
> Connect the form to a real backend, replace placeholders with final content and screenshots, add detailed case-study pages, self-host the fonts, and deploy to a custom domain.

---

## Timing guide (practice this)

| Time | Segment | Aim |
|---|---|---|
| 0:00–0:20 | Opening | 35–45 words |
| 0:20–0:45 | Design and structure | 45–60 words |
| 0:45–1:10 | Hero + theme | 55–70 words |
| 1:10–1:35 | Skills + education | 45–55 words |
| 1:35–2:10 | Projects + resume | 60–75 words |
| 2:10–2:40 | Contact + validation | 60–75 words |
| 2:40–3:00 | Summary + closing | 55–70 words |

**Total target:** approximately 380–430 spoken words at a relaxed pace, plus short pauses for the live demo. If you speak quickly, add a sentence of context; if you run long, shorten the design and closing sections first.
