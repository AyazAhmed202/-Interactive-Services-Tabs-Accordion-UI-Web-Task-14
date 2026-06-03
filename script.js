/* ════════════════════════════════
   TABS (Desktop)
════════════════════════════════ */
const tabBtns   = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

function activateTab(tabId) {
  tabBtns.forEach(btn => {
    const active = btn.dataset.tab === tabId;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active);
  });
  tabPanels.forEach(panel => {
    const active = panel.id === 'panel-' + tabId;
    panel.classList.toggle('active', active);
  });
  // update URL hash for deep linking
  history.replaceState(null, '', '#' + tabId);
}

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  // keyboard nav: arrow keys
  btn.addEventListener('keydown', e => {
    const all = [...tabBtns];
    const idx = all.indexOf(btn);
    if (e.key === 'ArrowDown') { e.preventDefault(); all[(idx+1)%all.length].focus(); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); all[(idx-1+all.length)%all.length].focus(); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activateTab(btn.dataset.tab); }
  });
});

// Deep linking on load
const hash = location.hash.replace('#','');
if (hash && document.querySelector(`[data-tab="${hash}"]`)) activateTab(hash);


/* ════════════════════════════════
   ACCORDION (Mobile)
════════════════════════════════ */
const accItems = document.querySelectorAll('.acc-item');

function openAccordion(item) {
  const body    = item.querySelector('.acc-body');
  const trigger = item.querySelector('.acc-trigger');
  const inner   = item.querySelector('.acc-body-inner');
  item.classList.add('open');
  trigger.setAttribute('aria-expanded', 'true');
  body.style.maxHeight = inner.scrollHeight + 32 + 'px'; // + bottom padding
}
function closeAccordion(item) {
  const body    = item.querySelector('.acc-body');
  const trigger = item.querySelector('.acc-trigger');
  item.classList.remove('open');
  trigger.setAttribute('aria-expanded', 'false');
  body.style.maxHeight = '0';
}

// Init: open first item
openAccordion(accItems[0]);

accItems.forEach(item => {
  item.querySelector('.acc-trigger').addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // collapse all
    accItems.forEach(i => closeAccordion(i));
    // toggle clicked
    if (!isOpen) openAccordion(item);
  });
});