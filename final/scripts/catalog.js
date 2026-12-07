import { getShortlist, toggleShortlist, openSpecModal } from './modal.js';

const grid = document.querySelector('#equipment-grid');
const brandFilter = document.querySelector('#brand-filter');
const typeFilter = document.querySelector('#type-filter');
const shortlistOnly = document.querySelector('#shortlist-only');
const dialogEl = document.querySelector('#spec-modal');
const dialogContent = document.querySelector('#modal-content');

const BRAND_COLORS = {
  'Kyocera': '#c8102e',
  'Canon': '#bc002d',
  'HP': '#0096d6',
  'Ricoh': '#cf142b',
  'Konica Minolta': '#005bac',
  'Sharp': '#e60012',
  'Brother': '#0d2d6c'
};

let allEquipment = [];

function createDeviceSvg(item) {
  const accent = BRAND_COLORS[item.brand] || '#0284c7';
  const isA3 = item.type.startsWith('A3');
  const isColour = item.type.includes('Colour');

  const cmykDots = isColour
    ? `<circle cx="105" cy="52" r="4" fill="#06b6d4"/>
       <circle cx="117" cy="52" r="4" fill="#ec4899"/>
       <circle cx="129" cy="52" r="4" fill="#eab308"/>
       <circle cx="141" cy="52" r="4" fill="#0f172a"/>`
    : `<circle cx="105" cy="52" r="4" fill="#0f172a"/>
       <text x="115" y="55" font-size="9" font-family="sans-serif" fill="#cbd5e1" font-weight="700">MONO</text>`;

  const trays = isA3
    ? `<rect x="88" y="84" width="124" height="94" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
       <rect x="96" y="92" width="108" height="18" rx="2" fill="#ffffff"/>
       <rect x="96" y="114" width="108" height="18" rx="2" fill="#ffffff"/>
       <rect x="96" y="136" width="108" height="18" rx="2" fill="#ffffff"/>
       <rect x="96" y="158" width="108" height="14" rx="2" fill="#cbd5e1"/>`
    : `<rect x="82" y="102" width="136" height="58" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
       <rect x="94" y="112" width="112" height="18" rx="2" fill="#ffffff"/>
       <rect x="94" y="134" width="112" height="18" rx="2" fill="#ffffff"/>`;

  return `
    <svg class="device-svg" viewBox="0 0 300 200" width="300" height="200" role="img" aria-label="${item.brand} ${item.model} hardware diagram">
      <rect width="300" height="200" fill="#f8fafc"/>
      <rect x="0" y="0" width="300" height="6" fill="${accent}"/>
      <rect x="92" y="22" width="96" height="12" rx="3" fill="#475569"/>
      <rect x="85" y="34" width="130" height="34" rx="4" fill="#1e293b"/>
      <rect x="192" y="39" width="26" height="16" rx="2" fill="${accent}"/>
      ${cmykDots}
      <rect x="95" y="68" width="110" height="16" fill="#0f172a"/>
      ${trays}
      <text x="16" y="188" font-size="11" font-family="sans-serif" font-weight="700" fill="${accent}">${item.brand.toUpperCase()}</text>
    </svg>
  `;
}

async function loadEquipment() {
  try {
    const response = await fetch('data/equipment.json');
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    allEquipment = await response.json();
    renderCards(allEquipment);
  } catch (error) {
    console.error('Failed to load equipment catalog:', error);
    grid.innerHTML = `
      <p class="error-msg" role="alert">
        Unable to load the equipment catalog right now. Please refresh or try again later.
      </p>`;
  }
}

function renderCards(items) {
  const shortlist = getShortlist();

  if (items.length === 0) {
    grid.innerHTML = '<p>No printers match your selected filter criteria.</p>';
    return;
  }

  grid.innerHTML = items.map(item => {
    const isSaved = shortlist.includes(item.id);
    return `
      <article class="device-card">
        ${createDeviceSvg(item)}
        <div class="card-body">
          <span class="device-type">${item.type}</span>
          <h3>${item.brand} ${item.model}</h3>
          <ul>
            <li><strong>Speed:</strong> ${item.ppm} PPM</li>
            <li><strong>Toner Code:</strong> ${item.tonerCode}</li>
            <li><strong>Monthly Vol:</strong> ${item.monthlyVolume}</li>
            <li><strong>Est. Price:</strong> ${item.priceRange}</li>
          </ul>
          <div class="card-actions">
            <button type="button" class="specs-btn" data-id="${item.id}">Full Specs</button>
            <button type="button" class="save-btn ${isSaved ? 'saved' : ''}" data-id="${item.id}" aria-pressed="${isSaved}">
              ${isSaved ? '★ Shortlisted' : '☆ Shortlist'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function applyFilters() {
  const selectedBrand = brandFilter.value;
  const selectedType = typeFilter.value;
  const onlySaved = shortlistOnly.checked;
  const shortlist = getShortlist();

  const filtered = allEquipment.filter(item => {
    const matchesBrand = selectedBrand === 'all' || item.brand === selectedBrand;
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesSaved = !onlySaved || shortlist.includes(item.id);
    return matchesBrand && matchesType && matchesSaved;
  });

  renderCards(filtered);
}

grid.addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  if (e.target.classList.contains('specs-btn')) {
    const selectedItem = allEquipment.find(item => item.id === id);
    if (selectedItem) openSpecModal(selectedItem, dialogEl, dialogContent);
  }

  if (e.target.classList.contains('save-btn')) {
    toggleShortlist(id);
    applyFilters();
  }
});

dialogEl.addEventListener('click', (e) => {
  if (e.target === dialogEl) dialogEl.close();
});

brandFilter.addEventListener('change', applyFilters);
typeFilter.addEventListener('change', applyFilters);
shortlistOnly.addEventListener('change', applyFilters);

loadEquipment();