// Sample links always lead to the actual page when JavaScript is unavailable.
const samples = [...document.querySelectorAll('.choice')];
const sheet = document.querySelector('#sheet');
const thumb = sheet.querySelector('img');
const dialog = document.querySelector('dialog');
const large = dialog.querySelector('#large');
let current = 0;

function selectPage(n) {
  current = (n + samples.length) % samples.length;
  const selected = samples[current];
  samples.forEach((item,i) => {
    if (i === current) item.setAttribute('aria-current','true');
    else item.removeAttribute('aria-current');
  });
  sheet.href = selected.href;
  thumb.alt = selected.querySelector('strong').textContent;
  thumb.src = selected.href;
  for (const label of document.querySelectorAll('.folio')) {
    label.textContent = selected.querySelector('span').textContent;
  }
  if (dialog.open) {
    large.alt = thumb.alt;
    large.src = selected.href;
    dialog.scrollTop = 0;
    dialog.scrollLeft = 0;
  }
}

function enlarge(event) {
  if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  dialog.showModal();
  selectPage(current);
}

samples.forEach((item, i) => {
  item.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (current === i || window.matchMedia('(max-width: 780px)').matches) {
      selectPage(i);
      enlarge(event);
    } else {
      event.preventDefault();
      selectPage(i);
    }
  });
});

sheet.addEventListener('click', enlarge);
const magnify = document.querySelector('#magnify');
function toggleZoom() {
  const active = magnify.getAttribute('aria-pressed') === 'true';
  magnify.setAttribute('aria-pressed', String(!active));
}
magnify.addEventListener('click', toggleZoom);
large.addEventListener('click', toggleZoom);
dialog.addEventListener('close', () => magnify.setAttribute('aria-pressed', 'false'));
document.querySelector('.page-controls').hidden = false;
document.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => selectPage(current + Number(button.dataset.step)));
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') selectPage(current+1);
  if (event.key === 'ArrowLeft') selectPage(current-1);
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.querySelector('#close').addEventListener('click', () => dialog.close());
selectPage(0);
