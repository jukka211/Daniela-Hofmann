// Call-to-action background: layers drift slightly with the mouse position.
(() => {
  const cta = document.querySelector(".cta");
  if (!cta) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (reduce.matches || !finePointer.matches) return;

  let frame = 0;
  const set = (x, y) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      cta.style.setProperty("--mx", x.toFixed(3));
      cta.style.setProperty("--my", y.toFixed(3));
    });
  };

  cta.addEventListener("pointermove", (e) => {
    const r = cta.getBoundingClientRect();
    set((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
  });
  cta.addEventListener("pointerleave", () => set(0, 0));
})();
