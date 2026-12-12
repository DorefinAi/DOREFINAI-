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
        quote: "\"We turned fragmented WhatsApp, email, and legacy ERP orders into an automated validation & dispatch flow—with human sign-off on exceptions only.\"",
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
        quote: "\"You work directly with senior systems engineers who have built across supply chain, fintech, and DeFi—zero fluff, clean IP handoff.\"",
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

  /* ---------- 1. /products — Interactive 3D System Stage ---------- */
  const stage = document.querySelector("[data-system-stage]");
  if (stage) {
    const views = {
      custom: {
        route: "dorefin / core / custom-solutions",
        img: "/site/images/service-systems.jpg",
        alt: "Custom enterprise hardware & API orchestration module",
        title: "Hard Problem Engineering & Custom Software",
        desc: "Bespoke web platforms, internal consoles, and fault-tolerant backends built for complex technical requirements.",
        badge: "100% IP OWNERSHIP"
      },
      integrations: {
        route: "dorefin / bridge / erp-api-bus",
        img: "/site/images/service-cloud.jpg",
        alt: "Cross-system cloud and ERP integration architecture",
        title: "Cross-System Bridges & Legacy Rescue",
        desc: "Connect disconnected ERPs, CRMs, WhatsApp, mailboxes, and SQL databases with zero rip-and-replace.",
        badge: "ZERO DOWNTIME"
      },
      verticals: {
        route: "dorefin / builds / vartmaan-and-socia",
        img: "/site/screens/vartmaan-overview.webp",
        alt: "Vertical automation platform interface built by Dorefin AI",
        title: "Vertical AI Platforms (Vartmaan & Socia)",
        desc: "Two domain-specific AI systems we engineered from scratch—proving our end-to-end product execution.",
        badge: "SHIPPED PLATFORMS"
      }
    };

    const viewport = stage.querySelector("[data-stage-viewport]");
    const routeEl = stage.querySelector("[data-stage-route]");
    const imgEl = stage.querySelector("[data-stage-img]");
    const titleEl = stage.querySelector("[data-stage-title]");
    const descEl = stage.querySelector("[data-stage-desc]");
    const badgeEl = stage.querySelector("[data-stage-badge]");
    const tabBtns = Array.from(stage.querySelectorAll("[data-stage-key]"));

    if (viewport) {
      viewport.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = viewport.getBoundingClientRect();
        viewport.style.setProperty("--tx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
        viewport.style.setProperty("--ty", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
      });
      viewport.addEventListener("pointerleave", () => {
        viewport.style.setProperty("--tx", "0");
        viewport.style.setProperty("--ty", "0");
      });
    }

    const switchStage = (key) => {
      const v = views[key];
      if (!v) return;
      tabBtns.forEach((b) => b.setAttribute("aria-selected", b.getAttribute("data-stage-key") === key ? "true" : "false"));
      if (viewport) viewport.classList.add("is-swapping");
      setTimeout(() => {
        if (routeEl) routeEl.textContent = v.route;
        if (imgEl) { imgEl.src = v.img; imgEl.alt = v.alt; }
        if (titleEl) titleEl.textContent = v.title;
        if (descEl) descEl.textContent = v.desc;
        if (badgeEl) badgeEl.textContent = v.badge;
        if (viewport) viewport.classList.remove("is-swapping");
      }, 140);
    };

    tabBtns.forEach((btn) => btn.addEventListener("click", () => switchStage(btn.getAttribute("data-stage-key"))));
  }

  /* ---------- 2. /how-it-works — Interactive Live Pipeline Simulator ---------- */
  const sim = document.querySelector("[data-pipeline-sim]");
  if (sim) {
    const presets = {
      order: {
        label: "WhatsApp -> ERP",
        steps: [
          { latency: "42ms", log: '> INGEST: WhatsApp msg #4912 ("Need 40 units SKU-B2, Jaipur depot") queued from webhook.' },
          { latency: "280ms", log: '> AI PARSE: Extracted { sku: "SKU-B2", qty: 40, branch: "JPR-02", confidence: 0.97 }.' },
          { latency: "WAIT", log: '> HUMAN GATE: Stock alert flagged on Ops Console — awaiting 1-click supervisor approval.' },
          { latency: "115ms", log: '> ERP SYNC: Approved by Ops Lead -> Sales Order #SO-8841 committed to PostgreSQL & Tally.' }
        ]
      },
      triage: {
        label: "Ops & Ticket Triage",
        steps: [
          { latency: "52ms", log: '> INGEST: Multi-channel escalation (Email + Webhook + Attachment) unified into ticket queue.' },
          { latency: "290ms", log: '> AI DIAGNOSE: Classified root cause [API Timeout · Priority P1], attached relevant account logs.' },
          { latency: "WAIT", log: '> HUMAN GATE: Suggested remediation script & reply drafted — awaiting engineer approval.' },
          { latency: "85ms", log: '> ACTION SYNC: Approved by On-Call Lead -> CRM updated, SLA timer logged, webhook resolved.' }
        ]
      },
      invoice: {
        label: "Vendor Invoice",
        steps: [
          { latency: "55ms", log: '> INGEST: PDF attachment pulled from accounts@ mailbox via Microsoft Graph listener.' },
          { latency: "310ms", log: '> AI EXTRACT: Matched GSTIN, PO #2026-19, 4 line items, tax total ₹1,42,800 (0.98 conf).' },
          { latency: "WAIT", log: '> HUMAN GATE: ₹4,200 variance vs PO flagged -> routed to Finance Manager for sign-off.' },
          { latency: "110ms", log: '> LEDGER SYNC: Approved -> posted to accounting ledger with immutable audit trail attached.' }
        ]
      }
    };

    const presetBtns = Array.from(sim.querySelectorAll("[data-sim-preset]"));
    const nodeBtns = Array.from(sim.querySelectorAll("[data-sim-step]"));
    const latencyEl = sim.querySelector("[data-sim-latency]");
    const outputEl = sim.querySelector("[data-sim-output]");

    let activePreset = "order";
    let activeStep = 0;
    let manual = false;

    const renderSim = () => {
      const data = presets[activePreset] || presets.order;
      const stepData = data.steps[activeStep] || data.steps[0];
      presetBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-sim-preset") === activePreset ? "true" : "false"));
      nodeBtns.forEach((b, i) => b.setAttribute("aria-current", i === activeStep ? "step" : "false"));
      if (latencyEl) latencyEl.textContent = stepData.latency === "WAIT" ? "HUMAN APPROVAL PAUSE" : `LATENCY ${stepData.latency}`;
      if (outputEl) outputEl.textContent = stepData.log;
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activePreset = btn.getAttribute("data-sim-preset") || "order";
        activeStep = 0;
        manual = true;
        renderSim();
      });
    });

    nodeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStep = Number(btn.getAttribute("data-sim-step")) || 0;
        manual = true;
        renderSim();
      });
    });

    renderSim();
    setInterval(() => {
      if (manual || document.hidden) return;
      activeStep = (activeStep + 1) % 4;
      renderSim();
    }, 2400);
  }

  /* ---------- 3. /about — Live Jaipur Studio IST Clock ---------- */
  const clockEl = document.querySelector("[data-jaipur-clock]");
  if (clockEl) {
    const tickClock = () => {
      try {
        clockEl.textContent = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date()) + " IST";
      } catch {
        clockEl.textContent = "UTC+05:30 IST";
      }
    };
    tickClock();
    setInterval(tickClock, 1000);
  }

  /* ---------- 4. /contact — Interactive Scope Preview ---------- */
  const scopePreview = document.querySelector("[data-scope-preview]");
  if (scopePreview) {
    const scopes = {
      "Custom AI automation": {
        title: "Custom Software & AI Integrations",
        timeline: "2–4 weeks MVP",
        deliverable: "Bespoke APIs, UI console & automated workflow"
      },
      "Workflow Sprint": {
        title: "2-Week Workflow Proof Sprint",
        timeline: "14 days fixed",
        deliverable: "Audit + working prototype on your live tools"
      },
      "Custom System Build": {
        title: "End-to-End Production System",
        timeline: "4–6 weeks",
        deliverable: "Full-stack app, ERP/CRM bridges & 100% IP"
      },
      "Dedicated Partner": {
        title: "Ongoing Engineering Retainer",
        timeline: "Weekly releases",
        deliverable: "Continuous modules, AI tuning & SLA support"
      },
      "Vartmaan AI": {
        title: "Vertical AI System / Vartmaan",
        timeline: "1–2 weeks setup",
        deliverable: "Multi-source intake, matching & human review console"
      },
      "Socia AI": {
        title: "Distribution Automation / Socia",
        timeline: "1–2 weeks setup",
        deliverable: "Multi-channel content adaptation & analytics"
      }
    };

    const titleEl = scopePreview.querySelector("[data-scope-title]");
    const timeEl = scopePreview.querySelector("[data-scope-time]");
    const delivEl = scopePreview.querySelector("[data-scope-deliverable]");
    const chips = Array.from(scopePreview.querySelectorAll("[data-scope-chip]"));
    const selectEl = document.getElementById("f-product");

    const syncScope = (val) => {
      const info = scopes[val] || scopes["Custom AI automation"];
      if (titleEl) titleEl.textContent = info.title;
      if (timeEl) timeEl.textContent = info.timeline;
      if (delivEl) delivEl.textContent = info.deliverable;
      chips.forEach((c) => c.setAttribute("aria-pressed", c.getAttribute("data-scope-chip") === val ? "true" : "false"));
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = chip.getAttribute("data-scope-chip");
        if (selectEl && val) selectEl.value = val;
        syncScope(val);
      });
    });

    if (selectEl) {
      selectEl.addEventListener("change", () => syncScope(selectEl.value));
      syncScope(selectEl.value);
    }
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

    const productValue = form.elements.product ? form.elements.product.value : "Custom AI automation";
    const rawMsg = form.elements.message ? form.elements.message.value.trim() : "";
    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      company: form.elements.org.value.trim(),
      interest: interestMap[productValue] || "General Inquiry",
      message: `Scope: ${productValue}.\n\n${rawMsg}`,
      website: form.elements.website ? form.elements.website.value : ""
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        form.reset();
        showStatus("Message received. We reply personally within 24 hours.", false);
      } else {
        const body = await res.json().catch(() => ({}));
        showStatus(body.error || "Could not send message. Try emailing arathore@dorefinai.com.", true);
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
