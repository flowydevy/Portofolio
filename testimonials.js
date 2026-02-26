/* testimonials.js
   Purpose:
   - Blob follows cursor (matches your #blob element)
   - Reveal-on-scroll animation for elements with .reveal
   - Respects prefers-reduced-motion
*/

(() => {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ----- Blob follow -----
  const blob = document.getElementById("blob");
  if (blob && !prefersReduced) {
    let raf = 0;
    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.2;
    let tx = x;
    let ty = y;

    const onMove = (e) => {
      const p = e.touches ? e.touches[0] : e;
      tx = p.clientX;
      ty = p.clientY;

      if (!raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      raf = 0;
      // Smooth follow (lerp)
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      blob.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });

    // Optional: fade blob slightly when leaving window
    window.addEventListener("mouseleave", () => (blob.style.opacity = "0.18"));
    window.addEventListener("mouseenter", () => (blob.style.opacity = ""));
  }

  // ----- Reveal on scroll -----
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (!revealEls.length) return;

  if (prefersReduced) {
    // Instantly show everything
    revealEls.forEach((el) => el.classList.add("in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
  );

  revealEls.forEach((el) => io.observe(el));
})();