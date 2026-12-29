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

for (const form of document.querySelectorAll("[data-confirm-restore]")) {
  form.addEventListener("submit", (event) => {
    const snapshot = form.elements.namedItem("snapshot").value;
    const message = `Восстановить выбранную версию?\n\nЗадание: ${form.dataset.planName}\nСоздан: ${form.dataset.snapshotCreated}\nСнимок: ${snapshot}\n\nФайлы будут восстановлены в отдельную папку.`;
    if (!window.confirm(message)) event.preventDefault();
  });
}
