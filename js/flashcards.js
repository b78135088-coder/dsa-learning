/**
 * Revision flashcards — generated from the SAME data as the lessons
 * (topic-data.js COMPLEXITIES/TUTOR_NOTES + programming-data.js), so the
 * back of every card always matches what the lesson teaches.
 * Known-marks persist in localStorage (fc_known via common storage util).
 */
import { getAllUnits } from './syllabus.js?v=20241223_2';
import { COMPLEXITIES, TUTOR_NOTES } from './topic-data.js?v=20241223_1';
import { PROGRAMMING_UNITS, PROGRAMMING_COMPLEXITY } from './programming-data.js?v=20241223_4';
import { $, $$, escapeHtml, storage } from './common.js?v=20241223_4';

function firstSentence(text) {
  if (!text) return '';
  const parts = String(text).split('. ');
  return (parts[0] || text).trim() + (parts.length ? '.' : '');
}

function buildCards() {
  const cards = [];
  (getAllUnits() || []).forEach((unit) => {
    (unit.topics || []).forEach((topic) => {
      const cx = COMPLEXITIES[topic.slug] || {};
      const tutor = TUTOR_NOTES[topic.slug] || {};
      cards.push({
        id: 'DSA:' + topic.slug,
        source: 'DSA',
        unit: 'Unit ' + unit.id + ': ' + unit.title,
        title: topic.title,
        time: cx.time || '—',
        space: cx.space || '—',
        trick: firstSentence(tutor.what),
        why: firstSentence(tutor.why),
        href: 'lesson.html?topic=' + topic.slug,
      });
    });
  });
  PROGRAMMING_UNITS.forEach((unit) => {
    (unit.topics || []).forEach((lesson) => {
      const cx = PROGRAMMING_COMPLEXITY[lesson.slug] || {};
      cards.push({
        id: 'Programming:' + lesson.slug,
        source: 'Programming',
        unit: 'Unit ' + unit.id + ': ' + unit.title,
        title: lesson.title,
        time: cx.time || '—',
        space: cx.space || '—',
        trick: lesson.simple || firstSentence((lesson.points || [''])[0]),
        why: firstSentence(lesson.core),
        href: 'programming.html?topic=' + lesson.slug,
      });
    });
  });
  return cards;
}

const ALL_CARDS = buildCards();
let known = new Set(storage.get('flashcard_known', []) || []);
let filter = 'all';
let unknownOnly = false;
let deck = [];
let idx = 0;
let flipped = false;

function saveKnown() {
  storage.set('flashcard_known', [...known]);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function applyFilter() {
  deck = ALL_CARDS.filter((c) =>
    (filter === 'all' || c.source === filter) &&
    (!unknownOnly || !known.has(c.id))
  );
  deck = shuffle(deck);
  idx = 0;
  flipped = false;
  render();
}

function render() {
  const front = $('#fcFront');
  const back = $('#fcBack');
  const cardEl = $('#fcCard');
  const knownCount = ALL_CARDS.filter((c) => known.has(c.id)).length;
  $('#fcProgress').textContent = knownCount + ' / ' + ALL_CARDS.length + ' known';

  if (!deck.length) {
    cardEl.classList.remove('flipped');
    front.innerHTML = '<div class="fc-kicker">🎉 All caught up</div><div class="fc-title">Nothing left in this pile</div><p class="fc-prompt">Change the filter, untick “only not-known”, or reset known marks.</p>';
    back.innerHTML = '';
    $('#fcCounter').textContent = '0 cards';
    return;
  }
  const card = deck[idx];
  const isKnown = known.has(card.id);
  front.innerHTML =
    '<div class="fc-kicker">' + escapeHtml(card.source) + ' · ' + escapeHtml(card.unit) + (isKnown ? ' · ✓ known' : '') + '</div>' +
    '<div class="fc-title">' + escapeHtml(card.title) + '</div>' +
    '<p class="fc-prompt">Say it from memory: <b>Time?</b> · <b>Space?</b> · <b>One-line trick?</b><br>Then flip the card.</p>';
  back.innerHTML =
    '<div class="fc-kicker">' + escapeHtml(card.title) + '</div>' +
    '<div class="fc-back-row"><b>Time:</b> ' + escapeHtml(card.time) + '</div>' +
    '<div class="fc-back-row"><b>Space:</b> ' + escapeHtml(card.space) + '</div>' +
    (card.trick ? '<div class="fc-back-row"><b>Trick:</b> ' + escapeHtml(card.trick) + '</div>' : '') +
    (card.why ? '<p style="color:var(--text-muted);font-size:0.88rem;line-height:1.55;margin:4px 0 0;">' + escapeHtml(card.why) + '</p>' : '') +
    '<a href="' + escapeHtml(card.href) + '" style="color:var(--primary);font-size:0.85rem;">Open full lesson →</a>';
  cardEl.classList.toggle('flipped', flipped);
  $('#fcCounter').textContent = 'Card ' + (idx + 1) + ' / ' + deck.length + (isKnown ? ' · ✓ known' : '');
}

function step(delta) {
  if (!deck.length) return;
  idx = (idx + delta + deck.length) % deck.length;
  flipped = false;
  render();
}

function init() {
  $$('.fc-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      filter = btn.dataset.filter;
      $$('.fc-filter').forEach((b) => b.classList.toggle('active', b === btn));
      applyFilter();
    });
  });
  $('#unknownOnly')?.addEventListener('change', (e) => {
    unknownOnly = !!e.target.checked;
    applyFilter();
  });
  $('#fcCard')?.addEventListener('click', () => {
    if (!deck.length) return;
    flipped = !flipped;
    render();
  });
  $('#fcFlip')?.addEventListener('click', () => {
    if (!deck.length) return;
    flipped = !flipped;
    render();
  });
  $('#fcNext')?.addEventListener('click', () => step(1));
  $('#fcPrev')?.addEventListener('click', () => step(-1));
  $('#fcKnow')?.addEventListener('click', () => {
    if (!deck.length) return;
    known.add(deck[idx].id);
    saveKnown();
    step(1);
  });
  $('#fcAgain')?.addEventListener('click', () => {
    if (!deck.length) return;
    known.delete(deck[idx].id);
    saveKnown();
    step(1);
  });
  $('#fcShuffle')?.addEventListener('click', () => applyFilter());
  $('#fcResetKnown')?.addEventListener('click', () => {
    known = new Set();
    saveKnown();
    applyFilter();
  });
  document.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === ' ') { e.preventDefault(); if (deck.length) { flipped = !flipped; render(); } }
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  });
  applyFilter();
}

init();
