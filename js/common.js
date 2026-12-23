/**
 * DSA Learning Website - Common Utilities
 * Shared functions used across all pages
 */

// ========================================
// DOM Utilities
// ========================================

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function createElement(tag, attributes = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attributes).forEach(([key, value]) => {
    if (key === 'class') el.className = value;
    else if (key === 'style') Object.assign(el.style, value);
    else if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === 'dataset') Object.entries(value).forEach(([k, v]) => el.dataset[k] = v);
    else el.setAttribute(key, value);
  });
  children.forEach(child => {
    if (typeof child === 'string') el.appendChild(document.createTextNode(child));
    else if (child instanceof Node) el.appendChild(child);
  });
  return el;
}

function html(template, ...values) {
  const div = document.createElement('div');
  div.innerHTML = template.reduce((acc, str, i) => acc + str + (values[i] ?? ''), '').trim();
  return div.firstElementChild;
}

// ========================================
// URL & Routing
// ========================================

function getUrlParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function setUrlParam(name, value) {
  const url = new URL(window.location);
  if (value) url.searchParams.set(name, value);
  else url.searchParams.delete(name);
  window.history.replaceState({}, '', url);
}

// ========================================
// Storage
// ========================================

const storage = {
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(`dsa_${key}`);
      return item ? JSON.parse(item) : defaultValue;
    } catch { return defaultValue; }
  },
  set(key, value) {
    try { localStorage.setItem(`dsa_${key}`, JSON.stringify(value)); } catch {}
  },
  remove(key) { localStorage.removeItem(`dsa_${key}`); }
};

// ========================================
// Formatters
// ========================================

function formatNumber(num) {
  if (num === null || num === undefined) return '—';
  if (typeof num === 'number' && !Number.isInteger(num)) return num.toFixed(2);
  return String(num);
}

function formatArray(arr, maxItems = 20) {
  if (!Array.isArray(arr)) return String(arr);
  if (arr.length > maxItems) {
    return `[${arr.slice(0, maxItems).map(formatValue).join(', ')}, ... +${arr.length - maxItems} more]`;
  }
  return `[${arr.map(formatValue).join(', ')}]`;
}

function formatValue(val) {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (Array.isArray(val)) return formatArray(val);
  if (typeof val === 'object') return JSON.stringify(val);
  if (typeof val === 'string') return `"${val}"`;
  return String(val);
}

function formatTime(ms) {
  if (ms < 1000) return `${ms.toFixed(1)} ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(2)} s`;
  return `${(ms / 60000).toFixed(1)} min`;
}

// ========================================
// Color Utilities
// ========================================

const POINTER_COLORS = [
  '#a855f7', // purple
  '#f97316', // orange
  '#06b6d4', // cyan
  '#eab308', // yellow
  '#ec4899', // pink
  '#22c55e', // green
];

function getPointerColor(index) {
  return POINTER_COLORS[index % POINTER_COLORS.length];
}

function getPointerLabel(index) {
  const labels = ['i', 'j', 'k', 'l', 'm', 'n'];
  return labels[index] || `ptr${index + 1}`;
}

// ========================================
// Animation Helpers
// ========================================

function animate(element, keyframes, options = {}) {
  return element.animate(keyframes, {
    duration: 300,
    easing: 'ease-out',
    fill: 'forwards',
    ...options
  });
}

function stagger(elements, baseDelay = 50) {
  elements.forEach((el, i) => {
    el.style.animationDelay = `${i * baseDelay}ms`;
  });
}

// ========================================
// Debounce / Throttle
// ========================================

function debounce(fn, delay = 250) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit = 100) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ========================================
// Code Highlighting (Lightweight)
// ========================================

const JS_KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
  'do', 'switch', 'case', 'default', 'break', 'continue', 'try', 'catch',
  'finally', 'throw', 'new', 'this', 'class', 'extends', 'super', 'import',
  'export', 'from', 'as', 'async', 'await', 'yield', 'delete', 'typeof',
  'instanceof', 'in', 'of', 'void', 'debugger', 'with', 'default'
]);

const JAVA_KEYWORDS = new Set([
  'public', 'private', 'protected', 'static', 'final', 'void', 'int', 'long',
  'short', 'byte', 'char', 'boolean', 'float', 'double', 'class', 'interface',
  'extends', 'implements', 'new', 'return', 'if', 'else', 'for', 'while', 'do',
  'switch', 'case', 'default', 'break', 'continue', 'try', 'catch', 'finally',
  'throw', 'throws', 'this', 'super', 'import', 'package', 'abstract', 'synchronized',
  'volatile', 'transient', 'native', 'strictfp', 'assert', 'enum', 'instanceof'
]);

const PYTHON_KEYWORDS = new Set([
  'def', 'class', 'if', 'elif', 'else', 'for', 'while', 'break', 'continue',
  'return', 'yield', 'import', 'from', 'as', 'with', 'as', 'try', 'except',
  'finally', 'raise', 'assert', 'lambda', 'global', 'nonlocal', 'del', 'pass',
  'and', 'or', 'not', 'in', 'is', 'None', 'True', 'False', 'async', 'await'
]);

const COMMON_TYPES = new Set([
  'String', 'Integer', 'Boolean', 'Array', 'List', 'Map', 'Set', 'Object',
  'int', 'long', 'short', 'byte', 'char', 'boolean', 'float', 'double',
  'void', 'ListNode', 'TreeNode', 'Node', 'Graph'
]);

function highlightCode(code, language = 'java') {
  const keywords = language === 'python' ? PYTHON_KEYWORDS : 
                   language === 'javascript' ? JS_KEYWORDS : JAVA_KEYWORDS;
  
  const lines = code.split('\n');
  return lines.map(line => {
    let highlighted = line;
    let inString = false;
    let stringChar = '';
    const parts = [];
    let lastIndex = 0;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      const next = line[i + 1];
      
      if (!inString && (char === '"' || char === "'" || char === '`')) {
        inString = true;
        stringChar = char;
      } else if (inString && char === stringChar && line[i - 1] !== '\\') {
        inString = false;
      }
      
      if (!inString) {
        // Comments
        if (char === '/' && next === '/') {
          parts.push({ type: 'comment', text: line.slice(i) });
          break;
        }
        if (char === '#') {
          parts.push({ type: 'comment', text: line.slice(i) });
          break;
        }
      }
    }
    
    // Simple tokenization for highlighting
    if (parts.length === 0) {
      // Split by word boundaries, keep delimiters
      const tokens = line.match(/(\w+|[^\w\s]|\s+)/g) || [];
      return tokens.map(token => {
        if (/^\s+$/.test(token)) return `<span class="code-whitespace">${escapeHtml(token)}</span>`;
        if (keywords.has(token)) return `<span class="code-keyword">${escapeHtml(token)}</span>`;
        if (COMMON_TYPES.has(token)) return `<span class="code-type">${escapeHtml(token)}</span>`;
        if (/^\d+(\.\d+)?$/.test(token)) return `<span class="code-number">${escapeHtml(token)}</span>`;
        if (/^["'`]/.test(token)) return `<span class="code-string">${escapeHtml(token)}</span>`;
        if (/^[A-Z][a-zA-Z0-9]*$/.test(token) && token !== token.toUpperCase()) return `<span class="code-function">${escapeHtml(token)}</span>`;
        if (/^[{}()\[\];,.]/.test(token)) return `<span class="code-punctuation">${escapeHtml(token)}</span>`;
        if (/^[=+\-*/%<>!&|^~?:]/.test(token)) return `<span class="code-operator">${escapeHtml(token)}</span>`;
        return `<span class="code-variable">${escapeHtml(token)}</span>`;
      }).join('');
    }
    
    return `<span class="code-comment">${escapeHtml(line)}</span>`;
  }).map((highlightedLine, idx) => {
    // Wrap each line so the player can highlight the current line (like the reference site)
    const safe = highlightedLine === '' ? '&nbsp;' : highlightedLine;
    return `<div class="code-line"><span class="line-num">${idx + 1}</span><span class="line-code">${safe}</span></div>`;
  }).join('');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ========================================
// Event Emitter (Simple)
// ========================================

class EventEmitter {
  constructor() {
    this.events = new Map();
  }
  
  on(event, listener) {
    if (!this.events.has(event)) this.events.set(event, new Set());
    this.events.get(event).add(listener);
    return () => this.off(event, listener);
  }
  
  off(event, listener) {
    this.events.get(event)?.delete(listener);
  }
  
  emit(event, ...args) {
    this.events.get(event)?.forEach(listener => {
      try { listener(...args); } catch (e) { console.error(e); }
    });
  }
  
  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener(...args);
    };
    this.on(event, wrapper);
  }
}

// ========================================
// Movable / Resizable Panels (shared: DSA lesson + Programming)
// Same method everywhere: drag the header to move the panel anywhere,
// drag the bottom-right corner grip to resize it, and restore the original
// place/size with the corner ↺ button (or double-click header/grip).
// ========================================

function makePanelMovable(panel) {
  if (!panel || panel.dataset.movable) return null;
  panel.dataset.movable = '1';
  panel.classList.add('movable-panel');
  const header = panel.querySelector('.panel-header');
  const body = panel.querySelector('.panel-body');
  const editor = panel.querySelector('.code-editor');
  const codeBody = panel.querySelector('.code-body-scroll');

  let grip = panel.querySelector('.panel-resize-grip') || panel.querySelector('#codeResizeGrip');
  if (!grip) {
    grip = document.createElement('div');
    grip.className = 'panel-resize-grip';
    grip.title = 'Drag to resize';
    panel.appendChild(grip);
  }

  const resetPanel = () => {
    panel.classList.remove('panel-floating', 'panel-resized', 'code-floating', 'code-resized');
    ['position', 'left', 'top', 'width', 'height', 'zIndex'].forEach((p) => { panel.style[p] = ''; });
    if (body) { body.style.height = ''; body.style.maxHeight = ''; }
    if (codeBody) { codeBody.style.height = ''; codeBody.style.maxHeight = ''; }
    if (editor) { editor.style.height = ''; editor.style.maxHeight = ''; }
  };

  // Corner restore button ("transfer back to original place")
  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'panel-reset-btn';
  resetBtn.title = 'Restore original place & size';
  resetBtn.setAttribute('aria-label', 'Restore panel to original place and size');
  resetBtn.textContent = '↺';
  resetBtn.addEventListener('click', (e) => { e.stopPropagation(); resetPanel(); });
  panel.appendChild(resetBtn);
  panel.classList.add('has-reset-btn');

  if (header) {
    header.addEventListener('dblclick', (e) => {
      if (e.target.closest('button, select, input, a')) return;
      resetPanel();
    });
    header.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, select, input, a')) return;
      if (e.button && e.button !== 0) return;
      const rect = panel.getBoundingClientRect();
      const startX = e.clientX, startY = e.clientY, startL = rect.left, startT = rect.top;
      let moved = false;
      const onMove = (ev) => {
        const dx = ev.clientX - startX, dy = ev.clientY - startY;
        if (!moved && Math.hypot(dx, dy) < 4) return;
        if (!moved) {
          moved = true;
          panel.classList.add('panel-floating');
          panel.style.left = `${startL}px`;
          panel.style.top = `${startT}px`;
          panel.style.width = `${rect.width}px`;
          panel.style.height = `${rect.height}px`;
        }
        panel.style.left = `${Math.min(Math.max(startL + dx, -rect.width + 80), window.innerWidth - 60)}px`;
        panel.style.top = `${Math.min(Math.max(startT + dy, 0), window.innerHeight - 50)}px`;
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  }

  grip.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = panel.getBoundingClientRect();
    const startX = e.clientX, startY = e.clientY;
    const onMove = (ev) => {
      const w = Math.max(260, rect.width + (ev.clientX - startX));
      const h = Math.max(160, rect.height + (ev.clientY - startY));
      panel.classList.add('panel-resized');
      panel.style.width = `${w}px`;
      panel.style.height = `${h}px`;
      if (body) body.style.maxHeight = 'none';
      if (codeBody && header) {
        codeBody.style.maxHeight = 'none';
        codeBody.style.height = `${Math.max(80, h - header.offsetHeight)}px`;
      }
      if (editor) { editor.style.height = '100%'; editor.style.maxHeight = 'none'; }
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });
  grip.addEventListener('dblclick', (e) => { e.stopPropagation(); resetPanel(); });

  return resetPanel;
}

// ========================================
// Theme (light/dark) — auto-applied on load, #themeToggle button wired anywhere
// ========================================

try {
  const savedTheme = localStorage.getItem('dsa_theme');
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
} catch {}

function toggleTheme() {
  const cur = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = cur;
  try { localStorage.setItem('dsa_theme', cur); } catch {}
  return cur;
}

document.addEventListener('DOMContentLoaded', () => {
  // common.js can be loaded twice on a page (versioned + unversioned URLs via
  // player.js) — wire the toggle only once or a click would toggle twice.
  if (window.__dsaThemeWired) return;
  window.__dsaThemeWired = true;
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
});

// ========================================
// Read-aloud tutor (browser speech synthesis, free, no server)
// ========================================

function speakText(text) {
  try {
    if (!('speechSynthesis' in window)) return false;
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      return false;
    }
    const clean = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 1200);
    if (!clean) return false;
    const u = new SpeechSynthesisUtterance(clean);
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
    return true;
  } catch { return false; }
}

function stopSpeaking() {
  try { window.speechSynthesis?.cancel(); } catch {}
}

// ========================================
// Export
// ========================================

window.DSA = window.DSA || {};
window.DSA.utils = {
  $, $$, createElement, html,
  getUrlParam, setUrlParam,
  storage,
  formatNumber, formatArray, formatValue, formatTime,
  getPointerColor, getPointerLabel,
  animate, stagger,
  debounce, throttle,
  highlightCode, escapeHtml,
  makePanelMovable,
  toggleTheme, speakText, stopSpeaking,
  EventEmitter
};

export { $, $$, createElement, html, getUrlParam, setUrlParam, storage,
  formatNumber, formatArray, formatValue, formatTime,
  getPointerColor, getPointerLabel, animate, stagger,
  debounce, throttle, highlightCode, escapeHtml, makePanelMovable, toggleTheme, speakText, stopSpeaking, EventEmitter };