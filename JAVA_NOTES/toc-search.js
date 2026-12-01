(function () {
  const nav = document.querySelector("nav.toc");
  if (!nav) return;

  const input = nav.querySelector("#toc-search-input");
  const list = nav.querySelector(".toc__list");
  const emptyMsg = nav.querySelector("#toc-empty");
  if (!input || !list) return;

  const items = [...list.querySelectorAll(":scope > li")];

  function getTitle(li) {
    const link = li.querySelector("a");
    if (!link) return "";
    const clone = link.cloneNode(true);
    clone.querySelector(".num")?.remove();
    return clone.textContent.trim();
  }

  const titles = items.map((li) => ({
    li,
    title: getTitle(li).toLowerCase(),
  }));

  function applyFilter() {
    const query = input.value.trim().toLowerCase();
    let visible = 0;

    titles.forEach(({ li, title }) => {
      const show = !query || title.includes(query);
      li.hidden = !show;
      if (show) visible += 1;
    });

    if (emptyMsg) {
      emptyMsg.hidden = visible > 0 || !query;
    }

    list.toggleAttribute("data-filtering", query.length > 0);
  }

  input.addEventListener("input", applyFilter);
  input.addEventListener("search", applyFilter);

  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      applyFilter();
      input.blur();
    }
  });
})();