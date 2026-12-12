(() => {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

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
  if (hero && heroImg && !reduced.matches) {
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
      if (reduced.matches) {
        cycler.textContent = target;
        return;
      }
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

    if (words.length > 1 && !reduced.matches) {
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
      if (reduced.matches) {
        spans.forEach((s) => s.classList.add("is-lit"));
        return;
      }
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
    reduced.addEventListener("change", paint);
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
    if (!target || reduced.matches) return;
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

  if ("IntersectionObserver" in window && !reduced.matches) {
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
  if (bentoDiagrams.length && !reduced.matches) {
    let step = 0;
    setInterval(() => {
      if (document.hidden) return;
      bentoDiagrams.forEach((diagram) => {
        const rows = Array.from(diagram.querySelectorAll(".ox-bento-chip-row"));
        rows.forEach((row, i) => row.classList.toggle("is-pulse", i === step % rows.length));
      });
      step++;
    }, 1250);
  }

  /* ---------- Sticky service card stack depth + impact parallax ---------- */
  const serviceCards = Array.from(document.querySelectorAll(".ox-service-card"));
  const impactSection = document.querySelector(".ox-impact");

  if (!reduced.matches && (serviceCards.length > 1 || impactSection)) {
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
        quote: "\"We turned scattered WhatsApp, Outlook, and FTP reporter drops into structured, editor-ready drafts inside Vartmaan AI without replacing the desk's existing tools.\"",
        author: "Vartmaan AI Deployment",
        role: "Newsroom Intake & Assignment Pipeline"
      },
      {
        quote: "\"Approved stories adapt automatically into X threads, Instagram cards, Facebook posts, and YouTube Shorts through Socia AI with strict brand-voice guardrails.\"",
        author: "Socia AI Deployment",
        role: "Multi-Channel Publishing Engine"
      },
      {
        quote: "\"Every custom system we build ships with deterministic audit logs, human approval gates, and direct integration into your existing ERP or CRM.\"",
        author: "Custom Systems Practice",
        role: "Enterprise API & Workflow Engineering"
      },
      {
        quote: "\"You work directly with the engineers architecting your software—24-hour technical turnaround, clean handoff, and zero middle-management drag.\"",
        author: "Founder-Led Delivery",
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
      }, reduced.matches ? 0 : 180);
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

    if (!reduced.matches) {
      setInterval(() => {
        if (!paused && !document.hidden) show(active + 1);
      }, 5200);
    }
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
