(() => {
  const button = document.querySelector("#scroll-top");
  if (!button) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ticking = false;

  function updateButton() {
    button.disabled = window.scrollY < 240;
    button.classList.toggle("is-ready", !button.disabled);
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateButton();
      ticking = false;
    });
  }

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  });

  window.addEventListener("scroll", requestUpdate, { passive: true });
  updateButton();
})();
