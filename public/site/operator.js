(() => {
  "use strict";

  /* ---------- Sticky nav scroll state ---------- */
  const nav = document.querySelector(".ox-nav");
  if (nav) {
    const syncNav = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
    syncNav();
    window.addEventListener("scroll", syncNav, { passive: true });
  }

  /* ---------- Mobile drawer ---------- */
  const toggle = document.querySelector(".ox-menu-toggle");
  const drawer = document.getElementById("menu");
  if (toggle && drawer) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      drawer.setAttribute("data-open", String(open));
      drawer.inert = !open;
      document.body.classList.toggle("menu-open", open);
    };

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", (mq) => {
      if (mq.matches) setOpen(false);
    });
  }

  /* ---------- Hero mouse parallax ---------- */
  const hero = document.querySelector(".ox-hero");
  const heroImg = document.querySelector(".ox-hero-media img");
  if (hero && heroImg) {
    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroImg.style.setProperty("--px", `${(nx * -18).toFixed(1)}px`);
      heroImg.style.setProperty("--py", `${(ny * -14).toFixed(1)}px`);
    }, { passive: true });
    hero.addEventListener("pointerleave", () => {
      heroImg.style.setProperty("--px", "0px");
      heroImg.style.setProperty("--py", "0px");
    });
  }

  /* ---------- Hero word scrambler / cycler ---------- */
  const cycler = document.querySelector("[data-cycle]");
  if (cycler) {
    const words = (cycler.getAttribute("data-cycle") || "ENGINEERING,AUTOMATION,AI SYSTEMS")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\";
    let idx = 0;

    const scrambleTo = (target) => {
      cycler.classList.add("is-scrambling");
      let frame = 0;
      const total = 15;
      const timer = setInterval(() => {
        frame++;
        const resolved = Math.floor((frame / total) * target.length);
        let out = "";
        for (let i = 0; i < target.length; i++) {
          if (i < resolved || target[i] === " ") out += target[i];
          else out += chars[Math.floor(Math.random() * chars.length)];
        }
        cycler.textContent = out;
        if (frame >= total) {
          cycler.textContent = target;
          cycler.classList.remove("is-scrambling");
          clearInterval(timer);
        }
      }, 34);
    };

    if (words.length > 1) {
      const advance = () => {
        if (document.hidden) return;
        idx = (idx + 1) % words.length;
        scrambleTo(words[idx]);
      };
      setTimeout(() => {
        advance();
        setInterval(advance, 2500);
      }, 950);
    }
  }

  /* ---------- Scroll-linked word-by-word reveal ({WHO WE ARE}) ---------- */
  const statement = document.querySelector("[data-word-reveal]");
  if (statement) {
    const tokens = statement.textContent.trim().split(/\s+/);
    statement.setAttribute("aria-label", tokens.join(" "));
    statement.textContent = "";
    const spans = tokens.map((word, i) => {
      const span = document.createElement("span");
      span.className = "reveal-w";
      span.setAttribute("aria-hidden", "true");
      span.textContent = word;
      statement.appendChild(span);
      if (i < tokens.length - 1) statement.appendChild(document.createTextNode(" "));
      return span;
    });

    let raf = 0;
    const paint = () => {
      raf = 0;
      const rect = statement.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.36;
      const p = Math.max(0, Math.min(1, (start - rect.top) / (start - end + rect.height * 0.45)));
      const lit = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("is-lit", i < lit));
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(paint);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    paint();
  }

  /* ---------- Rolling digit odometer setup ({ENGINEERING STANDARD}) ---------- */
  document.querySelectorAll("[data-odo]").forEach((el) => {
    const value = (el.getAttribute("data-odo") || "").trim();
    const wrap = document.createElement("span");
    wrap.className = "ox-odo";
    wrap.setAttribute("aria-label", el.textContent.trim());
    el.setAttribute("aria-hidden", "false");
    el.textContent = "";

    let delay = 0;
    for (const ch of value) {
      if (/\d/.test(ch)) {
        const slot = document.createElement("span");
        slot.className = "ox-odo-slot";
        const reel = document.createElement("span");
        reel.className = "ox-odo-reel";
        reel.style.setProperty("--digit", ch);
        reel.style.setProperty("--od", `${delay}ms`);
        for (let d = 0; d <= 9; d++) {
          const num = document.createElement("span");
          num.textContent = String(d);
          reel.appendChild(num);
        }
        slot.appendChild(reel);
        wrap.appendChild(slot);
        delay += 90;
      } else {
        const em = document.createElement("em");
        em.textContent = ch;
        wrap.appendChild(em);
      }
    }
    el.appendChild(wrap);
  });

  /* ---------- Scroll reveals + count-up + bar staggers ---------- */
  document.querySelectorAll(".ox-bars").forEach((bars) => {
    Array.from(bars.children).forEach((bar, i) => {
      bar.style.setProperty("--bd", `${i * 75}ms`);
    });
  });

  const revealGroups = [
    ".ox-head",
    ".ox-who-card",
    ".ox-work-card",
    ".ox-bento-card",
    ".ox-metric",
    ".ox-proof-card",
    ".ox-tier",
    ".ox-note-card",
    ".ox-contact-card",
    ".ox-faq details"
  ];

  const revealTargets = [];
  revealGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      const siblings = Array.from(el.parentElement ? el.parentElement.children : []);
      const idx = Math.max(0, siblings.indexOf(el));
      el.classList.add("ox-reveal");
      el.style.setProperty("--delay", `${Math.min(idx, 4) * 85}ms`);
      revealTargets.push(el);
    });
  });

  const animateCountUp = (el) => {
    const target = parseFloat(el.getAttribute("data-countup") || "0");
    if (!target) return;
    const suffix = el.getAttribute("data-suffix") || "%";
    const start = performance.now();
    const dur = 1200;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = (target * eased).toFixed(1);
      const parts = current.split(".");
      el.innerHTML = `${parts[0]}<span>.</span>${parts[1]}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        const countEl = entry.target.querySelector("[data-countup]");
        if (countEl) animateCountUp(countEl);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Live pipeline chip pulse in {WHY DOREFIN} ---------- */
  const bentoDiagrams = document.querySelectorAll(".ox-bento-diagram");
  if (bentoDiagrams.length) {
    let step = 0;
    const pulse = () => {
      if (document.hidden) return;
      bentoDiagrams.forEach((diagram) => {
        const rows = Array.from(diagram.querySelectorAll(".ox-bento-chip-row"));
        rows.forEach((row, i) => row.classList.toggle("is-pulse", i === step % rows.length));
      });
      step++;
    };
    pulse();
    setInterval(pulse, 1250);
  }

  /* ---------- Sticky service card stack depth + impact parallax ---------- */
  const serviceCards = Array.from(document.querySelectorAll(".ox-service-card"));
  const impactSection = document.querySelector(".ox-impact");

  if (serviceCards.length > 1 || impactSection) {
    let scrollRaf = 0;
    const updateScrollFx = () => {
      scrollRaf = 0;
      if (window.innerWidth >= 900 && serviceCards.length > 1) {
        serviceCards.forEach((card, i) => {
          const next = serviceCards[i + 1];
          if (!next) {
            card.style.setProperty("--stack-scale", "1");
            card.style.setProperty("--stack-dim", "1");
            return;
          }
          const cardTop = card.getBoundingClientRect().top;
          const nextTop = next.getBoundingClientRect().top;
          const gap = nextTop - cardTop;
          const progress = Math.max(0, Math.min(1, 1 - gap / 420));
          card.style.setProperty("--stack-scale", (1 - progress * 0.05).toFixed(3));
          card.style.setProperty("--stack-dim", (1 - progress * 0.32).toFixed(3));
        });
      } else {
        serviceCards.forEach((card) => {
          card.style.setProperty("--stack-scale", "1");
          card.style.setProperty("--stack-dim", "1");
        });
      }

      if (impactSection) {
        const rect = impactSection.getBoundingClientRect();
        const vh = window.innerHeight;
        const center = (rect.top + rect.height / 2 - vh / 2) / vh;
        impactSection.style.setProperty("--impact-y", `${(center * -42).toFixed(1)}px`);
      }
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(updateScrollFx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScrollFx();
  }

  /* ---------- Interactive delivery / case carousel ---------- */
  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const items = [
      {
        quote: "\"We turned fragmented WhatsApp, email, and legacy ERP orders into an automated validation and dispatch flow, with human sign-off on exceptions only.\"",
        author: "Operations & ERP Rescue",
        role: "Cross-System Integration & Triage"
      },
      {
        quote: "\"Complex multi-page invoices and PDF manifests are parsed, matched against PO rules, and flagged for variance before posting to the ledger.\"",
        author: "Finance & Document Pipelines",
        role: "Structured AI Extraction & Audit"
      },
      {
        quote: "\"When an industry needed scattered field drops turned into structured outputs and distributed across 4 channels, we shipped Vartmaan AI and Socia AI.\"",
        author: "Vertical Platform Engineering",
        role: "End-to-End Product Architecture"
      },
      {
        quote: "\"You work directly with senior systems engineers who have built across supply chain, fintech, and DeFi. Zero fluff, clean IP handoff.\"",
        author: "Founder-Led Problem Solving",
        role: "Dorefin AI Technologies Pvt Ltd"
      }
    ];

    const quoteEl = carousel.querySelector("[data-carousel-quote]");
    const authorEl = carousel.querySelector("[data-carousel-author]");
    const roleEl = carousel.querySelector("[data-carousel-role]");
    const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
    let active = 0;
    let paused = false;

    const show = (next) => {
      const target = (next + items.length) % items.length;
      if (target === active) return;
      active = target;
      const item = items[active];
      carousel.classList.add("is-swapping");
      setTimeout(() => {
        quoteEl.textContent = item.quote;
        authorEl.textContent = item.author;
        roleEl.textContent = item.role;
        dots.forEach((dot, i) => dot.setAttribute("aria-current", i === active ? "true" : "false"));
        carousel.classList.remove("is-swapping");
      }, 180);
    };

    carousel.addEventListener("pointerenter", () => { paused = true; });
    carousel.addEventListener("pointerleave", () => { paused = false; });
    carousel.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-carousel-dot]");
      if (dot) {
        e.stopPropagation();
        show(Number(dot.getAttribute("data-carousel-dot")) || 0);
        return;
      }
      show(active + 1);
    });

    setInterval(() => {
      if (!paused && !document.hidden) show(active + 1);
    }, 5200);
  }

  /* ---------- Product screenshot tabs (/products) ---------- */
  const shots = document.querySelector("[data-shots]");
  if (shots) {
    const tabs = Array.from(shots.querySelectorAll('[role="tab"]'));
    const urlBar = shots.querySelector("[data-shots-url]");
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) {
          panel.hidden = !on;
          panel.classList.toggle("is-active", on);
          if (on && urlBar) urlBar.textContent = panel.getAttribute("data-url") || "";
        }
      });
      if (focus) tab.focus();
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          select(next, true);
        }
      });
    });
  }

  /* ---------- 1. /products — Full-Width Editorial Visual Plate Stage ---------- */
  const gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    const plates = {
      systems: {
        img: "/site/images/service-systems.jpg",
        alt: "Custom enterprise modular software and API architecture",
        title: "Custom Internal Consoles & Backends",
        desc: "When spreadsheets break or existing tools choke under load, we build fast internal platforms tailored to your rules.",
        href: "/contact?product=Custom%20System%20Build",
        cta: "Discuss a custom build"
      },
      bridges: {
        img: "/site/images/service-cloud.jpg",
        alt: "Cross-system cloud and ERP integration architecture",
        title: "Cross-System ERP & API Bridges",
        desc: "Connect Tally, ERPs, CRMs, WhatsApp, email inboxes, and SQL databases cleanly without ripping out what already works.",
        href: "/how-it-works",
        cta: "See integration process"
      },
      vartmaan: {
        img: "/site/screens/vartmaan-overview.webp",
        alt: "Vartmaan AI multi-source intake platform overview",
        title: "Vartmaan AI: Multi-Source Intake Engine",
        desc: "A shipped vertical platform unifying WhatsApp, Outlook, FTP media drops, and RSS feeds into one human-reviewed queue.",
        href: "/products#vartmaan-title",
        cta: "Inspect Vartmaan details"
      },
      socia: {
        img: "/site/screens/socia-dashboard.webp",
        alt: "Socia AI automated multi-channel publishing dashboard",
        title: "Socia AI: Automated Distribution Engine",
        desc: "Turns approved outputs into format-specific posts across X, Instagram, Facebook, and YouTube with throughput analytics.",
        href: "/products#social-title",
        cta: "Inspect Socia details"
      }
    };

    const frame = gallery.querySelector("[data-gallery-frame]");
    const imgEl = gallery.querySelector("[data-gallery-img]");
    const titleEl = gallery.querySelector("[data-gallery-title]");
    const descEl = gallery.querySelector("[data-gallery-desc]");
    const ctaEl = gallery.querySelector("[data-gallery-cta]");
    const tabs = Array.from(gallery.querySelectorAll("[data-gallery-key]"));

    const selectPlate = (key, focus) => {
      const p = plates[key];
      if (!p) return;
      tabs.forEach((t) => {
        const on = t.getAttribute("data-gallery-key") === key;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      if (frame) frame.classList.add("is-swapping");
      setTimeout(() => {
        if (imgEl) { imgEl.src = p.img; imgEl.alt = p.alt; }
        if (titleEl) titleEl.textContent = p.title;
        if (descEl) descEl.textContent = p.desc;
        if (ctaEl) { ctaEl.href = p.href; ctaEl.textContent = p.cta; }
        if (frame) frame.classList.remove("is-swapping");
      }, 170);
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => selectPlate(tab.getAttribute("data-gallery-key"), false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) {
          e.preventDefault();
          selectPlate(next.getAttribute("data-gallery-key"), true);
        }
      });
    });
  }

  /* ---------- 2. /how-it-works — Sticky Editorial Phase Spine ---------- */
  const spine = document.querySelector("[data-spine]");
  if (spine) {
    const numEl = spine.querySelector("[data-spine-num]");
    const labelEl = spine.querySelector("[data-spine-label]");
    const chapters = Array.from(spine.querySelectorAll(".ox-chapter"));

    const setActiveChapter = (activeIndex) => {
      chapters.forEach((ch, i) => ch.classList.toggle("is-active", i === activeIndex));
      const current = chapters[activeIndex];
      if (!current) return;
      const num = current.getAttribute("data-phase-num") || "01";
      const label = current.getAttribute("data-phase-label") || "";
      if (numEl) numEl.innerHTML = `${num}<span>.</span>`;
      if (labelEl) labelEl.textContent = label;
    };

    if ("IntersectionObserver" in window && chapters.length) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = chapters.indexOf(entry.target);
            if (idx >= 0) setActiveChapter(idx);
          }
        });
      }, { rootMargin: "-35% 0px -45% 0px" });
      chapters.forEach((ch) => obs.observe(ch));
    }
    setActiveChapter(0);
  }

  /* ---------- Interactive SVG Flow Diagrams ([data-flow]) ---------- */
  const flowHosts = Array.from(document.querySelectorAll("[data-flow]"));
  if (flowHosts.length) {
    const NS = "http://www.w3.org/2000/svg";
    const svgEl = (tag, attrs, parent) => {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    const curve = (x1, y1, x2, y2) => {
      const mx = (x1 + x2) / 2;
      return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
    };

    const H = [30, 48, 22, 56, 40];
    const digitalBars = H.map((h, k) => `<rect class="bar" x="${598 + k * 24}" y="${214 - h}" width="15" height="${h}" rx="2" style="animation-delay:${(k * 0.18).toFixed(2)}s"/>`).join("");

    const CONFIGS = {
      brain: {
        key: "brain",
        vb: [720, 400],
        steps: 4,
        label: "Company Brain flow: sources connect into a permission-aware brain that answers questions with citations",
        labels: [{ t: "YOUR TOOLS", x: 90, y: 22 }, { t: "COMPANY BRAIN", x: 360, y: 22, o: 1 }, { t: "YOUR TEAM + AGENTS", x: 635, y: 22 }],
        nodes: [
          { x: 20, y: 38, w: 140, h: 44, t: "Slack & Teams", s: "chats", step: 1 },
          { x: 20, y: 108, w: 140, h: 44, t: "Google Drive", s: "docs", step: 1 },
          { x: 20, y: 178, w: 140, h: 44, t: "Notion & wikis", s: "SOPs", step: 1 },
          { x: 20, y: 248, w: 140, h: 44, t: "Databases & ERP", s: "records", step: 1 },
          { x: 20, y: 318, w: 140, h: 44, t: "Email & PDFs", s: "inbox", step: 1 },
          { cx: 360, cy: 200, r: 74, t: ["COMPANY", "BRAIN"], s: "index · access rules", step: 2 },
          { x: 560, y: 84, w: 150, h: 52, t: "Ask in Slack / web", s: "plain language", step: 3 },
          { x: 560, y: 174, w: 150, h: 52, t: "AI agents", s: "use it to act", step: 3 },
          { x: 560, y: 264, w: 150, h: 52, t: "Cited answer", s: "only what you may see", step: 4 }
        ],
        edges: [
          { d: curve(160, 60, 286, 200), step: 1 },
          { d: curve(160, 130, 286, 200), step: 1 },
          { d: curve(160, 200, 286, 200), step: 1 },
          { d: curve(160, 270, 286, 200), step: 1 },
          { d: curve(160, 340, 286, 200), step: 1 },
          { d: curve(560, 110, 434, 200), step: 3 },
          { d: curve(560, 200, 434, 200), step: 3 },
          { d: curve(434, 200, 560, 290), step: 4 }
        ]
      },
      agents: {
        key: "agents",
        vb: [720, 400],
        steps: 5,
        label: "Multi-agent workflow: trigger, research agent, writer agent, rule checks with retry loop, human approval, execute",
        labels: [{ t: "AI REASONS", x: 360, y: 30, o: 1 }, { t: "CODE + PEOPLE COMMIT", x: 360, y: 372, o: 1 }, { t: "RETRY", x: 626, y: 199 }],
        nodes: [
          { x: 20, y: 50, w: 170, h: 70, t: "Trigger", s: "email · form · WhatsApp", step: 1 },
          { x: 275, y: 50, w: 170, h: 70, t: "Research agent", s: "gathers context", step: 2 },
          { x: 510, y: 50, w: 170, h: 70, t: "Writer agent", s: "drafts the output", step: 3 },
          { x: 510, y: 270, w: 170, h: 70, t: "Rules & checks", s: "deterministic code", step: 3 },
          { x: 275, y: 270, w: 170, h: 70, t: "Human approval", s: "approve · edit · reject", step: 4 },
          { x: 20, y: 270, w: 170, h: 70, t: "Execute", s: "CRM · ERP · email + log", step: 5 }
        ],
        edges: [
          { d: "M190 85 L275 85", step: 1 },
          { d: "M445 85 L510 85", step: 2 },
          { d: "M570 120 L570 270", step: 3 },
          { d: "M640 270 C690 235 690 155 640 120", step: 3, loop: 1, dur: 1.8 },
          { d: "M510 305 L445 305", step: 4 },
          { d: "M275 305 L190 305", step: 5 }
        ]
      },
      news: {
        key: "news",
        vb: [760, 380],
        steps: 4,
        label: "Newsroom flow: WhatsApp, email, FTP and portal inputs ingested, edited by department brain, approved by desk, published to TV, OTT and digital",
        labels: [{ t: "REPORTERS", x: 76, y: 30 }, { t: "NEWSROOM PIPELINE", x: 390, y: 30, o: 1 }, { t: "PLATFORMS", x: 695, y: 30 }],
        nodes: [
          { x: 16, y: 50, w: 120, h: 44, t: "WhatsApp", s: "voice · clips", step: 1 },
          { x: 16, y: 130, w: 120, h: 44, t: "Email", s: "press notes", step: 1 },
          { x: 16, y: 210, w: 120, h: 44, t: "FTP", s: "raw video", step: 1 },
          { x: 16, y: 290, w: 120, h: 44, t: "Reporter portal", s: "filed copy", step: 1 },
          { x: 180, y: 157, w: 125, h: 70, t: "Ingest", s: "transcribe · tag", step: 2 },
          { x: 340, y: 157, w: 125, h: 70, t: "Dept. brain", s: "style · facts", step: 3 },
          { x: 500, y: 157, w: 105, h: 70, t: "Desk editor", s: "approves ✓", step: 4 },
          { x: 640, y: 80, w: 110, h: 48, t: "TV", s: "bulletin", step: 4 },
          { x: 640, y: 168, w: 110, h: 48, t: "OTT", s: "on-demand", step: 4 },
          { x: 640, y: 256, w: 110, h: 48, t: "Digital", s: "web · social", step: 4 }
        ],
        edges: [
          { d: curve(136, 72, 180, 192), step: 1 },
          { d: curve(136, 152, 180, 192), step: 1 },
          { d: curve(136, 232, 180, 192), step: 1 },
          { d: curve(136, 312, 180, 192), step: 1 },
          { d: "M305 192 L340 192", step: 2, dur: 0.9 },
          { d: "M465 192 L500 192", step: 3, dur: 0.9 },
          { d: curve(605, 192, 640, 104), step: 4, dur: 1 },
          { d: "M605 192 L640 192", step: 4, dur: 1 },
          { d: curve(605, 192, 640, 280), step: 4, dur: 1 }
        ]
      },
      digital: {
        key: "digital",
        vb: [760, 410],
        steps: 4,
        label: "Digital desk flow: story drafted per platform, scheduled, measured for engagement and sentiment, and fed back into drafts",
        labels: [{ t: "LEARNS WHAT WORKS → TUNES THE NEXT DRAFTS", x: 460, y: 400, o: 1 }],
        nodes: [
          { x: 16, y: 170, w: 130, h: 70, t: "Story published", s: "from your CMS", step: 1 },
          { x: 200, y: 38, w: 130, h: 44, t: "X", s: "thread", step: 1 },
          { x: 200, y: 118, w: 130, h: 44, t: "Instagram", s: "reel + carousel", step: 1 },
          { x: 200, y: 198, w: 130, h: 44, t: "YouTube", s: "short + title", step: 1 },
          { x: 200, y: 278, w: 130, h: 44, t: "Facebook", s: "post", step: 1 },
          { x: 385, y: 170, w: 125, h: 70, t: "Scheduler", s: "best time slot", step: 2 },
          {
            x: 570,
            y: 110,
            w: 175,
            h: 190,
            step: 3,
            extra: `<text x="657" y="136" text-anchor="middle">Performance</text><text class="s" x="657" y="151" text-anchor="middle">engagement · sentiment</text>${digitalBars}<line x1="590" y1="214" x2="725" y2="214" stroke="rgba(255,255,255,.15)"/><text class="s" x="592" y="236">SENTIMENT</text><path class="spark" d="M592 284 L615 268 L638 274 L661 252 L684 258 L722 240"/>`
          }
        ],
        edges: [
          { d: curve(146, 205, 200, 60), step: 1 },
          { d: curve(146, 205, 200, 140), step: 1 },
          { d: curve(146, 205, 200, 220), step: 1 },
          { d: curve(146, 205, 200, 300), step: 1 },
          { d: curve(330, 60, 385, 205), step: 2 },
          { d: curve(330, 140, 385, 205), step: 2 },
          { d: curve(330, 220, 385, 205), step: 2 },
          { d: curve(330, 300, 385, 205), step: 2 },
          { d: "M510 205 L570 205", step: 3, dur: 0.9 },
          { d: "M657 300 C657 380 265 380 265 322", step: 4, loop: 1, dur: 2.4 }
        ]
      }
    };

    const nodeBox = (g, n) => {
      const grp = svgEl("g", { class: "node", "data-step": n.step }, g);
      if (n.r) {
        svgEl("circle", { class: "orbit", cx: n.cx, cy: n.cy, r: n.r + 16 }, grp);
        svgEl("circle", { class: "body", cx: n.cx, cy: n.cy, r: n.r }, grp);
        n.t.forEach((ln, ix) => {
          const tx = svgEl("text", { x: n.cx, y: n.cy - 6 + ix * 18, "text-anchor": "middle" }, grp);
          tx.textContent = ln;
          tx.style.fontSize = "15px";
          tx.style.letterSpacing = ".08em";
        });
        if (n.s) {
          const s = svgEl("text", { class: "s", x: n.cx, y: n.cy + 34, "text-anchor": "middle" }, grp);
          s.textContent = n.s;
        }
      } else {
        svgEl("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 9 }, grp);
        const cx = n.x + n.w / 2;
        const cy = n.y + n.h / 2;
        if (n.t) {
          const tt = svgEl("text", { x: cx, y: n.s ? cy - 2 : cy + 4, "text-anchor": "middle" }, grp);
          tt.textContent = n.t;
        }
        if (n.s) {
          const s = svgEl("text", { class: "s", x: cx, y: cy + 13, "text-anchor": "middle" }, grp);
          s.textContent = n.s;
        }
      }
      if (n.extra) {
        const tmp = document.createElementNS(NS, "g");
        tmp.innerHTML = n.extra;
        while (tmp.firstChild) grp.appendChild(tmp.firstChild);
      }
    };

    const controllers = {};
    let filterSeq = 0;

    flowHosts.forEach((host) => {
      const key = host.getAttribute("data-flow");
      const cfg = CONFIGS[key];
      if (!cfg) return;
      const uid = `${cfg.key}-${++filterSeq}`;
      const svg = svgEl("svg", { viewBox: `0 0 ${cfg.vb[0]} ${cfg.vb[1]}`, class: "dg", role: "img", "aria-label": cfg.label }, host);
      const defs = svgEl("defs", {}, svg);
      const f = svgEl("filter", { id: `glow-${uid}`, x: "-30%", y: "-30%", width: "160%", height: "160%" }, defs);
      svgEl("feGaussianBlur", { stdDeviation: 4, result: "b" }, f);
      const m = svgEl("feMerge", {}, f);
      svgEl("feMergeNode", { in: "b" }, m);
      svgEl("feMergeNode", { in: "SourceGraphic" }, m);

      const gE = svgEl("g", {}, svg);
      const gP = svgEl("g", {}, svg);
      const gN = svgEl("g", {}, svg);
      (cfg.labels || []).forEach((l) => {
        const t = svgEl("text", { class: "lbl" + (l.o ? " o" : ""), x: l.x, y: l.y, "text-anchor": l.a || "middle" }, gE);
        t.textContent = l.t;
      });
      cfg.edges.forEach((e) => {
        svgEl("path", { class: "edge" + (e.loop ? " loop" : ""), d: e.d, "data-step": e.step }, gE);
        const pk = svgEl("g", { class: "pk", "data-step": e.step }, gP);
        const c = svgEl("circle", { r: e.loop ? 3 : 3.6 }, pk);
        svgEl("animateMotion", { dur: (e.dur || 1.4) + "s", repeatCount: "indefinite", path: e.d, begin: (Math.random() * 0.8).toFixed(2) + "s" }, c);
      });
      cfg.nodes.forEach((n) => nodeBox(gN, n));

      const ctrl = document.createElement("div");
      ctrl.className = "ox-diagram-ctrl";
      ctrl.innerHTML = '<span class="cap"></span><button type="button"></button>';
      host.appendChild(ctrl);
      const btn = ctrl.querySelector("button");
      const cap = ctrl.querySelector(".cap");

      const panel = host.closest(".ox-flow-panel") || host.closest("section");
      const list = panel ? panel.querySelector(`.ox-flow-steps[data-for="${cfg.key}"]`) : null;
      const lis = list ? Array.from(list.children) : [];
      const state = { cur: 0, playing: false, timer: null };

      const show = (s) => {
        state.cur = s;
        svg.querySelectorAll("[data-step]").forEach((el) => {
          const st = Number(el.getAttribute("data-step"));
          el.classList.toggle("on", s > 0 && st <= s);
          el.classList.toggle("now", s > 0 && st === s);
          if (el.classList.contains("node")) {
            const shape = el.querySelector("rect, circle.body");
            if (shape) shape.style.filter = s > 0 && st === s ? `url(#glow-${uid})` : "";
          }
        });
        lis.forEach((li, ix) => {
          li.classList.toggle("on", ix < s);
          li.classList.toggle("now", ix === s - 1);
        });
        cap.textContent = s === 0 ? "STARTING…" : `STEP ${s} / ${cfg.steps}`;
      };

      const tick = () => show(state.cur >= cfg.steps ? 0 : state.cur + 1);
      const play = () => {
        clearInterval(state.timer);
        state.timer = setInterval(tick, 2300);
        state.playing = true;
        btn.textContent = "❚❚ PAUSE";
      };
      const pause = () => {
        clearInterval(state.timer);
        state.playing = false;
        btn.textContent = "▶ PLAY";
      };
      btn.addEventListener("click", () => (state.playing ? pause() : play()));
      lis.forEach((li, ix) => {
        li.addEventListener("click", () => {
          pause();
          show(ix + 1);
        });
      });

      show(cfg.steps);
      btn.textContent = "▶ PLAY";

      const instance = {
        start() { show(1); play(); },
        stop() { pause(); }
      };
      controllers[key] = instance;

      if (!host.closest("#flows") && "IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          entries.forEach((e) => (e.isIntersecting ? instance.start() : instance.stop()));
        }, { threshold: 0.2 }).observe(host);
      }
    });

    const flowSection = document.getElementById("flows");
    if (flowSection) {
      const tabs = Array.from(flowSection.querySelectorAll("[data-flow-tab]"));
      const panels = Array.from(flowSection.querySelectorAll(".ox-flow-panel"));
      let activeKey = "brain";
      let visible = false;

      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const targetId = tab.getAttribute("aria-controls");
          const nextKey = tab.getAttribute("data-flow-tab");
          tabs.forEach((t) => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
          panels.forEach((p) => p.classList.toggle("is-active", p.id === targetId));
          if (controllers[activeKey]) controllers[activeKey].stop();
          activeKey = nextKey;
          if (visible && controllers[activeKey]) controllers[activeKey].start();
        });
      });

      if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            visible = e.isIntersecting;
            if (controllers[activeKey]) {
              visible ? controllers[activeKey].start() : controllers[activeKey].stop();
            }
          });
        }, { threshold: 0.18 }).observe(flowSection);
      }
    }
  }

  /* ---------- Reveal hook for .ox-proc timeline ---------- */
  const procEl = document.querySelector(".ox-proc");
  if (procEl && "IntersectionObserver" in window) {
    new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          procEl.classList.add("is-in");
          obs.unobserve(procEl);
        }
      });
    }, { threshold: 0.2 }).observe(procEl);
  }

  /* ---------- Contact form preselection & /api/contact submission ---------- */
  const form = document.getElementById("demo-form");
  if (!form) return;

  try {
    const params = new URLSearchParams(window.location.search);
    const wantedProduct = params.get("product");
    const wantedWorkflow = params.get("workflow");
    const productSelect = form.elements.product;
    if (productSelect && wantedProduct) {
      const match = Array.from(productSelect.options).find((o) => o.value === wantedProduct);
      if (match) productSelect.value = wantedProduct;
    }
    if (form.elements.message && wantedWorkflow && !form.elements.message.value) {
      form.elements.message.value = wantedWorkflow;
    }
  } catch {}

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const rules = {
    name: (v) => (!v ? "Enter your name." : v.length >= 2 ? "" : "Enter your full name."),
    email: (v) => (!v ? "Enter your work email." : EMAIL.test(v) ? "" : "Enter a valid work email address."),
    org: (v) => (v ? "" : "Enter your company or team name."),
    message: (v) => (v.length >= 10 ? "" : "Tell us briefly what system or workflow you want built (at least 10 characters).")
  };

  const validate = (input) => {
    if (!input || !rules[input.name]) return true;
    const msg = rules[input.name](input.value.trim());
    const errId = input.getAttribute("aria-describedby");
    const errEl = errId ? document.getElementById(errId) : null;
    if (msg) {
      input.setAttribute("aria-invalid", "true");
      if (errEl) errEl.textContent = msg;
    } else {
      input.removeAttribute("aria-invalid");
      if (errEl) errEl.textContent = "";
    }
    return !msg;
  };

  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener("blur", () => { if (input.value) validate(input); });
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validate(input);
    });
  });

  const statusBox = form.querySelector(".ox-status");
  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultLabel = submitBtn ? submitBtn.textContent : "Submit";

  const showStatus = (msg, isError) => {
    if (!statusBox) return;
    statusBox.hidden = false;
    statusBox.classList.toggle("is-error", Boolean(isError));
    const icon = statusBox.querySelector("i");
    if (icon) icon.className = "ph " + (isError ? "ph-warning-circle" : "ph-check-circle");
    const text = statusBox.querySelector("p");
    if (text) text.textContent = msg;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (statusBox) statusBox.hidden = true;

    let firstInvalid = null;
    for (const name of Object.keys(rules)) {
      const input = form.elements[name];
      if (input && !validate(input) && !firstInvalid) firstInvalid = input;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const endpoint = form.getAttribute("data-endpoint") || "/api/contact";
    const interestMap = {
      "Custom AI automation": "Custom AI automation",
      "Custom software & APIs": "Custom AI automation",
      "Workflow Sprint": "Custom AI automation",
      "Custom System Build": "Custom AI automation",
      "Dedicated Partner": "Custom AI automation",
      "Vartmaan AI": "Vartmaan AI",
      "Socia AI": "Socia AI",
      "Both products": "Both",
      "Not sure yet": "General Inquiry"
    };

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const companyField = form.elements.org || form.elements.company;
    const company = companyField ? companyField.value.trim() : "";
    const productValue = form.elements.product ? form.elements.product.value : "Custom AI automation";
    const rawMsg = form.elements.message ? form.elements.message.value.trim() : "";
    const botTrap = (form.elements.website && form.elements.website.value) || (form.elements.botcheck && form.elements.botcheck.checked);

    if (botTrap) {
      form.reset();
      showStatus("Message received. We reply personally within 24 hours.", false);
      return;
    }

    const localPayload = {
      name,
      email,
      company,
      interest: interestMap[productValue] || "General Inquiry",
      message: `Scope: ${productValue}.\n\n${rawMsg}`,
      website: form.elements.website ? form.elements.website.value : ""
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }

    try {
      let ok = false;
      let errMsg = "";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(localPayload)
      });
      const body = await res.json().catch(() => ({}));
      ok = res.ok;
      if (!ok) errMsg = body.error || "";

      if (ok) {
        form.reset();
        showStatus("Message received. We reply personally within 24 hours.", false);
      } else {
        showStatus(errMsg || "Could not send message. Try emailing arathore@dorefinai.com.", true);
      }
    } catch {
      showStatus("Network error. Check your connection or email arathore@dorefinai.com.", true);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultLabel;
      }
    }
  });
})();
