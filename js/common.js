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

let cachedVoice = null;

function pickFemaleVoice() {
  if (cachedVoice) return cachedVoice;
  try {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    if (!voices.length) return null;
    // Score voices: soft female + neural "Natural/Online" voices (Edge) sound
    // human like the Deep Dive Kokoro narration; classic SAPI voices sound robotic.
    const femaleHints = ['neerja', 'zira', 'jenny', 'aria', 'samantha', 'veena', 'kavya', 'priya', 'heera', 'karen', 'moira', 'fiona', 'serena', 'allison', 'joanna', 'amy', 'emma', 'ava', 'female', 'susan', 'catherine', 'victoria', 'tessa'];
    const maleHints = ['david', 'daniel', 'alex', 'fred', 'george', 'james', 'rishi', 'henry', 'thomas', 'christopher', 'eric', 'ryan', 'guy', 'brian', 'adam', 'matthew'];
    let best = null;
    let bestScore = -Infinity;
    for (const v of voices) {
      const name = (v.name || '').toLowerCase();
      const lang = (v.lang || '').toLowerCase();
      let score = 0;
      if (femaleHints.some((p) => name.includes(p))) score += 4;
      if (maleHints.some((p) => name.includes(p))) score -= 6;
      if (name.includes('natural') || name.includes('online')) score += 4;
      if (/^en[-_]in/.test(lang)) score += 2;
      else if (/^en/.test(lang)) score += 1;
      if (score > bestScore) { bestScore = score; best = v; }
    }
    cachedVoice = best;
    return cachedVoice;
  } catch { return null; }
}

try {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => { cachedVoice = null; };
  }
} catch {}

function speakText(text, rateOverride, onDone) {
  try {
    if (!('speechSynthesis' in window)) return false;
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
    const clean = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 1600);
    if (!clean) return false;
    const rate = rateOverride > 0 ? rateOverride : 1.07; // tutor pace (+0.25 faster than the old 0.82 crawl)
    const voice = pickFemaleVoice();
    // Queue sentence by sentence: one idea per utterance, natural pauses
    // between sentences, and short chunks avoid the long-utterance cutoff.
    // Very long sentences also split at commas so the voice breathes naturally.
    let chunks = (clean.match(/[^.!?]+[.!?]+["']?\s*|[^.!?]+$/g) || [clean]).map((c) => c.trim()).filter(Boolean);
    chunks = chunks.flatMap((c) => (c.length > 130
      ? c.split(/,\s+/).map((p, i, a) => p.trim() + (i < a.length - 1 ? ',' : '')).filter(Boolean)
      : [c]));
    if (!chunks.length) return false;
    // onDone fires when the LAST chunk finishes (or errors) — callers use it
    // to advance playback only after the explanation has completely ended.
    let doneFired = false;
    const finish = () => {
      if (doneFired) return;
      doneFired = true;
      try { if (onDone) onDone(); } catch {}
    };
    chunks.forEach((t, idx) => {
      const u = new SpeechSynthesisUtterance(t);
      u.rate = rate;
      u.pitch = 1.02; // near-natural pitch (1.1 sounded chipmunk/robotic)
      if (voice) { u.voice = voice; u.lang = voice.lang; }
      if (idx === chunks.length - 1) { u.onend = finish; u.onerror = finish; }
      window.speechSynthesis.speak(u);
    });
    return true;
  } catch { return false; }
}

function isSpeechActive() {
  try {
    const s = window.speechSynthesis;
    return !!(s && (s.speaking || s.pending));
  } catch { return false; }
}

// Speech rate follows the player's speed slider, within a calm tutor range.
function speechRateForSpeed(speed) {
  const s = Math.max(0.5, Math.min(1.5, Number(speed) || 1));
  return Math.max(0.9, Math.min(1.45, Math.round(1.07 * s * 100) / 100));
}

// Rough spoken duration of a narration, used to hold each step while it speaks
// (Code Trace scene timing: visuals wait for the voice, not the other way).
function estimateSpeechMs(text, rate) {
  const r = rate > 0 ? rate : 1.07;
  const str = String(text || '');
  const words = str.trim().split(/\s+/).filter(Boolean).length;
  const sentences = (str.match(/[.!?]+/g) || []).length;
  return Math.round(words * (60000 / (150 * r)) + sentences * 180);
}

// Tutor narration for one step, Code Trace style: the voice explains in simple
// teacher language what this part of the code DOES and WHY (action -> reason ->
// what changed -> new output). It never reads the code line aloud — the syntax
// is on screen in the highlighted line. One idea per sentence, operators spoken
// in words, no "watch the boxes" filler, no whole-array dumps.
function spokenClean(text) {
  return String(text || '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/!==/g, ' is not strictly equal to ')
    .replace(/===/g, ' is strictly equal to ')
    .replace(/==/g, ' is equal to ')
    .replace(/!=/g, ' is not equal to ')
    .replace(/<=/g, ' is less than or equal to ')
    .replace(/>=/g, ' is greater than or equal to ')
    .replace(/&&/g, ' and ')
    .replace(/\|\|/g, ' or ')
    .replace(/->/g, ' gives ')
    .replace(/=>/g, ' gives ')
    .replace(/\+=/g, ' plus equals ')
    .replace(/-=/g, ' minus equals ')
    .replace(/\*=/g, ' times equals ')
    .replace(/\s\*\s/g, ' times ')
    .replace(/\+\+/g, ' increment ')
    .replace(/--/g, ' decrement ')
    .replace(/\s%\s/g, ' modulo ')
    .replace(/</g, ' is less than ')
    .replace(/>/g, ' is greater than ')
    .replace(/_/g, ' ')
    .replace(/\.\.\./g, ' and more ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?])/g, '$1')
    .trim();
}

function splitSentences(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const parts = clean.match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g) || [clean];
  return parts.map((s) => s.trim()).filter(Boolean);
}

function spokenValue(v) {
  if (v === null) return 'null';
  if (v === undefined) return '';
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'string') return v.length > 40 ? v.slice(0, 40) : v;
  if (Array.isArray(v)) {
    if (!v.length) return 'an empty list';
    if (v.length <= 6) return '[' + v.map((x) => spokenValue(x)).join(', ') + ']';
    return 'a list starting with ' + v.slice(0, 3).map((x) => spokenValue(x)).join(', ');
  }
  return '';
}

function narrationForStep(step, prevStep) {
  if (!step) return '';
  const items = []; // {s, pri} — pri: 4=core (code/action/output), 3=why, 2=state, 1=intro/data filler; lowest pri trims first
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const push = (raw, pri) => {
    let s = spokenClean(raw);
    if (!s) return;
    if (s.length > 240) {
      const cut = s.slice(0, 240);
      s = (cut.slice(0, cut.lastIndexOf(' ')) || cut).trim();
    }
    if (!/[.!?]$/.test(s)) s += '.';
    const key = norm(s);
    if (key.length < 3) return;
    if (items.some((it) => norm(it.s) === key)) return;
    const p = (pri === false || pri === undefined) ? 4 : (pri === true ? 2 : pri);
    items.push({ s, pri: p });
  };

  // 1) Opening beat (first step only)
  if (!prevStep) {
    const d0 = step.data;
    if (d0 && Array.isArray(d0.array) && d0.array.length) {
      push("Alright, let's trace this together. We start with " + (d0.varName || 'the array') + ' holding [' + d0.array.slice(0, 8).map((v) => spokenValue(v)).join(', ') + (d0.array.length > 8 ? ', and more' : '') + ']', 1);
    } else {
      push("Alright, let's trace this together, step by step.", 1);
    }
  }

  // Note: we never read the code line aloud — the voice explains what this
  // part of the code DOES (action + why below), in simple teacher language,
  // while the highlighted line on screen shows the syntax.

  // 2) Action — the step's own message, spoken as a conversation: at a
  // comparison we ask you to guess first and the message answers; openers
  // rotate by step so it does not sound like a video reading steps aloud.
  const msgRaw = String(step.message || '').replace(/\s+/g, ' ').trim()
    .replace(/^(line \d+ executed|executing line \d+|step \d+)[:\s-]*/i, '');
  const msgSent = splitSentences(msgRaw);
  const stepType = String(step.messageType || '').toLowerCase();
  const stepHl = Array.isArray(step.highlights) ? step.highlights : [];
  const isCompare = stepType === 'comparison' || stepHl.includes('comparison') || /^compar/i.test(msgRaw);
  const isSuccess = stepType === 'success' || stepHl.includes('found') || stepHl.includes('complete');
  if (isCompare) push('Can you guess which one should come first?', 3);
  if (msgSent.length) {
    const sentences = msgSent.slice(0, 2);
    const lowerFirst = (s) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
    if (isSuccess && !/^nice/i.test(sentences[0])) {
      sentences[0] = 'Nice — ' + lowerFirst(sentences[0]);
    } else if (!isCompare) {
      const openers = ['', 'Okay, ', 'Next, ', 'Here, '];
      const opener = openers[(Number(step.stepHighlight) || 0) % openers.length];
      if (opener) sentences[0] = opener + lowerFirst(sentences[0]);
    }
    sentences.forEach((s) => push(s, false));
  } else {
    if (isCompare) push("Let's see — the code compares the highlighted values.", false);
    else if (stepType === 'swap' || stepHl.includes('swap') || stepHl.includes('swapping')) push('See? Now we swap those values.', false);
    else if (isSuccess) push('Nice — we found what we were looking for.', false);
    else if (stepType === 'info') push('Okay, now we do the next small job.', false);
  }

  // 4) Why — first description sentence only (the panel shows the rest)
  const descSent = splitSentences(String(step.description || '').replace(/\s+/g, ' ').trim());
  if (descSent.length) {
    const first = spokenClean(descSent[0]);
    const firstKey = norm(first);
    const already = items.some((it) => {
      const k = norm(it.s);
      return k && firstKey && (firstKey.startsWith(k.slice(0, 40)) || k.startsWith(firstKey.slice(0, 40)));
    });
    // Keyword-teaching sentences stay on screen (Step Logic panel, code-part
    // keyword note) — the voice does not spend time defining keywords.
    const explainsKeyword = /(means|keyword|syntax|is written|is called|denoted|refers to|stands for)/i.test(first);
    if (!already && !explainsKeyword && first.length >= 18) {
      let whyText = descSent[0];
      if (/^(Swapping|Comparing|Using|Taking|Adding|Checking|Removing|Returning|Finding|Moving|Storing|Keeping|Updating|Overloading)\b/.test(whyText)) {
        whyText = 'Because ' + whyText.charAt(0).toLowerCase() + whyText.slice(1);
      }
      push(whyText, 3);
    }
  }

  // 5) State — variables that changed in this step, in words
  if (prevStep) {
    const prevVars = prevStep.variables || {};
    const vars = step.variables || {};
    const changed = Array.isArray(step.varHighlight) && step.varHighlight.length
      ? step.varHighlight.slice()
      : Object.keys(vars).filter((k) => JSON.stringify(vars[k]) !== JSON.stringify(prevVars[k]));
    const actionText = items.map((it) => it.s).join(' ').toLowerCase();
    const clauses = [];
    for (const name of changed) {
      if (clauses.length >= 3) break;
      const low = String(name).toLowerCase();
      if (actionText.includes(low + ' =') || actionText.includes(low + ' is ')) continue;
      const shown = spokenValue(vars[name]);
      if (!shown) continue;
      clauses.push(name + ' is ' + shown);
    }
    if (clauses.length) push('Now ' + clauses.join(', and '), 2);
  }

  // 6) Data positions that changed (only the changed spots, never a full dump)
  const d = step.data;
  const pd = prevStep && prevStep.data;
  if (prevStep && d && pd && Array.isArray(d.array) && Array.isArray(pd.array) && (d.varName || '') === (pd.varName || '')) {
    const changedVars = Array.isArray(step.varHighlight) ? step.varHighlight : [];
    if (!(d.varName && changedVars.includes(d.varName))) {
      const idx = [];
      d.array.forEach((v, i) => { if (JSON.stringify(v) !== JSON.stringify(pd.array[i])) idx.push(i); });
      const name = d.varName || 'The array';
      if (idx.length === 1) push(name + ' at position ' + idx[0] + ' becomes ' + spokenValue(d.array[idx[0]]), 1);
      else if (idx.length === 2) push(name + ' at positions ' + idx[0] + ' and ' + idx[1] + ' change values', 1);
      else if (idx.length > 2) push('Several positions in ' + name + ' change in this step', 1);
    }
  }

  // 7) New output lines — spoken verbatim, exactly when they appear
  if (step.output) {
    const accLines = String(step._accOutput || step.output).split('\n').filter(Boolean);
    const idxs = Array.isArray(step._accHighlight) ? step._accHighlight : [];
    idxs.slice(0, 2).forEach((i) => {
      const line = accLines[i];
      if (line) push('And it prints: ' + line, false);
    });
  }

  // Keep it tutor-sized past ~48 words: trim lowest-priority sentences first
  // (data filler, then intro, then state) — why/code/action/output survive.
  const wordCount = () => items.reduce((n, it) => n + it.s.split(/\s+/).filter(Boolean).length, 0);
  while (wordCount() > 48) {
    let worst = -1;
    items.forEach((it, i) => {
      if (it.pri >= 4) return;
      if (worst < 0 || it.pri < items[worst].pri || (it.pri === items[worst].pri && it.s.length > items[worst].s.length)) worst = i;
    });
    if (worst < 0) break;
    items.splice(worst, 1);
  }
  return items.map((it) => it.s).join(' ');
}

function stopSpeaking() {
  try { window.speechSynthesis?.cancel(); } catch {}
}

// ========================================
// Print theme (white / dark PDF) — select + print button wiring
// ========================================

function wirePrintControls(selectEl, btnEl) {
  if (!selectEl || !btnEl) return;
  try {
    const saved = localStorage.getItem('dsa_print_theme');
    if (saved) selectEl.value = saved;
    else selectEl.value = document.documentElement.dataset.theme === 'light' ? 'white' : 'dark';
  } catch {}
  selectEl.addEventListener('change', () => {
    try { localStorage.setItem('dsa_print_theme', selectEl.value); } catch {}
  });
  btnEl.addEventListener('click', () => {
    document.documentElement.classList.toggle('print-dark', selectEl.value === 'dark');
    window.print();
  });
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
  toggleTheme, speakText, stopSpeaking, isSpeechActive, pickFemaleVoice, narrationForStep, estimateSpeechMs, speechRateForSpeed, wirePrintControls,
  EventEmitter
};

export { $, $$, createElement, html, getUrlParam, setUrlParam, storage,
  formatNumber, formatArray, formatValue, formatTime,
  getPointerColor, getPointerLabel, animate, stagger,
  debounce, throttle, highlightCode, escapeHtml, makePanelMovable, toggleTheme, speakText, stopSpeaking, isSpeechActive, pickFemaleVoice, narrationForStep, estimateSpeechMs, speechRateForSpeed, wirePrintControls, EventEmitter };