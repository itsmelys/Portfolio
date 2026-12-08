# Project Documentation

## 1. Project Title

**Alyssa.dev: A Responsive Personal Portfolio Website for a Computer Engineering Student**

---

## 2. Introduction and Project Description

A personal portfolio website is often the first point of contact between a graduating Computer Engineering student and a future employer, internship provider, or collaborator. Unlike a traditional resume, a portfolio can show both **what a student knows** and **how that knowledge is applied** through projects, design choices, and working interfaces.

This project is a complete, responsive personal portfolio website built with **HTML5, CSS3, and vanilla JavaScript**. It presents the developer's profile, technical and soft skills, educational background, selected web and hardware projects, achievements, resume, and contact information in one organized website. The design uses a soft pastel-pink canvas with rose, champagne, and blush accents, modern Google Fonts typography, generous spacing, and subtle motion to feel professional without becoming distracting.

The website is intentionally built **without CSS or JavaScript frameworks**. This keeps the codebase small and transparent, makes the structure easy to explain during an academic defense, and demonstrates a solid understanding of the fundamentals behind the tools that frameworks automate. The layout is mobile-first and uses CSS Flexbox, CSS Grid, and media queries to adapt to desktop, tablet, and mobile screens.

Beyond appearance, the project implements real front-end behavior: a sticky navigation bar with scroll-aware active links, a mobile hamburger menu, persistent dark/light theme and landscape/portrait layout switchers, an interactive project filter, scroll-reveal animations, a scroll-to-top button, floating hearts on click/tap, and a fully validated contact form. The form is deliberately a front-end demonstration: it validates the visitor's input and displays an honest confirmation message, but it does not claim to send an email.

The final output is a static website contained in three main files — `index.html`, `style.css`, and `script.js` — supported by a local `assets` folder for images and the downloadable resume. It can be opened directly in a browser or hosted on any static web host.

---

## 3. Objectives

### General Objective

To design and develop a responsive, accessible, and professional personal portfolio website that showcases a Computer Engineering student's identity, skills, education, projects, achievements, and contact information using standard web technologies.

### Specific Objectives

1. To apply **semantic HTML5** in organizing content into logical, accessible page sections.
2. To design a **consistent visual system** using CSS custom properties, typography, spacing, and reusable components.
3. To create a **mobile-first responsive layout** that works correctly on desktop, tablet, and mobile devices.
4. To implement at least five meaningful **JavaScript interactions** without relying on external frameworks.
5. To provide an interactive **project showcase** that can be filtered by category.
6. To demonstrate **form validation** and clear user feedback on the front end.
7. To produce a portfolio that is easy to customize, explain, and defend as an academic project.
8. To practice good **accessibility, performance, and code organization** habits.

---

## 4. Target Audience

The website is designed for several audiences:

- **Recruiters and hiring managers** who need a quick, scannable overview of the student's skills, education, and projects.
- **Internship coordinators and company representatives** looking for evidence of practical front-end and embedded systems experience.
- **University instructors and panelists** evaluating the project's design, functionality, responsiveness, and technical implementation.
- **Classmates and student organizations** who want to see project samples, achievements, or ways to collaborate.
- **Prospective clients or community partners** interested in small web development or prototyping work.
- **The student's professional network**, including connections on Facebook and Instagram.

The content is therefore written in a concise, professional tone and is organized so that a visitor can understand the student's profile within the first few seconds, then explore deeper sections as needed.

---

## 5. Website Features and Functionalities

### 5.1 Global Layout and Navigation

- A **sticky header** that remains accessible while scrolling.
- Anchor links to all major sections: Home, About, Skills, Education, Projects, Achievements, Resume, and Contact.
- **Smooth scrolling** with a scroll offset so section headings are not hidden beneath the fixed header.
- An **active navigation link** that updates automatically as the visitor scrolls.
- A **responsive hamburger menu** on smaller screens, with proper open/close states and keyboard support.
- Persistent **dark/light theme** and **landscape/portrait layout** toggles that remember the visitor's choices.
- A click/tap heart effect: `pointerdown` spawns 1–3 small themed hearts at the exact pointer coordinates, which float upward, drift, scale, fade, and remove themselves from the DOM. The hearts use `pointer-events: none` so links, buttons, and forms underneath stay fully usable, and the effect is skipped for reduced-motion visitors.

### 5.2 Home / Hero Section

- A small "Hello, I'm" line above the name, with "Alyssa Samrano Cabral" set in League Spartan.
- The student's degree program and year level.
- A short professional tagline and introduction.
- A circular professional photo framed by a static champagne-and-rose orbit: clockwise comet trails, dotted circular tracks, trailing sparkles, and a soft outer bloom. The portrait itself stays still and sharp while only the exterior lights move.
- Two floating achievement badges with gentle motion: **ICpEP Regional Convention** (Participant, 2026) and **NSTP Leadership** (Recognition, 2025).
- A portrait layout mode that keeps the professional photo beside the hero text on wider screens, stacking it only on small devices.
- Two primary calls to action: **View My Portfolio** and **Contact Me**.
- Quick statistics matched to the portfolio content: **Projects 03**, **Skills 16**, and **Recognitions 04**, plus social/profile links.
- An availability status indicator for internships and collaborations.

### 5.3 About Me

- Full name and a short biography explaining the student's motivation and interest in Computer Engineering.
- A summary of educational background from elementary to college.
- Career goals and aspirations.
- A personal mission statement presented as a highlighted quote.
- Personal interests and hobbies displayed as a short paragraph and compact tags.
- A "Quick Facts" card with degree, year level, expected graduation, university, and location.

### 5.4 My Skills

**Technical skills** are shown as compact cards with a colored language badge and the skill name only:

- HTML, CSS, JavaScript, PHP, MySQL
- C / C++
- Python
- Arduino / Embedded Systems
- AutoCAD
- Git & GitHub

The cards are arranged in a responsive grid and reveal on scroll. No percentages, ranges, or progress bars are shown.

**Soft skills** use the same compact badge-and-name format:

- Communication
- Teamwork
- Time Management
- Attention to Detail
- Creativity
- Willingness to Learn

### 5.5 Educational Background

A responsive four-card gallery covers the complete academic journey:

1. Elementary — 2012–2018
2. Junior High School — 2018–2022
3. Senior High School, HUMSS Strand — 2022–2024
4. College — BS Computer Engineering, 2024–2028 (expected)

Each card pairs a portrait 4:5 framed photo with the education level, years attended, school name, strand or program, honors, and a short reflection. Elementary uses `assets/pic4.jpg`, Junior High uses `assets/pic3.jpg`, and Senior High uses `assets/pic2.jpg`; the College card keeps `assets/graduation-college.svg` as a placeholder. The Junior High card notes graduation **with honors**, while the Senior High card lists **High Honors**, **Best in Research**, **Best in Immersion**, and **Perfect Attendance**. Every photo has a rose-champagne gradient frame that lifts and slightly enlarges on hover, and the current college card is highlighted with a stronger rose ring and accented level label. The gallery shows four columns on desktop, two on tablet, and one centered column on mobile.

### 5.6 Projects / Works

The project section contains **three projects** — one web project and two hardware/embedded systems projects:

| Project | Category | Key Technologies |
|---|---|---|
| Personal Portfolio Website | Web Development | HTML, CSS, JavaScript, Git |
| Breadboarding | Hardware / CpE | Breadboard, jumper wires, resistors, LEDs, multimeter |
| Power Supply Project | Hardware / CpE | Transformer, bridge rectifier, filter capacitor, voltage regulator |

The portfolio is presented as a wide featured card, with the two hardware projects beneath it in a two-column grid. Each card includes:

- An editable project image with a rose-champagne gradient frame
- A category label
- A project title and short description
- Technology or component badges
- The student's role and contribution

The portfolio card shows the actual home page as a live preview (`assets/project-home.jpg`), with a slow drift animation and a pulsing "Home page preview" indicator so the card feels alive without being distracting.

A filter bar allows visitors to view **All**, **Web Development**, or **Hardware / CpE** projects. The number of visible results is announced to assistive technologies.

### 5.7 Achievements and Certificates

Four achievement cards pair a certificate image with the milestone it represents:

- **2026** — 10th ICpEP.se Regional Convention, Impersonation category (`pic8.jpg`)
- **2024** — Best Research Paper Presenter recognition, Isulan National High School (`pic5.jpg`)
- **2024** — FitFest 2024 Certificate of Participation, SKSU Isulan Campus (`pic6.jpg`)
- **2025** — NSTP Leadership Recognition, Academic Year 2024–2025 (`pic7.jpg`)

Each card includes a certificate image, the year shown on the certificate, a category tag (Competition, Recognition, Certificate of Participation, or Leadership / Organizational), the title, issuing organization, and a short description. Certificates are displayed uncropped inside a 4:3 frame, and hovering a card lifts and slightly enlarges the certificate frame.

### 5.8 Resume / CV

- A clean embedded viewer that displays the actual `assets/resume.pdf` in portrait, with **Open in new tab** and a fallback download link.
- A **Download Resume (PDF)** button and a note confirming the file is A4 and two pages.
- The inline summary table was removed so the PDF is the single source of truth.

### 5.9 Contact Me

- Professional email address
- Optional contact number
- City/municipality only, chosen deliberately to protect privacy
- Facebook and Instagram links
- A contact form with **Name, Email Address, Subject, and Message** fields
- Front-end validation with inline error messages and accessible states
- A realistic confirmation banner that clearly states the form is a demonstration and no message was actually sent
- A character counter and a dismissible confirmation banner

### 5.10 Responsive Design

- Mobile-first CSS with breakpoints at approximately **1024 px, 760 px, and 560 px**.
- CSS Grid for the hero, skills, projects, achievements, resume, and contact layouts.
- Flexbox for navigation, buttons, cards, and small components.
- Fluid typography and spacing using `clamp()`.
- Tested at 1440, 1280, 1024, 768, and 390 px widths with no horizontal overflow.

### 5.11 Accessibility and Progressive Enhancement

- A keyboard-accessible **Skip to main content** link.
- Semantic landmarks and heading hierarchy.
- Visible `:focus-visible` styles.
- ARIA attributes for the mobile menu, filters, layout toggle, form errors, and live regions.
- `prefers-reduced-motion` support.
- A print stylesheet that isolates the resume when printing.
- Content remains readable if JavaScript is disabled; the `.js` class ensures reveal animations only hide content when JavaScript can reveal it again.

---

## 6. Technologies and Tools Used

| Category | Technology / Tool | Purpose |
|---|---|---|
| Markup | **HTML5** | Semantic structure, forms, tables, media, accessibility |
| Styling | **CSS3** | Custom properties, Flexbox, Grid, animations, media queries, theming |
| Interactivity | **Vanilla JavaScript (ES6+)** | DOM manipulation, events, theme persistence, filtering, validation |
| Browser APIs | **IntersectionObserver** | Scroll reveals |
| Browser APIs | **localStorage** | Persisting the chosen theme |
| Browser APIs | **Web Animations API** | Subtle project-card entrance animation when filtering |
| Typography | **Google Fonts — Sora & Inter** | Modern heading and body typefaces |
| Graphics | **Hand-authored SVG + photo** | Favicon, profile photo, fallback placeholder, and six project screenshot placeholders |
| Documentation | **PDF** | Downloadable resume placeholder |
| Version control | **Git & GitHub** | Source control and remote repository |
| Editor | **Visual Studio Code** | Coding, file organization, and quick preview |
| Testing | **Browser developer tools + headless browser checks** | Responsive layout, console errors, interactions, and print styles |
| Design | **Paper wireframes and CSS design tokens** | Planning layout, color, spacing, and component consistency |

**Libraries and frameworks:** none. The project intentionally uses only standard web technologies.

---

## 7. Website Structure / Sitemap

```text
Personal Portfolio Website
│
├── Sticky Header
│   ├── Brand / Logo
│   ├── Primary Navigation
│   │   ├── Home
│   │   ├── About
│   │   ├── Skills
│   │   ├── Education
│   │   ├── Projects
│   │   ├── Achievements
│   │   ├── Resume
│   │   └── Contact
│   ├── Theme Toggle (light / dark)
│   └── Resume Download Shortcut
│
├── Main Content
│   ├── #home ............. Hero, intro, CTAs, circular photo, social links
│   ├── #about ............ Biography, education, goals, mission, interests, quick facts
│   ├── #skills ........... Technical and soft skill cards
│   ├── #education ........ Elementary → JHS → SHS → College gallery with photo frames
│   ├── #projects ......... Filterable grid: portfolio, breadboarding, power supply
│   ├── #achievements ..... Academic, training, competition, leadership cards
│   ├── #resume ........... CV preview + PDF download
│   └── #contact .......... Contact details + validated demo form
│
├── Footer
│   ├── Brand summary
│   ├── Section links
│   ├── Social links
│   └── Copyright
│
└── Floating Controls
    └── Scroll-to-top button
```

### File Structure

```text
PORTFOLIO/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── favicon.svg
│   ├── pic1.jpg – pic11.jpg
│   ├── graduation-college.svg
│   ├── profile-placeholder.svg
│   ├── project-home.jpg
│   └── resume.pdf
├── docs/
│   ├── PROJECT_DOCUMENTATION.md
│   └── PRESENTATION_SCRIPT.md
└── README.md
```

---

## 8. Sample Challenges Encountered and Solutions

### Challenge 1: The sticky header covered section headings when using anchor links

**Problem:** Clicking a navigation link scrolled the target section to the very top of the viewport, where the fixed header overlapped the section heading.

**Solution:** Added `scroll-padding-top` to the `html` element, equal to the header height plus a small gap. This lets the browser offset anchor scrolling without JavaScript. Smooth scrolling was also added through CSS, with a reduced-motion fallback.

### Challenge 2: Making the mobile navigation accessible, not just visually functional

**Problem:** A simple `display: none` / `display: block` menu can leave keyboard users stranded, especially because the hamburger button appears after the navigation in the DOM.

**Solution:** The toggle uses `aria-expanded` and `aria-controls`, moves focus into the menu when opened, closes on `Escape`, restores focus to the toggle when appropriate, closes when clicking outside, and resets when the window returns to desktop width. Body scrolling is locked while the mobile panel is open.

### Challenge 3: Preventing a flash of the wrong theme on page load

**Problem:** If the saved theme were applied only by the main JavaScript file at the end of the page, visitors using dark mode would briefly see a light page first.

**Solution:** A tiny inline script in the `<head>` reads `localStorage` (or the system preference) and sets `data-theme` before the page paints. The main script then synchronizes the toggle button, browser theme color, and system-preference listener.

### Challenge 4: Showing the real resume without duplicating it

**Problem:** A hand-built HTML resume preview duplicates the PDF and can quietly drift out of date when the CV changes.

**Solution:** The resume section embeds `assets/resume.pdf` directly in a portrait viewer with `#view=FitH`, alongside **Open in new tab** and **Download Resume** actions. A fallback link covers browsers that cannot display PDFs inline, and print styles keep the resume section while hiding the rest of the page. Replacing the PDF updates everything at once.

### Challenge 5: Giving useful form feedback without a backend

**Problem:** A front-end-only form cannot honestly say that a message was sent. At the same time, the interaction should still feel complete and demonstrate validation.

**Solution:** Implemented custom validation for name, email, subject, and message using accessible inline errors and `aria-invalid`. A valid submission shows a clearly labeled **demo confirmation** explaining that no data was transmitted. The form resets, the character counter updates, and the banner can be dismissed.

### Challenge 6: Keeping the layout stable across screen sizes

**Problem:** Floating photo cards, wide multi-column grids, and the optional portrait reading mode initially risked horizontal scrolling on smaller screens.

**Solution:** Used `minmax(0, 1fr)` grid tracks, fluid `clamp()` spacing, and dedicated breakpoints that stack grids and reposition or simplify floating cards. The portrait layout is an attribute-driven mode that narrows the content column and forces every major grid to one column, while the header keeps enough width for the navigation. The layout was tested at several widths in both modes, and the document's `scrollWidth` was compared with its `clientWidth` to confirm there was no horizontal overflow.

### Challenge 7: Filtering projects without breaking the scroll-reveal animation

**Problem:** Hiding and showing cards with `display: none` can conflict with entrance animations and can also confuse assistive technology if the change is not announced.

**Solution:** Filter buttons use `aria-pressed`, cards are hidden with a dedicated `.is-hidden` class, and the result count is announced through a `role="status"` live region. A short Web Animations API fade is used only when motion is allowed, so the filter feels responsive without interfering with the IntersectionObserver-based reveals.

---

## 9. Conclusion and Learning Experiences

This project demonstrates that a professional, interactive portfolio can be built with fundamental web technologies. By completing it, I strengthened my understanding of how HTML, CSS, and JavaScript work together as a system rather than as separate exercises. Semantic HTML gave the page a logical structure, CSS custom properties made a two-theme design manageable, and vanilla JavaScript provided meaningful behavior without adding framework overhead.

Several lessons stood out:

1. **Structure first, decoration second.** Planning the sections and content order made the visual design easier to build and explain.
2. **CSS variables scale well.** A small set of design tokens kept colors, spacing, radii, and shadows consistent across components and themes.
3. **Accessibility is part of interaction design.** Focus management, ARIA states, reduced-motion support, and accessible form errors required deliberate choices — they do not happen automatically.
4. **Progressive enhancement protects users.** The site remains readable without JavaScript, and the theme is applied before paint to avoid visual flashing.
5. **Testing changes the result.** Checking the layout at multiple widths, validating the JavaScript, and exercising every interaction revealed issues that were not obvious from reading the code alone.
6. **Honest interfaces build trust.** The contact form clearly identifies itself as a front-end demonstration instead of pretending to send a message.

For future improvements, I would connect the contact form to a real backend or form service, replace all placeholders with final personal content and project screenshots, add a small blog or case-study pages for deeper project write-ups, self-host the fonts for offline reliability, and deploy the site to a custom domain. I would also consider adding a content management approach so that project entries can be updated without editing HTML directly.

Overall, the project met its objectives: it produced a responsive, accessible, and visually consistent portfolio; it implemented all required JavaScript interactions; and it created a codebase that can be clearly explained, defended, and extended.

---

### Appendix: Pre-Submission Checklist

- [ ] Confirm that your name, year level, location, school names, and years are correct.
- [ ] Confirm the hero uses `assets/pic11.jpg`, and keep its `alt` text and dimensions accurate.
- [ ] Replace the remaining College placeholder (`assets/graduation-college.svg`) with a real photo and update its `alt` text.
- [ ] Replace the portfolio project SVG placeholder with a real screenshot.
- [ ] Replace `assets/resume.pdf` whenever the CV is updated.
- [ ] Update email, phone (optional), Facebook, and Instagram links.
- [ ] Confirm that the contact form's demo message matches how the form will actually be used.
- [ ] Test every navigation link, filter, theme toggle, and form state.
- [ ] Test at mobile, tablet, and desktop widths.
- [ ] Run a final spell-check and proofread all placeholder text.
- [ ] Optionally deploy to GitHub Pages, Netlify, or Vercel and test the live URL.
