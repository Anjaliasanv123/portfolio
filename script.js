// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Fade in each section on first scroll into view
if ("IntersectionObserver" in window && Element.prototype.animate) {
  const fade = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.animate(
        [
          { opacity: 0, transform: "translateY(24px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 600, easing: "ease-out" }
      );
      fade.unobserve(entry.target);
    });
  });
  document.querySelectorAll("section").forEach((s) => fade.observe(s));

  // Highlight the menu link of the current section
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = document.querySelector('nav a[href="#' + entry.target.id + '"]');
      if (link) link.style.color = entry.isIntersecting ? "var(--accent)" : "";
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("section").forEach((s) => spy.observe(s));
}