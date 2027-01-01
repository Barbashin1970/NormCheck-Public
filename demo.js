"use strict";
// This is a fixed teaching illustration, not a normative-checking engine.
const states = {
  v1: {
    "after-caption": "ТЕКУЩЕЕ · АР 1", "material": "Газобетон", "material-note": "Расхождение с заданием",
    "evidence-title": "Обнаруженное расхождение", "evidence-text": "Задание З-01: кирпич; РД 1, Р-02: газобетон. В КР указан кирпич.",
    "f-ok": "Подвал не предусмотрен", "f-ok-note": "Совпадает с заданием в этой проверке.",
    "f-open": "Материал стены и раздел ГС", "f-impact": "Связь АР и КР", "f-impact-note": "Разделы содержат разные указания материала."
  },
  v2: {
    "after-caption": "СТАЛО · АР 2", "material": "Кирпич", "material-note": "Соответствует заданию",
    "evidence-title": "Основание изменения", "evidence-text": "Задание З-01: кирпич; РД 2, ИЗ-01: кирпич. Связанные разделы требуют контроля.",
    "f-ok": "Материал стены уточнён", "f-ok-note": "АР совпадает с заданием в этой проверке.",
    "f-open": "Раздел ГС не передан", "f-impact": "Перепроверить смежные разделы", "f-impact-note": "КР и спецификации — связанные документы."
  }
};
function selectMode(mode) {
  if (!Object.hasOwn(states, mode)) return;
  for (const [id, value] of Object.entries(states[mode])) {
    document.getElementById(id).textContent = value;
  }
  for (const btn of document.querySelectorAll("[data-mode]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.mode === mode));
  }
  for (const file of document.querySelectorAll("[data-revision]")) {
    file.classList.toggle("current", file.dataset.revision === mode);
  }
  const material = document.getElementById("material");
  material.classList.toggle("good", mode === "v2");
  material.classList.toggle("bad", mode === "v1");
}
for (const btn of document.querySelectorAll("[data-mode]")) {
  btn.addEventListener("click", () => selectMode(btn.dataset.mode));
}

// A second presentation never plays over the first.
for (const video of document.querySelectorAll('.video-grid video')) {
  video.addEventListener('play', () => {
    for (const other of document.querySelectorAll('.video-grid video')) {
      if (other !== video) other.pause();
    }
  });
}

// Chapter indicator follows native scrolling, rather than rewriting the URL.
function initChapterNavigation() {
  const header = document.querySelector('#site-header');
  if (!header) return;
  const nav = header.querySelector('#section-nav');
  const toggle = header.querySelector('.nav-toggle');
  const label = toggle.querySelector('.nav-toggle-label');
  const chapters = [...nav.querySelectorAll('a[href^="#"]')].map(link => ({
    link, section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);
  const compact = matchMedia('(max-width:980px)');
  let pending = false;
  function setOpen(open, restoreFocus = false) {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (restoreFocus) toggle.focus();
  }
  function updateChapter() {
    pending = false;
    const edge = header.getBoundingClientRect().bottom + 44;
    let active = null;
    // Links are in document order; retain the preceding chapter in between.
    for (const chapter of chapters) {
      if (chapter.section.getBoundingClientRect().top <= edge) active = chapter;
    }
    for (const chapter of chapters) {
      if (chapter === active) chapter.link.setAttribute('aria-current', 'location');
      else chapter.link.removeAttribute('aria-current');
    }
    label.textContent = active ? active.link.textContent : 'Меню';
    toggle.setAttribute('aria-label', active ? 'Меню. Текущий раздел: ' + active.link.textContent : 'Открыть меню');
  }
  function scheduleUpdate() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateChapter);
    }
  }
  header.classList.add('nav-enhanced');
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target) && header.classList.contains('nav-open')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('nav-open')) setOpen(false, true);
  });
  compact.addEventListener('change', () => { setOpen(false); scheduleUpdate(); });
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('hashchange', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  if ('ResizeObserver' in window) {
    new ResizeObserver(scheduleUpdate).observe(document.querySelector('main'));
  }
  updateChapter();
}
initChapterNavigation();
