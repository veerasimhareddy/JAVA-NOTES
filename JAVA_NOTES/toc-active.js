function initTocActive() {
  if (document.documentElement.dataset.tocActiveReady === "true") return;
  document.documentElement.dataset.tocActiveReady = "true";

  const links = [...document.querySelectorAll("nav.toc .toc__list a[href]")];
  const currentPath = window.location.pathname;

  function getLocalId(link) {
    const url = new URL(link.getAttribute("href"), document.baseURI);
    if (url.origin !== window.location.origin || url.pathname !== currentPath || !url.hash) {
      return null;
    }
    return decodeURIComponent(url.hash.slice(1));
  }

  const sections = [];
  links.forEach((link) => {
    const id = getLocalId(link);
    const section = id ? document.getElementById(id) : null;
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
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id && sections.some((s) => s.id === id)) {
      setActive(id);
      return id;
    }
    return null;
  }

  function applyHashScroll(id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView();
    }
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      const id = getLocalId(link);
      if (!id) return;
      scrollLockUntil = Date.now() + 900;
      setActive(id);
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", () => {
    scrollLockUntil = Date.now() + 900;
    const id = activateFromHash();
    if (!id) {
      syncFromScroll();
    }
  });

  function finishHashStartup(id) {
    setActive(id);
    scrollLockUntil = Date.now() + 1200;
    applyHashScroll(id);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setActive(id);
        scrollLockUntil = Date.now() + 600;
        window.setTimeout(() => {
          scrollLockUntil = 0;
          const synced = getActiveFromScroll();
          if (synced === id || decodeURIComponent(window.location.hash.slice(1)) === id) {
            setActive(id);
          } else {
            syncFromScroll();
          }
        }, 50);
      });
    });
  }

  const hashId = activateFromHash();
  if (hashId) {
    finishHashStartup(hashId);
    window.addEventListener(
      "load",
      () => {
        finishHashStartup(hashId);
      },
      { once: true }
    );
  } else {
    setActive(sections[0].id);
    syncFromScroll();
    window.addEventListener("load", syncFromScroll, { once: true });
  }
}

document.addEventListener("notes-content-loaded", initTocActive);

if (document.querySelector("main section[id]")) {
  initTocActive();
}