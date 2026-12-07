/* ==========================================================================
   PORTFOLIO — INTERACTIVITY (Vanilla JavaScript)
   Author: Alyssa Samrano Cabral

   Features implemented:
     1. Responsive mobile navigation + active link on scroll
     2. Dark / light theme switcher with localStorage persistence
     3. Interactive project category filter
     4. Scroll-to-top, animated skill bars, and contact form validation
     5. Scroll-reveal animations (progressive enhancement)
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Small helpers ---------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ==========================================================================
     0. FOOTER YEAR
     ========================================================================== */
  const yearEl = $("#year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     1. THEME SWITCHER (dark / light, persisted with localStorage)
     ========================================================================== */
  const root = document.documentElement;
  const themeToggle = $("#theme-toggle");
  const themeColorMeta = $('meta[name="theme-color"]');
  const themeColors = { light: "#fadadd", dark: "#140a10" };

  /**
   * Apply a theme and keep the button label + browser chrome in sync.
   * @param {"light"|"dark"} theme
   * @param {boolean} persist - save the choice to localStorage
   */
  function applyTheme(theme, persist = true) {
    const nextTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", nextTheme);

    if (themeToggle) {
      const goingTo = nextTheme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", `Switch to ${goingTo} mode`);
      themeToggle.setAttribute("title", `Switch to ${goingTo} mode`);
    }

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", themeColors[nextTheme]);
    }

    if (persist) {
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (error) {
        /* Private browsing may block storage — the theme still works for this visit. */
      }
    }
  }

  // Sync the controls with the theme applied by the inline <head> script.
  applyTheme(root.getAttribute("data-theme") || "light", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // If the visitor has never chosen a theme, follow their OS preference live.
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystemThemeChange = (event) => {
    let hasSavedPreference = false;
    try {
      hasSavedPreference = Boolean(localStorage.getItem("portfolio-theme"));
    } catch (error) {
      hasSavedPreference = false;
    }
    if (!hasSavedPreference) {
      applyTheme(event.matches ? "dark" : "light", false);
    }
  };
  if (typeof systemTheme.addEventListener === "function") {
    systemTheme.addEventListener("change", onSystemThemeChange);
  } else if (typeof systemTheme.addListener === "function") {
    systemTheme.addListener(onSystemThemeChange);
  }

  /* ==========================================================================
     2. MOBILE NAVIGATION
     ========================================================================== */
  const header = $("#site-header");
  const navToggle = $("#nav-toggle");
  const primaryNav = $("#primary-nav");
  const navLinks = $$(".nav-link");
  const desktopNav = window.matchMedia("(min-width: 1025px)");

  function openNav() {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    primaryNav.classList.add("is-open");
    document.body.classList.add("nav-open");

    // Move focus into the menu so keyboard users do not have to tab backwards.
    const firstLink = $(".nav-link", primaryNav);
    if (firstLink) {
      window.requestAnimationFrame(() => firstLink.focus());
    }
  }

  function closeNav({ restoreFocus = false } = {}) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("nav-open");

    if (restoreFocus) {
      navToggle.focus();
    }
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close after choosing a link (the browser handles the smooth scroll).
    navLinks.forEach((link) => {
      link.addEventListener("click", () => closeNav());
    });

    // Clicking outside the header closes the panel.
    document.addEventListener("click", (event) => {
      if (!primaryNav.classList.contains("is-open")) return;
      if (!header.contains(event.target)) {
        closeNav();
      }
    });

    // Escape closes the panel and returns focus to the hamburger.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeNav({ restoreFocus: true });
      }
    });

    // Reset the menu when resizing up to desktop.
    const onDesktopChange = (event) => {
      if (event.matches) {
        closeNav();
      }
    };
    if (typeof desktopNav.addEventListener === "function") {
      desktopNav.addEventListener("change", onDesktopChange);
    } else if (typeof desktopNav.addListener === "function") {
      desktopNav.addListener(onDesktopChange);
    }
  }

  /* ==========================================================================
     3. PAGE SCROLL STATE + ACTIVE NAVIGATION LINK
     ========================================================================== */
  const sections = $$("main section[id]");
  const scrollTopButton = $("#scroll-top");
  let scrollTicking = false;

  function updateActiveLink() {
    if (!sections.length) return;

    const activationPoint = (header ? header.offsetHeight : 76) + 110;
    let currentId = sections[0].id;

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= activationPoint) {
        currentId = section.id;
      }
    });

    // At the very bottom of the page, force the last section (Contact) to be active.
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function onPageScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
    if (scrollTopButton) {
      scrollTopButton.classList.toggle("is-visible", window.scrollY > 480);
    }

    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateActiveLink();
        scrollTicking = false;
      });
    }
  }

  window.addEventListener("scroll", onPageScroll, { passive: true });
  window.addEventListener("resize", updateActiveLink);
  onPageScroll();

  /* ==========================================================================
     4. PROJECT CATEGORY FILTER
     ========================================================================== */
  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");
  const filterStatus = $("#filter-status");

  function applyProjectFilter(filter) {
    let visibleCount = 0;

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);

      if (matches) {
        visibleCount += 1;

        // A small entrance animation makes filtering feel responsive.
        if (!reduceMotion.matches && typeof card.animate === "function") {
          card.animate(
            [
              { opacity: 0, transform: "translateY(10px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 320, easing: "ease-out" }
          );
        }
      }
    });

    if (filterStatus) {
      if (filter === "all") {
        filterStatus.textContent = `Showing all ${visibleCount} projects.`;
      } else {
        const label = filter === "web" ? "web development" : "hardware / CpE";
        filterStatus.textContent = `Showing ${visibleCount} ${label} ${
          visibleCount === 1 ? "project" : "projects"
        }.`;
      }
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyProjectFilter(button.dataset.filter || "all");
    });
  });

  /* ==========================================================================
     5. SCROLL-TO-TOP BUTTON
     ========================================================================== */
  if (scrollTopButton) {
    scrollTopButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    });
  }

  /* ==========================================================================
     6. SCROLL REVEAL + SKILL BAR ANIMATIONS
     ========================================================================== */
  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    // No IntersectionObserver or reduced motion: show everything immediately.
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  /* ==========================================================================
     7. CONTACT FORM VALIDATION (front-end demonstration only)
     ========================================================================== */
  const form = $("#contact-form");
  const banner = $("#form-banner");
  const bannerClose = $("#form-banner-close");
  const messageInput = $("#message");
  const messageCount = $("#message-count");

  /**
   * Field rules. Each validator returns an empty string when valid,
   * or a human-friendly error message when invalid.
   */
  const fieldRules = {
    name: {
      input: $("#name"),
      error: $("#name-error"),
      validate(value) {
        if (!value.trim()) return "Please enter your full name.";
        if (value.trim().length < 2) return "Your name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      input: $("#email"),
      error: $("#email-error"),
      validate(value) {
        if (!value.trim()) return "Please enter your email address.";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(value.trim())) {
          return "Please enter a valid email address, like you@example.com.";
        }
        return "";
      },
    },
    subject: {
      input: $("#subject"),
      error: $("#subject-error"),
      validate(value) {
        if (!value.trim()) return "Please add a subject.";
        if (value.trim().length < 4) return "The subject must be at least 4 characters.";
        return "";
      },
    },
    message: {
      input: messageInput,
      error: $("#message-error"),
      validate(value) {
        if (!value.trim()) return "Please write a message.";
        if (value.trim().length < 20) {
          return "Please write at least 20 characters so I can understand your message.";
        }
        return "";
      },
    },
  };

  const touchedFields = new Set();

  function setFieldState(key, errorMessage) {
    const rule = fieldRules[key];
    if (!rule || !rule.input) return;

    const wrapper = rule.input.closest(".field");
    const hasError = Boolean(errorMessage);

    if (wrapper) {
      wrapper.classList.toggle("is-invalid", hasError);
    }
    rule.input.setAttribute("aria-invalid", hasError ? "true" : "false");

    if (rule.error) {
      rule.error.textContent = errorMessage;
    }
  }

  function validateField(key) {
    const rule = fieldRules[key];
    if (!rule || !rule.input) return true;

    const errorMessage = rule.validate(rule.input.value);
    setFieldState(key, errorMessage);
    return !errorMessage;
  }

  function clearAllFieldStates() {
    Object.keys(fieldRules).forEach((key) => setFieldState(key, ""));
    touchedFields.clear();
  }

  if (form) {
    // Validate while typing only after a field has been visited or submitted.
    Object.entries(fieldRules).forEach(([key, rule]) => {
      if (!rule.input) return;

      rule.input.addEventListener("blur", () => {
        touchedFields.add(key);
        validateField(key);
      });

      rule.input.addEventListener("input", () => {
        if (touchedFields.has(key)) {
          validateField(key);
        }
        // Hide an old confirmation banner when the user starts a new message.
        if (banner && !banner.hidden) {
          banner.hidden = true;
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const fieldKeys = Object.keys(fieldRules);
      fieldKeys.forEach((key) => touchedFields.add(key));

      // Validate every field so all errors are visible at once, then focus the first one.
      const invalidKeys = fieldKeys.filter((key) => !validateField(key));
      const firstInvalidKey = invalidKeys[0];

      if (firstInvalidKey) {
        const firstInvalidInput = fieldRules[firstInvalidKey].input;
        if (firstInvalidInput) {
          firstInvalidInput.focus({ preventScroll: true });
          firstInvalidInput.scrollIntoView({
            behavior: reduceMotion.matches ? "auto" : "smooth",
            block: "center",
          });
        }
        if (banner) banner.hidden = true;
        return;
      }

      // Valid input: show the honest, front-end-only confirmation.
      if (banner) {
        banner.hidden = false;
        banner.scrollIntoView({
          behavior: reduceMotion.matches ? "auto" : "smooth",
          block: "nearest",
        });
      }

      form.reset();
      clearAllFieldStates();
      updateMessageCount();
    });
  }

  function updateMessageCount() {
    if (!messageInput || !messageCount) return;
    messageCount.textContent = `${messageInput.value.length} / 500`;
  }

  if (messageInput) {
    messageInput.addEventListener("input", updateMessageCount);
    updateMessageCount();
  }

  if (bannerClose && banner) {
    bannerClose.addEventListener("click", () => {
      banner.hidden = true;
    });
  }
})();
