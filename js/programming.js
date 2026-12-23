/**
 * Programming section page controller.
 * Topic scope: Java placement syllabus Units 01-09 (see programming-data.js).
 * Every lesson is available in Java, Python and C++ (tabs), like the DSA
 * lesson language switcher. Code is complete per topic (all operations).
 */
import { PROGRAMMING_UNITS } from './programming-data.js?v=20241223_2';
import { $, $$, highlightCode, escapeHtml, makePanelMovable } from './common.js?v=20241223_2';

let currentLang = 'java';
let currentSlug = null;

const flat = []; // [{unit, lesson, index}]
PROGRAMMING_UNITS.forEach((unit) => {
  unit.topics.forEach((lesson) => flat.push({ unit, lesson, index: flat.length }));
});

function lessonBySlug(slug) {
  return flat.find((f) => f.lesson.slug === slug) || flat[0];
}

function renderSidebar() {
  const list = $('#progTopicList');
  let html = '';
  PROGRAMMING_UNITS.forEach((unit) => {
    html += `<div class="prog-unit-head">${unit.id}. ${escapeHtml(unit.title)} <span class="priority-badge priority-${unit.priority.toLowerCase()}" style="float:right;">${unit.priority}</span></div>`;
    unit.topics.forEach((lesson) => {
      const active = lesson.slug === currentSlug ? ' active' : '';
      html += `<button type="button" class="prog-topic-btn${active}" data-slug="${escapeHtml(lesson.slug)}">${escapeHtml(lesson.title)}</button>`;
    });
  });
  list.innerHTML = html;
  $$('.prog-topic-btn', list).forEach((btn) => {
    btn.addEventListener('click', () => renderLesson(btn.dataset.slug));
  });
}

function renderCode() {
  const entry = lessonBySlug(currentSlug);
  const code = entry.lesson[currentLang] || entry.lesson.java || '';
  const el = $('#codeContent');
  el.innerHTML = highlightCode(code, currentLang);
  const pre = $('#codeEditor');
  if (pre) pre.scrollTop = 0;
  $$('.lang-tab').forEach((tab) => {
    const on = tab.dataset.lang === currentLang;
    tab.classList.toggle('active', on);
    tab.setAttribute('aria-selected', String(on));
  });
}

function listHtml(items) {
  if (!items || !items.length) return '<p style="color:var(--text-muted);">—</p>';
  return '<ul class="prog-list">' + items.map((i) => `<li>${escapeHtml(i)}</li>`).join('') + '</ul>';
}

function renderLesson(slug) {
  const entry = lessonBySlug(slug);
  currentSlug = entry.lesson.slug;
  const { unit, lesson, index } = entry;

  $('#lessonTitle').textContent = lesson.title;
  $('#unitBadge').textContent = `Unit ${unit.id}: ${unit.title}`;
  const pb = $('#priorityBadge');
  pb.textContent = unit.priority;
  pb.className = `priority-badge priority-${unit.priority.toLowerCase()}`;
  document.title = `${lesson.title} — Programming (Java/Python/C++)`;

  $('#coreBody').innerHTML = (lesson.simple
    ? `<div class="simple-box" style="margin-top:0;margin-bottom:10px;"><div class="tutor-head">🟢 In Very Simple Words — read this first</div><p>${escapeHtml(lesson.simple)}</p></div>`
    : '') + `<p style="margin:0;line-height:1.65;">${escapeHtml(lesson.core)}</p>`;
  $('#outputBody').textContent = lesson.output || '—';
  $('#pointsBody').innerHTML = listHtml(lesson.points);
  $('#mistakesBody').innerHTML = listHtml(lesson.mistakes);
  $('#practiceBody').innerHTML = `<p style="margin:0;line-height:1.6;">${escapeHtml(lesson.practice || '—')}</p>`;

  const prevBtn = $('#prevLesson');
  const nextBtn = $('#nextLesson');
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === flat.length - 1;
  prevBtn.textContent = index > 0 ? `← ${flat[index - 1].lesson.title}` : '← Previous';
  nextBtn.textContent = index < flat.length - 1 ? `${flat[index + 1].lesson.title} →` : 'Next →';

  renderSidebar();
  renderCode();
  if (window.history && window.history.replaceState) {
    window.history.replaceState({}, '', `?topic=${lesson.slug}`);
  }
  const active = $('.prog-topic-btn.active');
  if (active) active.scrollIntoView({ block: 'nearest' });
}

function init() {
  const params = new URLSearchParams(window.location.search);
  const langParam = params.get('lang');
  if (langParam && ['java', 'python', 'cpp'].includes(langParam)) currentLang = langParam;
  const slug = params.get('topic') || flat[0].lesson.slug;

  $$('.lang-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentLang = tab.dataset.lang;
      renderCode();
    });
  });

  $('#copyCodeBtn')?.addEventListener('click', async () => {
    try {
      const entry = lessonBySlug(currentSlug);
      const code = entry.lesson[currentLang] || entry.lesson.java || '';
      await navigator.clipboard.writeText(code);
      const btn = $('#copyCodeBtn');
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = old; }, 1200);
    } catch {}
  });

  $('#prevLesson')?.addEventListener('click', () => {
    const i = flat.findIndex((f) => f.lesson.slug === currentSlug);
    if (i > 0) renderLesson(flat[i - 1].lesson.slug);
  });
  $('#nextLesson')?.addEventListener('click', () => {
    const i = flat.findIndex((f) => f.lesson.slug === currentSlug);
    if (i >= 0 && i < flat.length - 1) renderLesson(flat[i + 1].lesson.slug);
  });

  // Tier-1 parity with DSA: Programming code box is movable/resizable too
  // (drag header, corner grip resize, corner ↺ button restores original place).
  const progCodePanel = $('#codePanelProg');
  if (progCodePanel) makePanelMovable(progCodePanel);

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === 'ArrowRight') $('#nextLesson')?.click();
    if (e.key === 'ArrowLeft') $('#prevLesson')?.click();
  });

  renderLesson(slug);
}

init();
