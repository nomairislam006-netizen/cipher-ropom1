/* ==========================================================================
   main.js — UI bootstrap
   --------------------------------------------------------------------------
   Responsibilities:
   • Responsive navbar state (hamburger, focus handling, scroll lock)
   • Sticky header appearance on scroll
   • Smooth in-page scrolling with sticky-header offset
   • Data-driven skills and projects rendering
   • Project filtering and native dialog details
   • Copy-to-clipboard feedback and contact form fallback
   ========================================================================== */

(() => {
  "use strict";

  const SCROLL_OFFSET = 12;
  const MOBILE_QUERY = "(max-width: 860px)";

  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.getElementById("primary-nav");

  const portfolio = window.PORTFOLIO_DATA || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileViewport = window.matchMedia(MOBILE_QUERY);

  let navOpen = false;

  /* ------------------------------------------------------------------------
     Navigation
     ------------------------------------------------------------------------ */

  const getFocusable = () => [toggle, ...nav.querySelectorAll("a[href]")];

  function openNav() {
    if (navOpen || !mobileViewport.matches || !toggle || !nav) return;

    navOpen = true;
    document.documentElement.classList.add("is-nav-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");

    const firstLink = nav.querySelector("a[href]");
    if (firstLink) window.requestAnimationFrame(() => firstLink.focus());
  }

  function closeNav({ restoreFocus = false } = {}) {
    if (!navOpen) return;

    navOpen = false;
    document.documentElement.classList.remove("is-nav-open");

    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }

    if (restoreFocus && toggle) toggle.focus();
  }

  function initNavigation() {
    if (!header || !toggle || !nav) return;

    toggle.addEventListener("click", () => {
      if (navOpen) {
        closeNav({ restoreFocus: true });
      } else {
        openNav();
      }
    });

    // Close after choosing a destination; smooth scroll takes over next.
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a[href]")) closeNav();
    });

    // Close when clicking outside the header.
    document.addEventListener("click", (event) => {
      if (navOpen && !header.contains(event.target)) closeNav();
    });

    // Escape closes and returns focus; Tab stays inside the open panel.
    document.addEventListener("keydown", (event) => {
      if (!navOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeNav({ restoreFocus: true });
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Leaving the mobile breakpoint resets the menu.
    mobileViewport.addEventListener("change", (event) => {
      if (!event.matches) closeNav();
    });
  }

  /* ------------------------------------------------------------------------
     Skills — render groups from js/data.js
     ------------------------------------------------------------------------ */

  const ICON_PATHS = {
    layout:
      '<rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M9 9v11" />',
    server:
      '<rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.01M7 16.5h.01" />',
    database:
      '<ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />',
    bot:
      '<rect x="4" y="8" width="16" height="11" rx="2.5" /><path d="M12 8V4.5M9 13h.01M15 13h.01M9 16.5h6" />',
    ruler:
      '<path d="M3 16.5 16.5 3l4.5 4.5L7.5 21 3 16.5Z" /><path d="m8 11.5 2 2M11 8.5l2 2M14 5.5l2 2" />',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6" />',
    external:
      '<path d="M14 4h6v6M20 4l-9 9M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />',
    default:
      '<path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15" /><path d="M12 8.5v7M8.5 12h7" />',
  };

  function createIcon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.innerHTML = ICON_PATHS[name] || ICON_PATHS.default;
    return svg;
  }

  function renderSkills() {
    const mount = document.querySelector("[data-skills-grid]");
    const groups = Array.isArray(portfolio.skills) ? portfolio.skills : [];

    if (!mount || groups.length === 0) return;

    const fragment = document.createDocumentFragment();

    groups.forEach((entry, index) => {
      const card = document.createElement("article");
      card.className = "skill-card";

      const head = document.createElement("div");
      head.className = "skill-card__head";

      const iconWrap = document.createElement("span");
      iconWrap.className = "skill-card__icon";
      iconWrap.appendChild(createIcon(entry.icon));

      const counter = document.createElement("span");
      counter.className = "skill-card__index";
      counter.setAttribute("aria-hidden", "true");
      counter.textContent = String(index + 1).padStart(2, "0");

      head.append(iconWrap, counter);

      const title = document.createElement("h3");
      title.className = "skill-card__title";
      title.textContent = entry.group;

      const description = document.createElement("p");
      description.className = "skill-card__desc";
      description.textContent = entry.description || "";

      const tags = document.createElement("ul");
      tags.className = "skill-card__tags";
      tags.setAttribute("role", "list");

      const items = Array.isArray(entry.items) ? entry.items : [];
      items.forEach((item) => {
        const tag = document.createElement("li");
        tag.textContent = item;
        tags.appendChild(tag);
      });

      card.append(head, title, description, tags);
      fragment.appendChild(card);
    });

    mount.replaceChildren(fragment);
    mount.classList.toggle("skills__grid--five", groups.length === 5);
  }

  /* ------------------------------------------------------------------------
     Projects — render, filter, and detail modal
     ------------------------------------------------------------------------ */

  const PROJECT_CATEGORY_MAP = {
    "Web & UI": "web",
    Apps: "apps",
    "Web Scraping": "automation",
    "AI Automation": "automation",
  };

  function createTagList(items, className) {
    const list = document.createElement("ul");
    list.className = className;
    list.setAttribute("role", "list");

    (Array.isArray(items) ? items : []).forEach((item) => {
      const tag = document.createElement("li");
      tag.textContent = item;
      list.appendChild(tag);
    });

    return list;
  }

  function updateProjectCount(visible) {
    const counter = document.querySelector("[data-project-count]");
    if (!counter) return;

    counter.textContent = `${visible} project${visible === 1 ? "" : "s"}`;
  }

  function getProjectDemo(project) {
    return typeof project.links?.demo === "string" ? project.links.demo.trim() : "";
  }

  function renderProjects() {
    const grid = document.querySelector("[data-projects-grid]");
    const entries = Array.isArray(portfolio.projects) ? portfolio.projects : [];

    if (!grid || entries.length === 0) return;

    const fragment = document.createDocumentFragment();

    entries.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.dataset.projectId = project.id;
      card.dataset.category = PROJECT_CATEGORY_MAP[project.category] || "other";

      const top = document.createElement("div");
      top.className = "project-card__top";

      const category = document.createElement("span");
      category.className = "project-card__category";
      category.textContent = project.category;

      const meta = document.createElement("div");
      meta.className = "project-card__meta";

      if (getProjectDemo(project)) {
        const live = document.createElement("span");
        live.className = "project-card__live";
        live.textContent = "Live";
        meta.appendChild(live);
      }

      const year = document.createElement("span");
      year.className = "project-card__year";
      year.textContent = project.year;
      meta.appendChild(year);

      top.append(category, meta);

      const title = document.createElement("h3");
      title.className = "project-card__title";
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.className = "project-card__summary";
      summary.textContent = project.summary;

      const stack = createTagList(project.stack, "project-card__stack");

      const footer = document.createElement("div");
      footer.className = "project-card__footer";

      const cta = document.createElement("span");
      cta.className = "project-card__cta";
      cta.append("View case study", createIcon("arrow"));

      footer.appendChild(cta);

      const demo = getProjectDemo(project);
      if (demo && demo !== "#") {
        const liveLink = document.createElement("a");
        liveLink.className = "project-card__live-link";
        liveLink.href = demo;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        liveLink.setAttribute(
          "aria-label",
          `Open ${project.title} live site in a new tab`
        );
        liveLink.append("Live site", createIcon("external"));
        footer.appendChild(liveLink);
      }

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "project-card__trigger";
      trigger.dataset.projectOpen = project.id;
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-label", `View ${project.title} project details`);

      card.append(top, title, summary, stack, footer, trigger);
      fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
    updateProjectCount(entries.length);
  }

  function initProjectFilters() {
    const bar = document.querySelector("[data-project-filters]");
    const grid = document.querySelector("[data-projects-grid]");
    const empty = document.querySelector("[data-projects-empty]");

    if (!bar || !grid) return;

    let activeFilter = "all";

    const applyFilter = (filter) => {
      const cards = [...grid.querySelectorAll(".project-card")];
      let visible = 0;

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
        card.getAnimations().forEach((animation) => animation.cancel());

        if (!matches) return;

        const index = visible;
        visible += 1;

        if (!reducedMotion.matches) {
          card.animate(
            [
              { opacity: 0, transform: "translateY(10px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            {
              duration: 320,
              delay: Math.min(index, 5) * 45,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "both",
            }
          );
        }
      });

      if (empty) empty.hidden = visible !== 0;
      updateProjectCount(visible);
    };

    bar.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button || !bar.contains(button)) return;

      const filter = button.dataset.filter;
      if (!filter || filter === activeFilter) return;

      activeFilter = filter;

      bar.querySelectorAll("[data-filter]").forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      applyFilter(filter);
    });
  }

  function createModalBlock(title, text) {
    const block = document.createElement("div");
    block.className = "project-modal__block";

    const heading = document.createElement("h3");
    heading.className = "project-modal__block-title";
    heading.textContent = title;

    const body = document.createElement("p");
    body.className = "project-modal__block-text";
    body.textContent = text;

    block.append(heading, body);
    return block;
  }

  function fillProjectModal(content, project) {
    const meta = document.createElement("div");
    meta.className = "project-modal__meta";

    const category = document.createElement("span");
    category.className = "project-modal__category";
    category.textContent = project.category;

    const year = document.createElement("span");
    year.className = "project-modal__year";
    year.textContent = project.year;

    meta.append(category, year);

    if (project.context) {
      const context = document.createElement("span");
      context.className = "project-modal__context";
      context.textContent = project.context;
      meta.appendChild(context);
    }

    if (project.featured) {
      const featured = document.createElement("span");
      featured.className = "project-modal__featured";
      featured.textContent = "Featured";
      meta.appendChild(featured);
    }

    const title = document.createElement("h2");
    title.className = "project-modal__title";
    title.id = "project-modal-title";
    title.textContent = project.title;

    const summary = document.createElement("p");
    summary.className = "project-modal__summary";
    summary.textContent = project.summary;

    const details = document.createElement("div");
    details.className = "project-modal__details";
    details.append(
      createModalBlock("The problem", project.problem || ""),
      createModalBlock("The solution", project.solution || "")
    );

    const how = document.createElement("section");
    how.className = "project-modal__section";

    const howTitle = document.createElement("h3");
    howTitle.className = "project-modal__section-title";
    howTitle.textContent = "How it works";

    const steps = document.createElement("ol");
    steps.className = "project-modal__steps";

    (Array.isArray(project.howItWorks) ? project.howItWorks : []).forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      steps.appendChild(item);
    });

    how.append(howTitle, steps);

    const stackSection = document.createElement("section");
    stackSection.className = "project-modal__section";

    const stackTitle = document.createElement("h3");
    stackTitle.className = "project-modal__section-title";
    stackTitle.textContent = "Stack";

    const stack = createTagList(project.stack, "project-modal__tags");
    stackSection.append(stackTitle, stack);

    const links = document.createElement("div");
    links.className = "project-modal__links";

    const demo = getProjectDemo(project);
    const repo = typeof project.links?.repo === "string" ? project.links.repo.trim() : "";

    const addLink = (href, label, primary) => {
      const link = document.createElement("a");
      link.className = `btn ${primary ? "btn--primary" : "btn--ghost"}`;
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      links.appendChild(link);
    };

    if (demo && demo !== "#") addLink(demo, "Visit live site", true);
    if (repo && repo !== "#") addLink(repo, "View source", false);

    if (!links.childElementCount) {
      const note = document.createElement("p");
      note.className = "project-modal__note";
      note.textContent = "Private build — walkthrough available on request.";
      links.appendChild(note);
    }

    if (demo && demo !== "#") {
      const url = document.createElement("span");
      url.className = "project-modal__url";
      url.textContent = demo.replace(/^https?:\/\//, "").replace(/\/$/, "");
      links.appendChild(url);
    }

    content.replaceChildren(meta, title, summary, details, how, stackSection, links);
  }

  function initProjectModal() {
    const modal = document.querySelector("[data-project-modal]");
    const content = document.querySelector("[data-modal-content]");
    const grid = document.querySelector("[data-projects-grid]");

    if (!modal || !content || !grid) return;

    const entries = Array.isArray(portfolio.projects) ? portfolio.projects : [];
    const closeButton = modal.querySelector("[data-modal-close]");
    let lastTrigger = null;

    const closeModal = () => {
      if (typeof modal.close === "function") {
        modal.close();
      } else {
        modal.removeAttribute("open");
      }

      document.documentElement.classList.remove("is-modal-open");

      if (lastTrigger) {
        window.requestAnimationFrame(() => lastTrigger.focus());
      }
    };

    grid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-project-open]");
      if (!trigger) return;

      const project = entries.find((entry) => entry.id === trigger.dataset.projectOpen);
      if (!project) return;

      lastTrigger = trigger;
      fillProjectModal(content, project);

      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }

      document.documentElement.classList.add("is-modal-open");

      if (closeButton) {
        window.requestAnimationFrame(() => closeButton.focus());
      }
    });

    if (closeButton) {
      closeButton.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });

    // Native Escape/cancel handling, with an explicit key fallback.
    modal.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeModal();
    });

    modal.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      closeModal();
    });

    modal.addEventListener("close", () => {
      document.documentElement.classList.remove("is-modal-open");
    });
  }

  /* ------------------------------------------------------------------------
     Contact — copy feedback and mailto fallback
     ------------------------------------------------------------------------ */

  function initContact() {
    const toast = document.querySelector("[data-toast]");
    const contactEmail = portfolio.profile?.email || "nomairislam006@gmail.com";
    let toastTimer;

    const showToast = (message) => {
      if (!toast) return;

      toast.textContent = message;
      toast.classList.add("is-visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.classList.remove("is-visible");
      }, 3200);
    };

    const copyText = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch {
          // Fall through to the legacy path.
        }
      }

      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "-1000px";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();

      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }

      field.remove();
      return copied;
    };

    document.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-copy]");
      if (!button) return;

      const value = button.dataset.copy;
      if (!value) return;

      const copied = await copyText(value);
      const label = button.dataset.copyLabel || "Value";

      if (copied) {
        button.classList.add("is-copied");
        window.setTimeout(() => button.classList.remove("is-copied"), 1600);
        showToast(`${label} copied to clipboard.`);
      } else {
        showToast(`Couldn't copy — please select the ${label.toLowerCase()} manually.`);
      }
    });

    const form = document.querySelector("[data-contact-form]");
    if (!form) return;

    const submitButton = form.querySelector('button[type="submit"]');
    const originalLabel = submitButton ? submitButton.textContent : "Send message";

    const openMailto = (data) => {
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const endpoint = (form.dataset.endpoint || "").trim();

      if (!endpoint) {
        openMailto(data);
        showToast("Opening your email app with the message ready.");
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending…";
      }

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error("Request failed");

        form.reset();
        showToast("Message sent — I'll get back to you soon.");
      } catch {
        showToast("Couldn't send right now. Opening your email app instead.");
        openMailto(data);
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalLabel;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */

  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );

    const targets = [
      ...document.querySelectorAll(".reveal"),
      ...document.querySelectorAll("[data-reveal]"),
      ...document.querySelectorAll(".section-header"),
      ...document.querySelectorAll(".skill-card"),
      ...document.querySelectorAll(".project-card"),
    ];

    targets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Back to top
     ------------------------------------------------------------------------ */

  function initBackToTop() {
    const button = document.querySelector(".back-to-top");
    if (!button) return;

    let ticking = false;

    const update = () => {
      const show = window.scrollY > 300;
      button.classList.toggle("is-visible", show);
      ticking = false;
    };

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );

    update();
  }

  /* ------------------------------------------------------------------------
     Sticky header appearance
     ------------------------------------------------------------------------ */

  function initHeaderState() {
    if (!header) return;

    let ticking = false;

    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );

    update();
  }

  /* ------------------------------------------------------------------------
     Smooth in-page scrolling
     ------------------------------------------------------------------------ */

  function initSmoothScroll() {
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      closeNav();

      const top = Math.max(
        0,
        target.getBoundingClientRect().top +
          window.scrollY -
          (header ? header.offsetHeight : 0) -
          SCROLL_OFFSET
      );

      window.scrollTo({
        top,
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });

      if (window.history.pushState) {
        window.history.pushState(null, "", hash);
      }

      // Keep keyboard focus in sync with the visual jump.
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    });
  }

  renderSkills();
  renderProjects();
  initReveal();
  initProjectFilters();
  initProjectModal();
  initContact();
  initNavigation();
  initHeaderState();
  initBackToTop();
  initSmoothScroll();
})();
