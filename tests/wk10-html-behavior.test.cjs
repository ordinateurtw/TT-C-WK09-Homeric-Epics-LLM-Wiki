'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor(id = '') {
    this.id = id;
    this.hidden = true;
    this.events = new Map();
    this.attributes = new Map();
  }
  addEventListener(name, handler) { this.events.set(name, handler); }
  dispatch(name, payload = {}) { return this.events.get(name)(payload); }
  setAttribute(key, value) { this.attributes.set(key, value); }
  removeAttribute(key) { this.attributes.delete(key); }
  getAttribute(key) { return this.attributes.get(key); }
  focus() { this.focused = true; }
  closest() { return null; }
}

const script = fs.readFileSync('docs/assets/slides.js', 'utf8');
function createHarness({ hash = '', hostname = '', mode = 'unsupported' } = {}) {
  const slides = Array.from({ length: 10 }, (_, i) => new Element(`slide-${i + 1}`));
  slides.forEach(slide => {
    const heading = new Element();
    slide.querySelector = () => heading;
  });
  const tocLinks = slides.map(() => new Element());
  const printDetail = new Element();
  printDetail.open = false;
  const projectLink = new Element();
  projectLink.setAttribute('href', '../wiki/index.md');
  const ids = Object.fromEntries(['toc', 'previous', 'next', 'progress', 'fullscreen', 'controls']
    .map(id => ['#' + id, new Element(id)]));
  ids['#toc'].querySelectorAll = () => tocLinks;
  const document = new Element();
  document.fullscreenEnabled = mode !== 'unsupported';
  document.documentElement = new Element();
  document.documentElement.requestFullscreen = async () => {
    if (mode === 'reject') throw Error('denied');
    document.fullscreenElement = document.documentElement;
    document.dispatch('fullscreenchange');
  };
  document.exitFullscreen = async () => {
    document.fullscreenElement = null;
    document.dispatch('fullscreenchange');
  };
  document.querySelector = selector => ids[selector];
  document.querySelectorAll = selector => ({
    '.slide': slides, '.slide details': [printDetail], 'a[href^="../"]': [projectLink],
  })[selector];
  const window = new Element();
  window.location = { hash, hostname };
  window.scrollTo = () => {};
  const history = { pushState: (_, __, newHash) => { window.location.hash = newHash; } };
  vm.runInNewContext(script, { document, window, history });
  return { slides, tocLinks, ids, document, window, printDetail, projectLink };
}

async function main() {
  const { slides, tocLinks, ids, document, window, printDetail } = createHarness();
  const checkSlide = number => {
    assert.deepEqual(slides.map(s => !s.hidden), slides.map((_, i) => i === number - 1));
    assert.equal(ids['#progress'].value, `${number} / 10`);
    assert.equal(tocLinks[number - 1].getAttribute('aria-current'), 'page');
  };
  checkSlide(1);
  assert.equal(ids['#previous'].disabled, true);
  ids['#next'].dispatch('click');
  checkSlide(2);
  ids['#previous'].dispatch('click');
  checkSlide(1);
  const key = key => document.dispatch('keydown', { key, target: document, preventDefault() {} });
  key('ArrowRight');
  checkSlide(2);
  key('ArrowLeft');
  checkSlide(1);
  tocLinks[9].dispatch('click', { preventDefault() {} });
  checkSlide(10);
  assert.equal(window.location.hash, '#slide-10');
  assert.equal(ids['#next'].disabled, true);
  assert.equal(ids['#toc'].open, false);
  window.location.hash = '#slide-4';
  window.dispatch('popstate');
  checkSlide(4);
  assert.equal(createHarness({ hash: '#slide-8' }).ids['#progress'].value, '8 / 10');
  assert.equal(ids['#fullscreen'].hidden, true);
  const supported = createHarness({ mode: 'accept' });
  await supported.ids['#fullscreen'].dispatch('click');
  assert.equal(supported.ids['#fullscreen'].textContent, '結束全螢幕');
  await supported.ids['#fullscreen'].dispatch('click');
  assert.equal(supported.ids['#fullscreen'].textContent, '全螢幕');
  const denied = createHarness({ mode: 'reject' });
  await denied.ids['#fullscreen'].dispatch('click');
  assert.equal(denied.ids['#fullscreen'].disabled, true);
  window.dispatch('beforeprint');
  assert.equal(printDetail.open, true);
  window.dispatch('afterprint');
  assert.equal(printDetail.open, false);
  assert.equal(createHarness({ hostname: 'ordinateurtw.github.io' }).projectLink.href,
    'https://github.com/ordinateurtw/TT-C-WK09-Homeric-Epics-LLM-Wiki/blob/main/wiki/index.md');
  console.log('PASS: buttons, arrows, pagination, TOC, deep link, history, fullscreen branches, printing and Pages link rewrite (DOM mock)');
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
