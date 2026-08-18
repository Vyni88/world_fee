export function renderTable(tbodyEl, rows) {
  tbodyEl.innerHTML = "";
  for (const { word, count } of rows) {
    const tr = document.createElement("tr");

    const wordCell = document.createElement("td");
    wordCell.textContent = word;

    const countCell = document.createElement("td");
    countCell.textContent = count;

    tr.append(wordCell, countCell);
    tbodyEl.append(tr);
  }
}

export function showError(errorEl, message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
}

export function clearError(errorEl) {
  errorEl.textContent = "";
  errorEl.hidden = true;
}
