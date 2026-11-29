'use strict';

const slides = Array.from(document.querySelectorAll('.slide'));
const toc = document.querySelector('#toc');
const choices = Array.from(toc.querySelectorAll('a'));
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const progress = document.querySelector('#progress');
const fullscreen = document.querySelector('#fullscreen');
let current = 0;

function show(index, focusHeading = false) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((slide, position) => {
    slide.hidden = position !== current;
    if (position === current) choices[position].setAttribute('aria-current', 'page');
    else choices[position].removeAttribute('aria-current');
  });
  progress.value = `${current + 1} / ${slides.length}`;
  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  window.scrollTo(0, 0);
  if (focusHeading) slides[current].querySelector('h2').focus({ preventScroll: true });
}

function fromHash(focusHeading = false) {
  const index = slides.findIndex(slide => `#${slide.id}` === window.location.hash);
  show(index < 0 ? 0 : index, focusHeading);
}

function navigate(index) {
  if (index < 0 || index >= slides.length) return;
  const hash = `#${slides[index].id}`;
  if (window.location.hash !== hash) history.pushState(null, '', hash);
  show(index, true);
}

previous.addEventListener('click', () => navigate(current - 1));
next.addEventListener('click', () => navigate(current + 1));
choices.forEach((choice, index) => {
  choice.addEventListener('click', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    toc.open = false;
    navigate(index);
  });
});
window.addEventListener('hashchange', () => fromHash(true));
window.addEventListener('popstate', () => fromHash(true));
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest?.('input, textarea, select, [contenteditable]')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  navigate(current + (event.key === 'ArrowRight' ? 1 : -1));
});

if (document.fullscreenEnabled && typeof document.documentElement.requestFullscreen === 'function') {
  fullscreen.hidden = false;
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      fullscreen.textContent = '全螢幕無法使用';
      fullscreen.disabled = true;
    }
  });
  document.addEventListener('fullscreenchange', () => {
    fullscreen.textContent = document.fullscreenElement ? '結束全螢幕' : '全螢幕';
  });
}

let printState = [];
window.addEventListener('beforeprint', () => {
  printState = Array.from(document.querySelectorAll('.slide details'), detail => [detail, detail.open]);
  printState.forEach(([detail]) => { detail.open = true; });
});
window.addEventListener('afterprint', () => {
  printState.forEach(([detail, wasOpen]) => { detail.open = wasOpen; });
  printState = [];
});

fromHash();
document.querySelector('#controls').hidden = false;

// A Pages site published from /docs exposes that folder as its site root.
if (window.location.hostname === 'ordinateurtw.github.io') {
  const repository = 'https://github.com/ordinateurtw/TT-C-WK09-Homeric-Epics-LLM-Wiki/blob/main/';
  document.querySelectorAll('a[href^="../"]').forEach(link => {
    link.href = repository + link.getAttribute('href').slice(3);
  });
}
