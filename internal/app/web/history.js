const historyFilter = document.getElementById("history-status");
const historyRows = document.querySelectorAll("#history-rows [data-task-status]");
const historyEmpty = document.getElementById("history-filter-empty");

historyFilter.closest("label").hidden = false;
historyFilter.disabled = historyRows.length === 0;
historyFilter.addEventListener("change", () => {
  let visible = 0;
  for (const row of historyRows) {
    row.hidden = historyFilter.value !== "all" && row.dataset.taskStatus !== historyFilter.value;
    if (!row.hidden) visible++;
  }
  historyEmpty.hidden = historyRows.length === 0 || visible > 0;
});
