function getPlainCode(codeEl) {
  return codeEl.textContent.replace(/\n$/, "");
}

function setCopyLabel(button, label) {
  const textEl = button.querySelector(".code-card__copy-label");
  if (textEl) textEl.textContent = label;
}

// Use one delegated listener instead of one closure per code card.
// This keeps the large notes page lighter on mobile browsers.
document.addEventListener("click", async (event) => {
  const button = event.target.closest(".code-card__copy");
  if (!button) return;

  const card = button.closest(".code-card");
  if (!card) return;

  const code =
    card.querySelector(".code-block code") ||
    card.querySelector(".code-block");
  if (!code) return;

  const text = getPlainCode(code);

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  card.classList.add("is-copied");
  button.classList.add("is-copied");
  setCopyLabel(button, "Copied!");
  button.setAttribute("aria-label", "Code copied");

  window.clearTimeout(button._copyTimeout);
  button._copyTimeout = window.setTimeout(() => {
    card.classList.remove("is-copied");
    button.classList.remove("is-copied");
    setCopyLabel(button, "Copy");
    button.setAttribute("aria-label", "Copy code");
  }, 2000);
});
