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
