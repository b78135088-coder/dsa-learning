/**
 * Programming section — topics home page (mirrors the DSA home page):
 * renders syllabus units, search, priority/progress filters, and understood
 * progress (shared `programming_progress` storage with programming.js).
 */

import { PROGRAMMING_UNITS } from './programming-data.js?v=20241223_4';
import { $, $$, createElement, debounce, escapeHtml, storage } from './common.js?v=20241223_7';

// ========================================
// DOM Elements
// ========================================

const els = {
  unitsGrid: $('#unitsGrid'),
  searchInput: $('#searchInput'),
  searchResults: $('#searchResults'),
  emptyState: $('#emptyState'),
  navTabs: $('#navTabs'),
  statTotal: $('#statTotal'),
  statCompleted: $('#statCompleted'),
  statInProgress: $('#statInProgress'),
  statProgress: $('#statProgress'),
  statHigh: $('#statHigh'),
  statMedium: $('#statMedium'),
  statLow: $('#statLow'),
  navTotalCount: $('#navTotalCount'),
  unitNav: $('#unitNav')
};

// ========================================
// State
// ========================================

let currentFilter = 'all';
let searchQuery = '';
const allUnits = PROGRAMMING_UNITS;

function progProgress(slug) {
  try {
    const p = storage.get('programming_progress', {}) || {};
    return p[slug] || {};
  } catch { return {}; }
}

function topicDesc(topic) {
  const src = String(topic.simple || topic.core || '').trim();
  const first = src.split('. ')[0].trim();
  return first.length > 150 ? first.slice(0, 150) : first;
}

const flatTopics = [];
allUnits.forEach((unit) => {
  unit.topics.forEach((topic) => flatTopics.push({ ...topic, unitId: unit.id, unitTitle: unit.title, priority: unit.priority }));
});

// ========================================
// Initialization
// ========================================

function init() {
  renderStats();
  renderUnits();
  setupEventListeners();
}

function setupEventListeners() {
  els.searchInput.addEventListener('input', debounce((e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    handleSearch();
  }, 200));

  els.searchInput.addEventListener('focus', handleSearch);

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      els.searchResults.classList.remove('show');
    }
  });

  $$('.nav-tab', els.navTabs).forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.nav-tab', els.navTabs).forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentFilter = tab.dataset.tab;
      renderUnits();
    });
  });

  els.searchInput.addEventListener('keydown', (e) => {
    const items = $$('.search-result-item', els.searchResults);
    const highlighted = $('.search-result-item.highlighted', els.searchResults);
    const index = items.indexOf(highlighted);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = highlighted ? Math.min(index + 1, items.length - 1) : 0;
      highlightSearchResult(items[nextIndex]);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIndex = highlighted ? Math.max(index - 1, 0) : items.length - 1;
      highlightSearchResult(items[nextIndex]);
    } else if (e.key === 'Enter' && highlighted) {
      e.preventDefault();
      highlighted.click();
    } else if (e.key === 'Escape') {
      els.searchResults.classList.remove('show');
      els.searchInput.blur();
    }
  });
}

function highlightSearchResult(item) {
  $$('.search-result-item', els.searchResults).forEach(i => i.classList.remove('highlighted'));
  if (item) {
    item.classList.add('highlighted');
    item.scrollIntoView({ block: 'nearest' });
  }
}

// ========================================
// Stats Rendering
// ========================================

function renderStats() {
  let total = 0, completed = 0, inProgress = 0;
  let high = 0, medium = 0, low = 0;

  allUnits.forEach(unit => {
    unit.topics.forEach(topic => {
      total++;
      if (unit.priority === 'HIGH') high++;
      else if (unit.priority === 'MEDIUM') medium++;
      else low++;
      const status = progProgress(topic.slug).status;
      if (status === 'understood') completed++;
      else if (status === 'practising' || status === 'viewed') inProgress++;
    });
  });

  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  animateNumber(els.statTotal, total);
  animateNumber(els.statCompleted, completed);
  animateNumber(els.statInProgress, inProgress);
  animateNumber(els.statProgress, percent, '%');
  if (els.statHigh) animateNumber(els.statHigh, high);
  if (els.statMedium) animateNumber(els.statMedium, medium);
  if (els.statLow) animateNumber(els.statLow, low);
  if (els.navTotalCount) els.navTotalCount.textContent = total;
  renderUnitNav();
}

function renderUnitNav() {
  if (!els.unitNav) return;
  els.unitNav.innerHTML = allUnits.map((unit) => `
    <a class="side-link" href="#unit-${unit.id}"><span>${unit.id}. ${escapeHtml(unit.title)}</span><span class="side-count">${unit.topics.length}</span></a>
  `).join('');
}

function animateNumber(el, target, suffix = '') {
  if (!el) return;
  const start = parseInt(el.textContent) || 0;
  const duration = 600;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// ========================================
// Units Rendering
// ========================================

function renderUnits() {
  let filteredUnits = allUnits;

  if (currentFilter === 'progress') {
    filteredUnits = allUnits.map(unit => ({
      ...unit,
      topics: unit.topics.filter(topic => {
        const status = progProgress(topic.slug).status;
        return status && status !== 'not-started';
      })
    })).filter(unit => unit.topics.length > 0);
  } else if (currentFilter !== 'all') {
    filteredUnits = allUnits.filter(u => u.priority.toLowerCase() === currentFilter);
  }

  if (searchQuery) {
    filteredUnits = filteredUnits.map(unit => ({
      ...unit,
      topics: unit.topics.filter(topic =>
        topic.title.toLowerCase().includes(searchQuery) ||
        topicDesc(topic).toLowerCase().includes(searchQuery) ||
        topic.slug.includes(searchQuery)
      )
    })).filter(unit => unit.topics.length > 0);
  }

  const hasContent = filteredUnits.some(u => u.topics.length > 0);
  els.emptyState.style.display = hasContent ? 'none' : 'block';
  els.unitsGrid.style.display = hasContent ? '' : 'none';

  if (!hasContent) return;

  els.unitsGrid.innerHTML = '';
  filteredUnits.forEach(unit => {
    els.unitsGrid.appendChild(createUnitCard(unit));
  });
}

function createUnitCard(unit) {
  const card = createElement('article', {
    class: 'unit-card',
    id: `unit-${unit.id}`,
    dataset: { unitId: unit.id }
  });

  let understood = 0;
  unit.topics.forEach(topic => {
    if (progProgress(topic.slug).status === 'understood') understood++;
  });

  const total = unit.topics.length;

  card.innerHTML = `
    <header class="unit-card-header">
      <div class="unit-card-title">
        <span class="unit-number">${unit.id}</span>
        <div>
          <h3>${escapeHtml(unit.title)}</h3>
          <div class="unit-subtitle">${escapeHtml(unit.topics.slice(0, 5).map((t) => t.title.split('(')[0].trim()).join(' · '))}</div>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="unit-priority ${unit.priority.toLowerCase()}">${unit.priority}</span>
        <span style="font-size: 0.8rem; color: var(--text-muted);">${understood}/${total} understood</span>
        <button class="expand-toggle" aria-label="Toggle topics" aria-expanded="true">
          <svg class="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>
    </header>
    <div class="unit-topics">
      ${unit.topics.map(topic => createTopicItem(topic, unit.priority)).join('')}
    </div>
  `;

  const toggle = $('.expand-toggle', card);
  toggle.addEventListener('click', () => {
    const isCollapsed = card.classList.toggle('collapsed');
    toggle.setAttribute('aria-expanded', !isCollapsed);
  });

  return card;
}

function createTopicItem(topic, priority = 'LOW') {
  const status = progProgress(topic.slug).status || 'not-started';
  const statusIcons = {
    'not-started': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>',
    'viewed': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    'practising': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    'understood': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  const prio = (priority || 'LOW').toLowerCase();
  return `
    <a href="programming.html?topic=${topic.slug}" class="topic-item prio-${prio}" data-slug="${topic.slug}">
      <div class="topic-status ${status}" title="${status.replace('-', ' ')}">
        ${statusIcons[status] || statusIcons['not-started']}
      </div>
      <div class="topic-info">
        <div class="topic-title">${escapeHtml(topic.title)}</div>
        <div class="topic-desc">${escapeHtml(topicDesc(topic))}</div>
      </div>
      <div class="topic-badges">
        <span class="badge-prio ${prio}">${escapeHtml((priority || 'LOW').toUpperCase())}</span>
        <span class="badge-viz">▶ lesson</span>
      </div>
    </a>
  `;
}

// ========================================
// Search Handling
// ========================================

function handleSearch() {
  if (!searchQuery) {
    els.searchResults.classList.remove('show');
    renderUnits();
    return;
  }

  const q = searchQuery;
  const results = flatTopics.filter(topic =>
    topic.title.toLowerCase().includes(q) ||
    topicDesc(topic).toLowerCase().includes(q) ||
    topic.slug.includes(q) ||
    (topic.unitTitle || '').toLowerCase().includes(q)
  );

  if (results.length === 0) {
    els.searchResults.innerHTML = '<div style="padding: 16px; color: var(--text-muted); text-align: center;">No topics found</div>';
  } else {
    els.searchResults.innerHTML = results.slice(0, 10).map(topic => `
      <div class="search-result-item" role="option" data-slug="${topic.slug}" tabindex="0">
        <div class="search-result-info">
          <div class="search-result-title">${escapeHtml(topic.title)}</div>
          <div class="search-result-desc">${escapeHtml(topicDesc(topic))}</div>
        </div>
        <span class="search-result-unit">Unit ${topic.unitId}</span>
      </div>
    `).join('');

    $$('.search-result-item', els.searchResults).forEach(item => {
      item.addEventListener('click', () => {
        window.location.href = `programming.html?topic=${item.dataset.slug}`;
      });
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.click();
        }
      });
    });
  }

  els.searchResults.classList.add('show');
}

// ========================================
// Initialize
// ========================================

document.addEventListener('DOMContentLoaded', init);

window.DSA = window.DSA || {};
window.DSA.programmingHome = { renderUnits, renderStats };
