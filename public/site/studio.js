(() => {
  // A restrained entrance rhythm inspired by the supplied Maison Noiii reference.
  // No wheel interception, scroll locking, or animation dependency.
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const targets = document.querySelectorAll(".studio-section-head, .project-card, .capability-list article, .process-grid li, .studio-closing");
  if (!reduced.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    targets.forEach(target => {
      target.setAttribute("data-studio-reveal", "");
      observer.observe(target);
    });
    document.documentElement.classList.add("motion-ready");
    reduced.addEventListener("change", event => {
      if (event.matches) {
        document.documentElement.classList.remove("motion-ready");
        observer.disconnect();
      }
    });
  }

  const board = document.querySelector(".system-board");
  if (board && !reduced.matches) {
    board.addEventListener("pointermove", event => {
      const box = board.getBoundingClientRect();
      board.style.setProperty("--mx", (((event.clientX - box.left) / box.width - .5) * 2).toFixed(3));
      board.style.setProperty("--my", (((event.clientY - box.top) / box.height - .5) * 2).toFixed(3));
    });
    board.addEventListener("pointerleave", () => {
      board.style.setProperty("--mx", "0");
      board.style.setProperty("--my", "0");
    });
  }
})();
