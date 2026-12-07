// Mobile Hamburger Navigation
const menuBtn = document.querySelector('#menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

if (menuBtn && primaryNav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.innerHTML = isOpen ? '&#10005;' : '&#9776;';
  });
}

// Dynamic Footer Year
const yearSpan = document.querySelector('#current-year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Pre-fill Model Input on service.html if passed via URL query string
const modelInput = document.querySelector('#model');
if (modelInput) {
  const params = new URLSearchParams(window.location.search);
  const prefilledModel = params.get('model');
  if (prefilledModel) {
    modelInput.value = prefilledModel;
  }
}

// Render Form Data on thankyou.html
const summaryContainer = document.querySelector('#submission-details');
if (summaryContainer) {
  const params = new URLSearchParams(window.location.search);
  const fields = [
    ['Contact Name', params.get('fullname')],
    ['Work Email', params.get('email')],
    ['Phone Number', params.get('phone')],
    ['Organization', params.get('company')],
    ['Region', params.get('region')],
    ['Requested Model', params.get('model') || 'Open Recommendation'],
    ['Acquisition Type', params.get('acquisition')],
    ['Monthly Volume', params.get('volume')],
    ['Technical Notes', params.get('notes') || 'None provided']
  ];

  summaryContainer.innerHTML = fields
    .map(([label, value]) => `<dt>${label}</dt><dd>${value || '—'}</dd>`)
    .join('');
}