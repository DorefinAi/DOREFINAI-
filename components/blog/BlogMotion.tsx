"use client";

import { useEffect } from "react";

/**
 * All movement on the blog. Pages are complete without it: covers stay as stills and graphics stay in place.
 * It does nothing for visitors who ask for reduced motion, and skips video for those saving data.
 */
export default function BlogMotion() {
  // The filter menu is a plain <details>; this only closes it on an outside click or Escape.
  useEffect(() => {
    const menu = document.querySelector<HTMLDetailsElement>(".blog-filter");
    if (!menu) return;
    const click = (e: Event) => { if (!menu.contains(e.target as Node)) menu.open = false; };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); } };
    document.addEventListener("click", click); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", click); document.removeEventListener("keydown", key); };
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const off = new AbortController();
    const on = { signal: off.signal };
    const observers: IntersectionObserver[] = [];
    const watch = (els: Element[], threshold: number, fn: (el: Element) => void) => {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); }
      }), { threshold });
      els.forEach((el) => io.observe(el));
      observers.push(io);
    };

    // 1. Covers: a 3-second 3D loop laid over the still. Plays once, then again on hover.
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    const canPlay = document.createElement("video").canPlayType('video/webm; codecs="vp9"');
    if (!saving && canPlay) {
      const play = (box: HTMLElement) => {
        let v = box.querySelector("video");
        if (!v) {
          v = document.createElement("video");
          v.muted = true; v.playsInline = true; v.src = box.dataset.film!;
          v.setAttribute("aria-hidden", "true"); v.tabIndex = -1;
          v.addEventListener("playing", () => box.classList.add("is-playing"));
          v.addEventListener("ended", () => box.classList.remove("is-playing"));
          v.addEventListener("error", () => v!.remove());
          box.append(v);
        }
        if (v.paused) { v.currentTime = 0; v.play().catch(() => {}); }
      };
      const boxes = [...document.querySelectorAll<HTMLElement>("[data-film]")];
      boxes.forEach((b) => (b.closest(".blog-card") ?? b).addEventListener("pointerenter", () => play(b), on));
      const hover = matchMedia("(hover: hover)").matches;
      const auto = boxes.filter((b) => !hover || !b.closest(".blog-card")); // cards wait for hover on a mouse
      const begin = () => setTimeout(() => { if (!off.signal.aborted) watch(auto, 0.75, (b) => play(b as HTMLElement)); }, 900);
      if (document.readyState === "complete") begin(); else addEventListener("load", begin, { ...on, once: true });
    }

    // 2. In-post graphics: those below the fold wait, then assemble as they scroll in.
    const waiting = [...document.querySelectorAll(".blog-visual")].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.85);
    waiting.forEach((el) => el.classList.add("is-wait"));
    watch(waiting, 0.3, (el) => { el.classList.add("is-in"); el.classList.remove("is-wait"); });

    // 3. Layers: pointing at a step lifts its slab.
    document.querySelectorAll(".vz-layers").forEach((box) => {
      const steps = [...box.querySelectorAll("ol li")];
      const pick = (n: number) => {
        steps.forEach((s, i) => s.classList.toggle("is-pick", i === n));
        box.querySelectorAll<SVGGElement>("g[data-n]").forEach((g) => g.classList.toggle("is-pick", Number(g.dataset.n) === n));
        box.classList.toggle("has-pick", n >= 0);
      };
      steps.forEach((s, i) => { s.addEventListener("pointerenter", () => pick(i), on); s.addEventListener("click", () => pick(i), on); });
      box.querySelectorAll<SVGGElement>("g[data-n]").forEach((g) => g.addEventListener("pointerenter", () => pick(Number(g.dataset.n)), on));
      box.addEventListener("pointerleave", () => pick(-1), on);
    });

    // 4. Windows: drag them by the title bar (mouse only, so touch scrolling is never blocked).
    let top = 1;
    document.querySelectorAll<HTMLElement>(".vz-win").forEach((win) => {
      const bar = win.querySelector<HTMLElement>(".vz-win__bar")!;
      let x = 0, y = 0;
      bar.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse") return;
        e.preventDefault();
        const sx = e.clientX - x, sy = e.clientY - y;
        bar.setPointerCapture(e.pointerId);
        win.style.zIndex = String(++top); win.classList.add("is-drag");
        const area = win.parentElement!.getBoundingClientRect(), r = win.getBoundingClientRect();
        const min = [x + area.left - r.left, y + area.top - r.top], max = [x + area.right - r.right, y + area.bottom - r.bottom];
        const move = (m: PointerEvent) => {
          x = Math.max(min[0], Math.min(max[0], m.clientX - sx)); y = Math.max(min[1], Math.min(max[1], m.clientY - sy));
          win.style.translate = `${x}px ${y}px`;
        };
        const up = () => { win.classList.remove("is-drag"); bar.removeEventListener("pointermove", move); };
        bar.addEventListener("pointermove", move);
        bar.addEventListener("pointerup", up, { once: true }); bar.addEventListener("pointercancel", up, { once: true });
      }, on);
    });

    return () => { off.abort(); observers.forEach((o) => o.disconnect()); };
  }, []);
  return null;
}
