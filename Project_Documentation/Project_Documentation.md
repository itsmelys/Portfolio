# Project Documentation

**Student:** Alyssa Samrano Cabral
**Program:** BS Computer Engineering (3rd Year)
**University:** Sultan Kudarat State University
**Email:** alyssacabral@sksu.edu.ph
**Location:** Senator Ninoy Aquino, Sultan Kudarat

---

## 1. Project Title

**Alyssa.dev - Personal Portfolio Website**

A responsive personal portfolio website built with HTML, CSS, and vanilla JavaScript.

---

## 2. Introduction and Project Description

This project is my personal portfolio website, designed to present who I am, what I have learned, and what I can build. It brings my profile, technical and soft skills, educational background, projects, achievements, resume, and contact information together in one organized, modern web page.

The website is a single-page application-style site: all major sections live in `index.html` and are reached through anchor navigation (`#home`, `#about`, `#skills`, `#education`, `#projects`, `#achievements`, `#resume`, `#contact`). Styling is handled by one custom stylesheet (`style.css`) and the behavior is handled by one vanilla JavaScript file (`script.js`) - no frameworks or build tools are required.

Key characteristics:

- Responsive design that adapts from large desktop screens down to mobile phones.
- Light and Dark themes, with the user's choice remembered between visits.
- Two reading layouts: **Landscape** (wide, multi-column) and **Portrait** (narrow reading column).
- Themed to match my personal identity: software pink, gold accents, and a clean, feminine visual style.
- Includes interactive touches such as scroll-reveal animations, project filtering, click hearts, and background music.

The website also serves as a practical exercise in front-end development: semantic HTML, modern CSS layout (Grid and Flexbox), CSS custom properties, and accessible, responsive design.

---

## 3. Objectives

1. **Showcase my profile** as a Computer Engineering student at Sultan Kudarat State University.
2. **Present my skills**, separating technical skills from soft skills in a clear, organized layout.
3. **Document my educational journey** from elementary to college with photos and short descriptions.
4. **Display my projects** in a filterable gallery so visitors can explore work by category.
5. **Share my achievements and resume** in a way that recruiters and teachers can quickly review.
6. **Provide a reliable contact channel** through a validated contact form and direct email links.
7. **Practice professional web development** using semantic HTML, responsive CSS, and vanilla JavaScript.
8. **Make the site accessible and comfortable to use**, including keyboard navigation, readable contrast, and support for reduced motion.

---

## 4. Target Audience

- **Recruiters and internship coordinators** reviewing my background and skills.
- **Scholarship and academic evaluators** at Sultan Kudarat State University.
- **Teachers and mentors** who want to see how I apply what I have learned.
- **Classmates and student organizations** looking for collaborations.
- **Clients or community partners** interested in web or embedded-systems work.
- **Family, friends, and anyone** who wants to know more about me.

---

## 5. Website Features and Functionalities

### Navigation and Layout
- **Sticky header** with anchor navigation to every section.
- **Mobile navigation menu** that opens and closes with a menu button.
- **Active section highlighting** while scrolling.
- **Skip-to-content link** for keyboard users.
- **Layout switcher**: Landscape (wide) and Portrait (reading column), remembered via `localStorage`.
- **Theme toggle**: Light and Dark mode, also remembered via `localStorage`.
- **Scroll-to-top button** that appears after scrolling down.

### Content Sections
- **Home / Hero**: name, role, short introduction, key statistics, and a professional photo with floating highlight cards.
- **About Me**: centered section header, professional photo on the left, a short biography on the right, plus organized cards for Career Goals & Aspirations and Personal Interests & Hobbies, and a Personal Mission card.
- **Skills**: Technical Skills on the left and Soft Skills on the right, each with icon badges.
- **Education**: a gallery of school cards (Elementary, Junior High, Senior High, College) with framed photos, years, descriptions, and honors.
- **Projects**: a filterable project gallery with category buttons.
- **Achievements**: recognition cards with issuers and details.
- **Resume**: embedded PDF viewer with a download link and a text fallback.
- **Contact**: contact details (email, phone, location), social links, and a message form.

### Interactive Features
- **Contact form validation** for name, email, subject, and message, with inline error messages.
- **Form submission through Formspree**, so messages are delivered to my email without a custom backend.
- **Character counter** for the message field.
- **Background music toggle** using an audio source, with a colored animated button while playing.
- **Click/tap hearts** micro-animation on mouse or touch.
- **Scroll-reveal animations** for elements as they enter the viewport.
- **Reduced-motion support** for visitors who prefer less animation.
- **Responsive images and SVG icons** for fast loading and sharp visuals.

---

## 6. Technologies and Tools Used

| Category | Technology / Tool | Purpose |
|---|---|---|
| Markup | **HTML5** | Semantic structure of the page |
| Styling | **CSS3** | Layout, colors, typography, animations |
| CSS features | Grid, Flexbox, Custom Properties, `clamp()`, media queries | Responsive and themeable design |
| Programming | **Vanilla JavaScript (ES6+)** | Interactivity and DOM behavior |
| Form service | **Formspree** | Delivers contact-form messages to my email |
| Fonts | **Google Fonts** (Inter, Sora, League Spartan) | Typography |
| Graphics | **SVG** (icons and favicon), **JPG** photos | Visual assets |
| Media | **MP4 audio** (`vid1.mp4`) | Background music |
| Documentation | **PDF resume**, Markdown | Project files |
| Version control | **Git and GitHub** | Tracking and hosting code |
| Editor | **Visual Studio Code** | Development environment |
| Platform | **Web browser** (desktop and mobile) | Testing and running the site |

**Project files:**

```
index.html      - page structure and content
style.css       - all styling, themes and responsive rules
script.js       - all interactivity
assets/         - images, icons, resume PDF, music
screenshots/    - documentation screenshots (s1-s14)
Project_Documentation.md - this document
```

---

## 7. Website Structure or Sitemap

```
Alyssa.dev (index.html)
│
├── #home        Home / Hero
├── #about       About Me
│                ├── Short Biography
│                ├── Career Goals & Aspirations
│                ├── Personal Interests & Hobbies
│                └── Personal Mission
├── #skills      My Skills
│                ├── Technical Skills
│                └── Soft Skills
├── #education   Educational Background
│                ├── Elementary
│                ├── Junior High School
│                ├── Senior High School
│                └── College (Present) - Sultan Kudarat State University
├── #projects    My Projects (filterable)
├── #achievements Achievements
├── #resume      Resume (PDF viewer + download)
├── #contact     Contact
│                ├── Contact details
│                ├── Social links
│                └── Message form (Formspree)
└── Footer       Navigation, socials, email, copyright
```

**Supporting files:** `style.css`, `script.js`, and the `assets/` folder (images, icons, resume PDF, background music).

**Global controls:** theme toggle (Light/Dark), layout toggle (Landscape/Portrait), mobile menu, music toggle, scroll-to-top.

---

## 8. Screenshots of Each Website Section

The following screenshots document the website's sections and interface states.

**s1**
![s1](screenshots/s1.png)

**s2**
![s2](screenshots/s2.png)

**s3**
![s3](screenshots/s3.png)

**s4**
![s4](screenshots/s4.png)

**s5**
![s5](screenshots/s5.png)

**s6**
![s6](screenshots/s6.png)

**s7**
![s7](screenshots/s7.png)

**s8**
![s8](screenshots/s8.png)

**s9**
![s9](screenshots/s9.png)

**s10**
![s10](screenshots/s10.png)

**s11**
![s11](screenshots/s11.png)

**s12**
![s12](screenshots/s12.png)

**s13**
![s13](screenshots/s13.png)

**s14**
![s14](screenshots/s14.png)

---

## 9. Challenges Encountered and Solutions

**1. Making one design work on many screen sizes.**
*Challenge:* The layout had to remain readable on wide monitors, laptops, tablets, and phones, including the optional Portrait reading mode.
*Solution:* I used CSS Grid and Flexbox with `minmax(0, 1fr)` columns, fluid sizing with `clamp()`, and several media-query breakpoints. I also added a manual Portrait layout that collapses multi-column sections into one column.

**2. Keeping the design consistent across themes.**
*Challenge:* Light and Dark modes touch almost every color in the page, and hard-coded colors quickly became inconsistent.
*Solution:* I centralized the palette in CSS custom properties (`--primary`, `--surface`, `--text`, `--border`, etc.) and switched themes by changing `data-theme` on the `<html>` element.

**3. Remembering user preferences without a flash of the wrong theme.**
*Challenge:* Reading `localStorage` after the page loads caused a visible flash of the default theme.
*Solution:* I added a small inline script in the `<head>` that applies the saved theme and layout *before* the page paints.

**4. Sending contact messages with no backend.**
*Challenge:* A static website cannot process form submissions by itself.
*Solution:* I kept the client-side validation for user feedback and connected the form to **Formspree**, which forwards the message to my email. The submit button shows a loading state and the page displays success or error banners.

**5. Photos with different dimensions looking uneven.**
*Challenge:* The education photos had different widths, heights, and aspect ratios, so the gallery looked messy.
*Solution:* I gave every photo frame the same `aspect-ratio`, used `object-fit: cover` with a shared `object-position`, and set explicit `width`/`height` attributes to prevent layout shift.

**6. Background music and browser autoplay rules.**
*Challenge:* Browsers block autoplaying audio with sound.
*Solution:* Music starts only when the visitor presses the music button. The button changes icon and color while playing, and pauses cleanly.

**7. Accessibility and comfort.**
*Challenge:* Animations and interactions can be difficult for some users.
*Solution:* I used semantic HTML, ARIA labels, a skip link, visible focus states, and honored `prefers-reduced-motion` by disabling heavy animations.

**8. Organizing a large single page.**
*Challenge:* As content grew, the page became harder to maintain and navigate.
*Solution:* I kept clear section IDs, grouped related content into cards, documented the file structure, and split the work cleanly between HTML, CSS, and JavaScript.

---

## 10. Conclusion and Learning Experiences

This portfolio project gave me a full end-to-end experience of building a real website: planning the content, designing the interface, writing semantic HTML, styling it with modern CSS, and adding behavior with vanilla JavaScript.

What I learned:

- **Structure before style.** A clean HTML structure with meaningful section IDs makes both styling and navigation much easier.
- **CSS is powerful on its own.** Grid, Flexbox, custom properties, and `clamp()` handled almost everything without a framework.
- **Theming needs planning.** Centralizing colors in variables saved time when adding Dark mode and the Portrait layout.
- **User experience matters.** Small details - loading states, error messages, remembered preferences, reduced-motion support, and a music toggle that respects autoplay rules - make a site feel dependable.
- **Static sites can still be functional.** Services like Formspree make a contact form usable without building a server.
- **Accessibility is part of quality.** Keyboard navigation, labels, and readable contrast benefit every visitor, not only those with disabilities.

I also grew in patience and problem-solving: debugging responsive layouts and form behavior taught me to test carefully, break problems into smaller parts, and keep the solution as simple as possible.

As a third-year BS Computer Engineering student at Sultan Kudarat State University, I see this project as a step toward my goal of becoming a competent engineer who builds useful, dependable technology for my community and my family. In future versions I plan to keep the site updated with new projects, certifications, and internship experience.

---

*Prepared by Alyssa Samrano Cabral.*
