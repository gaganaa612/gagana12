/* ==========================================================================
   GAGANA — PORTFOLIO INTERACTIONS & EDITABLE CASE STUDY DATA
   Edit the PROJECTS array below to swap in your real projects, metrics,
   live demo links, and GitHub repositories.
   ========================================================================== */

const PROJECTS = [
  {
    id: "karya",
    index: "01",
    category: "Full-Stack",
    year: "2026",
    role: "Lead Full-Stack Developer",
    title: "Karya — Collaborative Sprint Workspace",
    summary:
      "A real-time Kanban workspace and async standup tracker built for small product teams who want speed without enterprise bloat.",
    metrics: [
      { value: "< 85ms", label: "Optimistic UI Sync" },
      { value: "4.2k", label: "Weekly Tasks Synced" },
      { value: "99/100", label: "Lighthouse Score" }
    ],
    challenge:
      "Small engineering teams were bouncing between heavy issue trackers and chat threads just to understand what shipped today. Updates felt sluggish, and keyboard-first workflows were an afterthought.",
    solution:
      "Designed an optimistic React state layer backed by a Node.js WebSocket server and PostgreSQL. Added conflict-free drag-and-drop ordering, instant command-palette navigation, and automated daily standup summaries.",
    highlights: [
      "Real-time presence cursors and live card locking via WebSockets.",
      "Full keyboard navigation supporting Vim-style quick moves and Cmd+K actions.",
      "Role-based workspace invites, CSV exports, and automated weekly digests."
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "WebSockets", "PostgreSQL", "Docker"],
    liveUrl: "https://example.com/karya",
    repoUrl: "https://github.com/"
  },
  {
    id: "bentogrid",
    index: "02",
    category: "Frontend",
    year: "2025",
    role: "Creator & UI Engineer",
    title: "BentoGrid — Design Token Studio",
    summary:
      "A zero-backend browser studio for crafting fluid typography scales, WCAG-checked color palettes, and exportable CSS / Tailwind tokens.",
    metrics: [
      { value: "AAA", label: "Contrast Validator" },
      { value: "12KB", label: "Gzipped Bundle" },
      { value: "3x", label: "Faster Handoff" }
    ],
    challenge:
      "Designers and developers frequently lost alignment between Figma palettes and production CSS variables, often catching low-contrast text only after deployment.",
    solution:
      "Built a pure client-side token workbench with live preview components, real-time APCA/WCAG contrast calculations, and instant one-click export to CSS custom properties, JSON, and Tailwind config.",
    highlights: [
      "Fluid clamp() typography generator with interactive viewport scrubber.",
      "Shareable URL hash encoding so teams can bookmark and share themes with no database.",
      "Instant light/dark pair generation preserving visual hierarchy."
    ],
    stack: ["React", "TypeScript", "CSS Variables", "WCAG 2.2", "Vite"],
    liveUrl: "https://example.com/bentogrid",
    repoUrl: "https://github.com/"
  },
  {
    id: "pulseapi",
    index: "03",
    category: "Tools & APIs",
    year: "2025",
    role: "Backend & CLI Developer",
    title: "PulseAPI — Lightweight Uptime Monitor",
    summary:
      "An easy-to-self-host API monitor tracking latency percentiles, SSL expiry, and uptime incidents with Slack and webhook alerts.",
    metrics: [
      { value: "99.98%", label: "Check Reliability" },
      { value: "p95", label: "Latency Buckets" },
      { value: "1 cmd", label: "Docker Deploy" }
    ],
    challenge:
      "Side projects and early-stage APIs rarely justified expensive observability suites, yet teams still needed early warnings before customers noticed downtime.",
    solution:
      "Engineered a lean scheduler in Node.js with Redis queues for multi-region synthetic checks, storing compact time-series rollups and firing deduplicated webhook alerts on threshold breaches.",
    highlights: [
      "Configurable retry backoff to avoid noisy false-positive alert storms.",
      "Public status page theme with clean editorial typography and incident notes.",
      "CLI companion for validating YAML endpoint configs inside CI pipelines."
    ],
    stack: ["Node.js", "Redis", "PostgreSQL", "Docker", "GitHub Actions"],
    liveUrl: "https://example.com/pulseapi",
    repoUrl: "https://github.com/"
  },
  {
    id: "nammatransit",
    index: "04",
    category: "Full-Stack",
    year: "2025",
    role: "Full-Stack Developer",
    title: "NammaTransit — Live Route Explorer",
    summary:
      "A mobile-first commuter web app offering offline-ready transit schedules, pinned stops, and clear transfer guidance.",
    metrics: [
      { value: "0.7s", label: "Cached Load Time" },
      { value: "100%", label: "Offline Schedules" },
      { value: "AA", label: "Screen Reader Pass" }
    ],
    challenge:
      "Existing transit sites were cluttered, slow on spotty mobile networks, and difficult to scan while rushing between bus and metro platforms.",
    solution:
      "Built a progressive web app paired with a FastAPI + PostGIS backend that pre-caches favorite routes via service workers and computes the cleanest multi-hop transfers.",
    highlights: [
      "Installable PWA with offline fallback schedules and instant stop search.",
      "High-contrast route diagrams designed for bright outdoor readability.",
      "Spatial stop lookup powered by PostGIS nearest-neighbor indexing."
    ],
    stack: ["TypeScript", "PWA", "FastAPI", "Python", "PostGIS"],
    liveUrl: "https://example.com/nammatransit",
    repoUrl: "https://github.com/"
  },
  {
    id: "verdant",
    index: "05",
    category: "Frontend",
    year: "2024",
    role: "Frontend Engineer",
    title: "Verdant — Editorial Storefront",
    summary:
      "A headless commerce storefront combining magazine-style storytelling with fast faceted filtering and a smooth checkout flow.",
    metrics: [
      { value: "99", label: "Performance Score" },
      { value: "0.9s", label: "LCP on 4G" },
      { value: "+24%", label: "Cart Completion" }
    ],
    challenge:
      "The client wanted an expressive, photography-led brand feel without sacrificing mobile checkout speed or search discoverability.",
    solution:
      "Paired statically generated Next.js catalog pages with responsive AVIF/WebP imagery, URL-synced category filters, and a resilient Stripe checkout integration.",
    highlights: [
      "Zero layout shift image slots and accessible slide-over shopping bag.",
      "Instant keyboard-searchable collection filters with smooth state transitions.",
      "Structured JSON-LD metadata for rich product search previews."
    ],
    stack: ["Next.js", "Tailwind CSS", "Stripe API", "TypeScript"],
    liveUrl: "https://example.com/verdant",
    repoUrl: "https://github.com/"
  },
  {
    id: "loglens",
    index: "06",
    category: "Tools & APIs",
    year: "2024",
    role: "Author",
    title: "LogLens — Structured Log Explorer",
    summary:
      "A zero-config browser inspector for NDJSON logs featuring regex filtering, trace ID grouping, and local-only privacy.",
    metrics: [
      { value: "50MB+", label: "Streamed Locally" },
      { value: "0", label: "Server Uploads" },
      { value: "60fps", label: "Virtual Scroll" }
    ],
    challenge:
      "Debugging gigabyte-scale local log dumps inside plain text editors was painful, while uploading sensitive production logs to third-party tools wasn't acceptable.",
    solution:
      "Created a pure JavaScript explorer that parses NDJSON streams inside a Web Worker so the main UI stays responsive while filtering tens of thousands of entries.",
    highlights: [
      "Non-blocking Web Worker indexing for regex, level, and timestamp filters.",
      "One-click trace correlation grouping related HTTP and worker events.",
      "Drag-and-drop file loading — nothing ever leaves the user’s machine."
    ],
    stack: ["JavaScript", "Web Workers", "Streams API", "Node CLI"],
    liveUrl: "https://example.com/loglens",
    repoUrl: "https://github.com/"
  }
];

(function () {
  const html = document.documentElement;
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const toast = document.getElementById("toast");

  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  /* ==================== THEME TOGGLE ==================== */
  const savedTheme = localStorage.getItem("gagana-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    html.setAttribute("data-theme", savedTheme);
  }

  function updateThemeAria() {
    if (!themeToggle) return;
    const isDark = html.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
  }
  updateThemeAria();

  themeToggle?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("gagana-theme", next);
    updateThemeAria();
    showToast(next === "dark" ? "Dark editorial mode" : "Light paper mode");
  });

  /* ==================== HEADER & SCROLL SPY ==================== */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function onScroll() {
    const scrollY = window.scrollY;
    header?.classList.toggle("is-scrolled", scrollY > 12);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    const offset = scrollY + 140;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === activeId);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ==================== MOBILE MENU ==================== */
  function setMobileMenu(open) {
    menuToggle?.classList.toggle("is-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
    menuToggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu?.classList.toggle("is-open", open);
    mobileMenu?.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle?.addEventListener("click", () => {
    if (!mobileMenu) return;
    setMobileMenu(!mobileMenu.classList.contains("is-open"));
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  /* ==================== REVEAL ON SCROLL ==================== */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ==================== PROJECT FILTER ==================== */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectsGrid = document.getElementById("projectsGrid");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      projectsGrid?.classList.toggle("is-filtered", filter !== "all");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* ==================== CASE STUDY DRAWER ==================== */
  const backdrop = document.getElementById("drawerBackdrop");
  const drawer = document.getElementById("caseDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const drawerPrev = document.getElementById("drawerPrev");
  const drawerNext = document.getElementById("drawerNext");

  let activeProjectIndex = 0;
  let lastFocusedEl = null;

  function renderProject(index) {
    const p = PROJECTS[index];
    if (!p || !drawer) return;
    activeProjectIndex = index;

    const indexEl = document.getElementById("drawerIndex");
    const catEl = document.getElementById("drawerCategory");
    const yearEl = document.getElementById("drawerYear");
    const roleEl = document.getElementById("drawerRole");
    const titleEl = document.getElementById("drawerTitle");
    const summaryEl = document.getElementById("drawerSummary");
    const challengeEl = document.getElementById("drawerChallenge");
    const solutionEl = document.getElementById("drawerSolution");
    const metricsEl = document.getElementById("drawerMetrics");
    const highlightsEl = document.getElementById("drawerHighlights");
    const stackEl = document.getElementById("drawerStack");
    const liveEl = document.getElementById("drawerLive");
    const repoEl = document.getElementById("drawerRepo");

    if (indexEl) indexEl.textContent = `CASE STUDY — ${p.index}`;
    if (catEl) {
      catEl.textContent = p.category;
      catEl.className = "tag " + (p.category === "Full-Stack" ? "tag-accent" : p.category === "Frontend" ? "tag-teal" : "");
    }
    if (yearEl) yearEl.textContent = p.year;
    if (roleEl) roleEl.textContent = p.role;
    if (titleEl) titleEl.textContent = p.title;
    if (summaryEl) summaryEl.textContent = p.summary;
    if (challengeEl) challengeEl.textContent = p.challenge;
    if (solutionEl) solutionEl.textContent = p.solution;

    if (metricsEl) {
      metricsEl.replaceChildren(
        ...p.metrics.map((m) => {
          const box = document.createElement("div");
          box.className = "drawer-metric-box";
          const strong = document.createElement("strong");
          strong.textContent = m.value;
          const label = document.createElement("span");
          label.textContent = m.label;
          box.append(strong, label);
          return box;
        })
      );
    }

    if (highlightsEl) {
      highlightsEl.replaceChildren(
        ...p.highlights.map((h) => {
          const li = document.createElement("li");
          li.textContent = h;
          return li;
        })
      );
    }

    if (stackEl) {
      stackEl.replaceChildren(
        ...p.stack.map((s) => {
          const li = document.createElement("li");
          li.textContent = s;
          return li;
        })
      );
    }

    if (liveEl) liveEl.href = p.liveUrl;
    if (repoEl) repoEl.href = p.repoUrl;

    const drawerContent = drawer.querySelector(".drawer-content");
    if (drawerContent) drawerContent.scrollTop = 0;
  }

  function openDrawer(projectId) {
    if (!backdrop || !drawer) return;
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    lastFocusedEl = document.activeElement;
    renderProject(idx);
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    drawer.focus();
  }

  function closeDrawer() {
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openDrawer(card.dataset.projectId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDrawer(card.dataset.projectId);
      }
    });
  });

  drawerClose?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", (e) => {
    if (e.target === backdrop) closeDrawer();
  });

  drawerPrev?.addEventListener("click", () => {
    const nextIdx = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
    renderProject(nextIdx);
  });

  drawerNext?.addEventListener("click", () => {
    const nextIdx = (activeProjectIndex + 1) % PROJECTS.length;
    renderProject(nextIdx);
  });

  document.addEventListener("keydown", (e) => {
    const drawerOpen = Boolean(backdrop?.classList.contains("is-open"));
    const menuOpen = Boolean(mobileMenu?.classList.contains("is-open"));

    if (e.key === "Escape") {
      if (drawerOpen) closeDrawer();
      if (menuOpen) setMobileMenu(false);
    } else if (drawerOpen) {
      if (e.key === "ArrowLeft") {
        renderProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
      } else if (e.key === "ArrowRight") {
        renderProject((activeProjectIndex + 1) % PROJECTS.length);
      }
    }
  });

  /* ==================== COPY EMAIL ==================== */
  const copyBtn = document.getElementById("copyEmailBtn");
  const copyLabel = document.getElementById("copyBtnLabel");
  const emailText = document.getElementById("emailText");

  copyBtn?.addEventListener("click", async () => {
    const email = emailText?.textContent.trim() || "hello@gagana.dev";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    if (copyLabel) copyLabel.textContent = "Copied!";
    showToast(`Copied ${email}`);
    setTimeout(() => {
      if (copyLabel) copyLabel.textContent = "Copy";
    }, 2000);
  });

  /* ==================== RÉSUMÉ PLACEHOLDER LINK ==================== */
  document.getElementById("resumeLink")?.addEventListener("click", (e) => {
    e.preventDefault();
    showToast("Add your PDF to assets/resume.pdf and link it here");
  });

  /* ==================== CONTACT FORM VALIDATION ==================== */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const msgInput = document.getElementById("senderMessage");

    const nameErr = document.getElementById("nameError");
    const emailErr = document.getElementById("emailError");
    const msgErr = document.getElementById("messageError");

    if (!nameInput || !emailInput || !msgInput || !nameErr || !emailErr || !msgErr || !formStatus) {
      return;
    }

    nameErr.textContent = "";
    emailErr.textContent = "";
    msgErr.textContent = "";
    formStatus.textContent = "";

    let valid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nameInput.value.trim()) {
      nameErr.textContent = "Please enter your name.";
      valid = false;
    }
    if (!emailPattern.test(emailInput.value.trim())) {
      emailErr.textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (msgInput.value.trim().length < 10) {
      msgErr.textContent = "Please write a short message (at least 10 characters).";
      valid = false;
    }

    if (!valid) return;

    formStatus.textContent = `Thanks, ${nameInput.value.trim()}! Your message was validated (connect Formspree or EmailJS to receive emails live).`;
    showToast("Message ready to send");
    form.reset();
  });

  /* ==================== FOOTER YEAR ==================== */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
