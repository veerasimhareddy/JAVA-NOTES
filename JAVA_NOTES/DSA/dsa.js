(function () {
  const input = document.querySelector("#dsa-problem-search");
  const cards = [...document.querySelectorAll(".dsa-problem-card")];
  const empty = document.querySelector("#dsa-problem-empty");
  const status = document.querySelector("#dsa-search-status");
  if (!input || !cards.length) return;

  const searchable = cards.map((card) => ({
    card,
    text: (card.dataset.search || card.textContent).toLowerCase(),
  }));

  function filterProblems() {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    searchable.forEach(({ card, text }) => {
      const matches = !query || text.includes(query);
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
    if (status) {
      status.textContent = query
        ? `${visible} problem${visible === 1 ? "" : "s"} match “${input.value.trim()}”.`
        : `${cards.length} curated problems. Search by name, pattern, topic, or difficulty.`;
    }
  }

  input.addEventListener("input", filterProblems);
  input.addEventListener("search", filterProblems);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      filterProblems();
      input.blur();
    }
  });
  filterProblems();
})();
