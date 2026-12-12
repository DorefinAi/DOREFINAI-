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

  /* ---------- Hero word scrambler / cycler ---------- */
  const cycler = document.querySelector("[data-cycle]");
  if (cycler) {
    const words = (cycler.getAttribute("data-cycle") || "ENGINEERING,AUTOMATION,AI SYSTEMS").split(",").map((s) => s.trim()).filter(Boolean);
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\";
    let idx = 0;

    const scrambleTo = (target) => {
      if (reduced.matches) {
        cycler.textContent = target;
        return;
      }
      let frame = 0;
      const total = 16;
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
          clearInterval(timer);
        }
      }, 36);
    };

    if (words.length > 1 && !reduced.matches) {
      setInterval(() => {
        if (document.hidden) return;
        idx = (idx + 1) % words.length;
        scrambleTo(words[idx]);
      }, 2800);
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
      const start = vh * 0.88;
      const end = vh * 0.34;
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

    const show = (next) => {
      active = (next + items.length) % items.length;
      const item = items[active];
      quoteEl.textContent = item.quote;
      authorEl.textContent = item.author;
      roleEl.textContent = item.role;
      dots.forEach((dot, i) => dot.setAttribute("aria-current", i === active ? "true" : "false"));
    };

    carousel.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-carousel-dot]");
      if (dot) {
        e.stopPropagation();
        show(Number(dot.getAttribute("data-carousel-dot")) || 0);
        return;
      }
      show(active + 1);
    });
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
