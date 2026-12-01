(function () {
  const links = [...document.querySelectorAll("nav.toc .toc__list a[href^='#']")];
  if (!links.length) return;

  const sections = [];
  links.forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);
    if (section) sections.push({ id, link, section });
  });
  if (!sections.length) return;

  const SCROLL_OFFSET = 140;
  let activeId = null;
  let scrollLockUntil = 0;
  let ticking = false;

  function setActive(id) {
    if (id === activeId) return;
    activeId = id;

    sections.forEach(({ id: sectionId, link }) => {
      const isActive = sectionId === id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function getActiveFromScroll() {
    let current = sections[0].id;
    const scrollPos = window.scrollY + SCROLL_OFFSET;

    for (const { id, section } of sections) {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos + 1) {
        current = id;
      }
    }

    return current;
  }

  function syncFromScroll() {
    if (Date.now() < scrollLockUntil) return;
    setActive(getActiveFromScroll());
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        syncFromScroll();
        ticking = false;
      });
      ticking = true;
    }
  }

  function activateFromHash() {
    const id = window.location.hash.slice(1);
    if (id && sections.some((s) => s.id === id)) {
      setActive(id);
      return true;
    }
    return false;
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      scrollLockUntil = Date.now() + 900;
      setActive(id);
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", () => {
    scrollLockUntil = Date.now() + 900;
    if (!activateFromHash()) {
      syncFromScroll();
    }
  });

  if (!activateFromHash()) {
    setActive(sections[0].id);
  }

  syncFromScroll();
  window.addEventListener("load", syncFromScroll);
})();