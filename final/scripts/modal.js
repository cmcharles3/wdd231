const STORAGE_KEY = 'sa_office_shortlist';

export function getShortlist() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function toggleShortlist(id) {
  const list = getShortlist();
  const updated = list.includes(id)
    ? list.filter(item => item !== id)
    : [...list, id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function openSpecModal(item, dialogEl, contentEl) {
  contentEl.innerHTML = `
    <div class="modal-header">
      <h2 id="modal-title">${item.brand} ${item.model}</h2>
      <button type="button" id="close-modal" aria-label="Close specifications">✕</button>
    </div>
    <p class="badge">${item.type} • ${item.ppm} PPM</p>
    <dl class="spec-list">
      <dt>OEM Toner / Part Code</dt><dd><strong>${item.tonerCode}</strong> (${item.tonerYield})</dd>
      <dt>Ideal Monthly Volume</dt><dd>${item.monthlyVolume}</dd>
      <dt>Estimated Cost-Per-Copy</dt><dd>${item.cpcEstimate}</dd>
      <dt>Network &amp; Connectivity</dt><dd>${item.connectivity}</dd>
      <dt>Indicative Purchase Range</dt><dd>${item.priceRange} (excl. VAT)</dd>
    </dl>
    <a class="cta-btn" href="service.html?model=${encodeURIComponent(item.brand + ' ' + item.model)}">
      Request SLA / Purchase Quote
    </a>
  `;

  dialogEl.showModal();

  document.getElementById('close-modal').addEventListener('click', () => {
    dialogEl.close();
  });
}