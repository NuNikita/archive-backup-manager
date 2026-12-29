for (const button of document.querySelectorAll("[data-copy-snapshot]")) {
  if (!navigator.clipboard?.writeText) continue;

  button.hidden = false;
  const status = button.closest("td").querySelector("[role='status']");
  button.addEventListener("click", async () => {
    button.disabled = true;
    status.textContent = "";
    try {
      await navigator.clipboard.writeText(button.dataset.copySnapshot);
      status.textContent = "Скопировано";
    } catch {
      status.textContent = "Не удалось скопировать. Повторите попытку.";
    } finally {
      button.disabled = false;
    }
  });
}
