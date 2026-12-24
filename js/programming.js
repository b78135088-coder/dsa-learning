/**
 * Programming section — same layout + player method as DSA lessons.
 * Each lesson: Problem (simple-words box + core) -> player -> Approach ->
 * stage visualization -> Message/Output -> Variables/Step Logic -> right rail
 * Code (Java/Python/C++, movable/resizable) / Lesson Steps / Complexity / Why.
 * Steps come from PROGRAMMING_STEPS (js/programming-steps.js).
 */
import { AnimationPlayer } from './player.js?v=20241223_21';
import { $, $$, highlightCode, escapeHtml, makePanelMovable, getPointerColor, speakText, stopSpeaking, isSpeechActive, storage, narrationForStep, speechRateForSpeed, wirePrintControls } from './common.js?v=20241223_11';
import { PROGRAMMING_UNITS, PROGRAMMING_COMPLEXITY } from './programming-data.js?v=20241223_4';
import { PROGRAMMING_STEPS } from './programming-steps.js?v=20241223_1';
import { PROGRAMMING_CODE_PARTS } from './programming-parts.js?v=20241223_1';
import { PROGRAMMING_PART_STEPS } from './programming-part-steps.js?v=20241223_1';
import { PROGRAMMING_PRACTICE } from './leetcode-data.js?v=20241223_1';

let els = {};
let currentLang = 'java';
let currentSlug = null;
let currentCodePart = 'final'; // 0..n-1 = learn-in-parts stage, 'final' = complete lesson code
let player = null;
let allVarNames = [];
let voiceOn = (() => { try { return localStorage.getItem('dsa_voice') !== 'off'; } catch { return true; } })();

const flat = [];
PROGRAMMING_UNITS.forEach((unit) => {
  unit.topics.forEach((lesson) => flat.push({ unit, lesson, index: flat.length }));
});

function progProgress() {
  try { return storage.get('programming_progress', {}) || {}; } catch { return {}; }
}

function refreshUnderstoodButton() {
  const btn = els.markUnderstoodBtn;
  if (!btn || !currentSlug) return;
  const p = progProgress();
  const understood = !!(p[currentSlug] && p[currentSlug].status === 'understood');
  btn.textContent = understood ? '✓ Understood (click to undo)' : '✓ I understood this';
}

function entryBySlug(slug) {
  return flat.find((f) => f.lesson.slug === slug) || flat[0];
}

function formatValue(val) {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (Array.isArray(val)) return '[' + val.join(', ') + ']';
  if (typeof val === 'object') return JSON.stringify(val);
  if (typeof val === 'string') return '"' + val + '"';
  return String(val);
}

// ---------------------------------------------------------------------------
// Steps for the player
// ---------------------------------------------------------------------------
function convertRawSteps(list) {
  let prev = {};
  return list.map((s) => {
    // Part steps use compact tuples [msg, why, outputSoFar, vars?, data?];
    // final-code steps use objects {vars, data, msg, why, out}.
    const raw = Array.isArray(s)
      ? { msg: s[0], why: s[1], out: s[2], vars: s[3] || {}, data: s[4] || null }
      : s;
    const vars = raw.vars || {};
    const changed = Object.keys(vars).filter((k) => JSON.stringify(vars[k]) !== JSON.stringify(prev[k]));
    prev = vars;
    return {
      variables: vars,
      varHighlight: changed,
      data: raw.data || null,
      message: raw.msg || '',
      description: raw.why || '',
      messageType: 'info',
      output: raw.out || '',
      codeHighlight: [],
    };
  });
}

function stepsForLesson(lesson) {
  // A selected learn-in-part traces THAT part's own steps/output/voice.
  if (currentCodePart !== 'final') {
    const partList = PROGRAMMING_PART_STEPS[lesson.slug] && PROGRAMMING_PART_STEPS[lesson.slug][currentCodePart];
    if (partList && partList.length) return convertRawSteps(partList);
  }
  const raw = PROGRAMMING_STEPS[lesson.slug];
  let list = null;
  if (raw && raw.length) {
    list = raw;
  } else {
    // Fallback: one step per key point (keeps every lesson playable).
    list = (lesson.points || ['Overview']).map((p, i) => ({
      vars: { point: i + 1 },
      data: null,
      msg: p,
      why: lesson.core || '',
      out: '',
    }));
  }
  return convertRawSteps(list);
}

function rebuildPlayerSteps() {
  if (!player) return;
  const entry = entryBySlug(currentSlug);
  const steps = stepsForLesson(entry.lesson);
  allVarNames = [];
  steps.forEach((s) => {
    Object.keys(s.variables || {}).forEach((k) => { if (!allVarNames.includes(k)) allVarNames.push(k); });
  });
  player.loadSteps(steps);
}

// ---------------------------------------------------------------------------
// Renderers (mirroring DSA lesson panels)
// ---------------------------------------------------------------------------
function renderStage(step, currentStep) {
  const el = els.stageCanvas;
  if (!el) return;
  const data = step && step.data;
  if (!data) {
    el.innerHTML = '<div class="stage-placeholder"><p>' + escapeHtml(step ? step.message : '') + '</p></div>';
    return;
  }
  if (data.type === 'array') {
    const prevStep = player && currentStep > 0 ? player.steps[currentStep - 1] : null;
    const prevArr = prevStep && prevStep.data && prevStep.data.type === 'array' && prevStep.data.varName === data.varName ? prevStep.data.array : null;
    let html = '<div class="mc-boxes"><div class="mc-boxes-label">' + escapeHtml(data.varName) + ' = [' + data.array.map(formatValue).join(', ') + ']</div>';
    data.array.forEach((v, i) => {
      const changed = prevArr && JSON.stringify(prevArr[i]) !== JSON.stringify(v);
      html += '<div class="mc-box' + (changed ? ' mc-changed' : '') + '"><span class="mc-idx">[' + i + ']</span><span class="mc-val">' + escapeHtml(formatValue(v)) + '</span></div>';
    });
    html += '</div>';
    el.innerHTML = html;
    return;
  }
  if (data.type === 'map') {
    let html = '<div class="mc-boxes"><div class="mc-boxes-label">' + escapeHtml(data.varName) + '</div>';
    (data.entries || []).forEach(([k, v]) => {
      html += '<span class="mc-entry"><b>' + escapeHtml(String(k)) + '</b> → ' + escapeHtml(fmtShort(v)) + '</span>';
    });
    html += '</div>';
    el.innerHTML = html;
    return;
  }
  if (data.type === 'boxes') {
    let html = '<div class="mc-boxes"><div class="mc-boxes-label">' + escapeHtml(data.varName || '') + '</div>';
    (data.items || []).forEach(([label, val], i) => {
      html += '<div class="mc-box" style="--chip:' + getPointerColor(i % 6) + '"><span class="mc-idx">' + escapeHtml(label) + '</span><span class="mc-val">' + escapeHtml(String(val)) + '</span></div>';
    });
    html += '</div>';
    el.innerHTML = html;
    return;
  }
  el.innerHTML = '<div class="stage-placeholder"><p>' + escapeHtml(step.message || '') + '</p></div>';
}

function fmtShort(v) {
  const s = formatValue(v);
  return s.length > 40 ? s.slice(0, 40) + '…' : s;
}

function renderCalc(step) {
  if (!els.calcBar) return;
  const data = step && step.data;
  const changed = (step && step.varHighlight) || [];
  if (data && data.type === 'array') {
    let html = '<span class="calc-chip" style="--chip:var(--primary)"><small>' + escapeHtml(data.varName) + '</small><b>[' + data.array.map(fmtShort).join(', ') + ']</b></span>';
    changed.filter((k) => k !== data.varName).slice(0, 2).forEach((k) => {
      html += '<span class="calc-op">·</span><span class="calc-chip" style="--chip:var(--success)"><small>' + escapeHtml(k) + '</small><b>' + escapeHtml(fmtShort(step.variables[k])) + '</b></span>';
    });
    els.calcBar.innerHTML = html;
    return;
  }
  if (changed.length && step.variables) {
    els.calcBar.innerHTML = changed.slice(0, 4).map((k) =>
      '<span class="calc-chip" style="--chip:var(--primary)"><small>' + escapeHtml(k) + '</small><b>' + escapeHtml(fmtShort(step.variables[k])) + '</b></span>'
    ).join('<span class="calc-op">·</span>');
    return;
  }
  els.calcBar.innerHTML = '<span class="calc-note">' + escapeHtml((step && step.message) || '') + '</span>';
}

function renderStages(step, currentStep, totalSteps) {
  if (!els.stageTracker) return;
  const stages = ['Start', 'Process', 'Done'];
  const cur = totalSteps <= 1 || currentStep >= totalSteps - 1 ? 2 : currentStep === 0 ? 0 : 1;
  els.stageTracker.innerHTML = stages.map((s, i) => {
    const cls = i === cur ? 'stage-chip active' : (i < cur ? 'stage-chip done' : 'stage-chip');
    const icon = i < cur ? '✓' : (i + 1);
    return (i ? '<span class="stage-sep">›</span>' : '') + '<span class="' + cls + '">' + icon + ' ' + escapeHtml(s) + '</span>';
  }).join('');
  if (els.phaseChip) els.phaseChip.textContent = 'Stage: ' + stages[cur];
}

function renderMessage(step) {
  if (!els.messageBody || !step) return;
  els.messageBody.innerHTML =
    '<div class="message-item"><div class="message-icon info">i</div><div class="message-content">' +
    '<div class="message-main">' + escapeHtml(step.message || '') + '</div>' +
    (step.description ? '<div class="message-detail">' + escapeHtml(step.description) + '</div>' : '') +
    '</div></div>';
}

function renderVariables(step) {
  const vars = (step && step.variables) || {};
  const highlight = (step && step.varHighlight) || [];
  const names = allVarNames.length ? allVarNames.slice() : Object.keys(vars);
  Object.keys(vars).forEach((k) => { if (!names.includes(k)) names.push(k); });
  if (!names.length) {
    els.variablesBody.innerHTML = '<div class="stage-placeholder" style="min-height: 100px;"><p>No variables yet in this lesson</p></div>';
    els.varCount.textContent = '0';
    return;
  }
  els.varCount.textContent = String(names.length);
  els.variablesBody.innerHTML = names.map((name) => {
    const has = vars[name] !== undefined;
    const value = vars[name];
    const isHi = has && highlight.includes(name);
    let valClass = 'var-value';
    if (has && Array.isArray(value)) valClass += ' array';
    else if (has && typeof value === 'number') valClass += ' number';
    else if (has && typeof value === 'string') valClass += ' string';
    if (isHi) valClass += ' highlighted';
    return '<div class="variable-card' + (isHi ? ' highlighted' : '') + '"><div class="var-name">' + escapeHtml(name) +
      (isHi ? ' <span class="change-badge">changed</span>' : '') + '</div><div class="' + valClass + '">' +
      escapeHtml(has ? formatValue(value) : '—') + '</div></div>';
  }).join('');
}

function renderOutput(output, highlight = [], opts = {}) {
  if (!output) {
    els.outputBody.innerHTML = '<div class="stage-placeholder"><p>No output yet — output appears here as the lesson steps run</p></div>';
    return;
  }
  const lines = String(output).split('\n').filter((l) => l.trim());
  let html = '<div class="output-content">';
  if (opts.preview) html += '<div class="output-preview-note">Final output (preview) — press Play or Next and it rebuilds line by line</div>';
  lines.forEach((line, i) => {
    const hi = highlight.includes(i);
    html += '<div class="output-line stdout' + (hi ? ' highlighted' : '') + '"><span class="output-prompt">' + (hi ? '>>' : '>') + '</span> ' + escapeHtml(line) + '</div>';
  });
  html += '</div>';
  els.outputBody.innerHTML = html;
}

function renderStepLogic(step) {
  if (!els.stepLogicBody) return;
  els.stepLogicBody.innerHTML = '<div class="step-logic-body"><h4>' + escapeHtml(step.message || 'Step') +
    '</h4><p>' + escapeHtml(step.description || step.message || '—') + '</p></div>';
}

function renderFinal(step, currentStep, totalSteps) {
  if (!els.finalMessage) return;
  if (totalSteps > 0 && currentStep >= totalSteps - 1) {
    els.finalMessage.innerHTML = '<b>🎉 Done!</b> ' + escapeHtml(step.message || 'Complete');
  } else if (currentStep === 0) {
    els.finalMessage.innerHTML = '<b>👋 Welcome!</b> &nbsp;Step 1 / ' + totalSteps + ' &nbsp;·&nbsp; ' + escapeHtml(step.message || '');
  } else {
    els.finalMessage.innerHTML = '<b>Step ' + (currentStep + 1) + ' / ' + totalSteps + '</b> &nbsp;·&nbsp; ' + escapeHtml(step.message || '');
  }
}

function renderStepsList(state) {
  if (!player || !player.steps.length) return;
  els.stepsBody.innerHTML = player.steps.map((s, i) => {
    const status = i < state.currentStep ? 'completed' : i === state.currentStep ? 'active' : 'pending';
    const preview = (s.message || ('Step ' + (i + 1))).slice(0, 80);
    return '<div class="step-item ' + status + '" data-step="' + i + '" role="button" tabindex="0" aria-label="Step ' + (i + 1) + '"><span class="step-num">' + (i + 1) + '</span><span>' + escapeHtml(preview) + '</span></div>';
  }).join('');
  $$('.step-item', els.stepsBody).forEach((item) => {
    item.addEventListener('click', () => player.goTo(parseInt(item.dataset.step, 10)));
  });
}

// Code line inference (same heuristics family as DSA lessons)
function inferCodeLines(step) {
  const lineEls = $$('.code-line', els.codeEditor);
  if (!lineEls.length || !step) return [];
  const texts = lineEls.map((e) => (e.querySelector('.line-code')?.textContent || e.textContent || ''));
  const msg = (step.message || '').toLowerCase();
  const desc = (step.description || '').toLowerCase();
  const scored = texts.map((t, i) => {
    const lt = t.toLowerCase();
    let s = 0;
    const hay = msg + ' ' + desc;
    if (/push|append|add\(|enqueue/.test(hay) && /(push|add|append|offer)/.test(lt)) s += 3;
    if (/pop|remove|poll|dequeue/.test(hay) && /(pop|remove|poll|shift)/.test(lt)) s += 3;
    if (/peek|top/.test(hay) && /(peek|top)/.test(lt)) s += 3;
    if (/return|returned/.test(hay) && /return/.test(lt)) s += 3;
    if (/loop|iteration|executed/.test(hay) && /(for\s*\(|while\s*\()/i.test(lt)) s += 2;
    if (/print|output/.test(hay) && /(print|println|cout)/.test(lt)) s += 2;
    const msgWords = new Set(hay.split(/[^a-z0-9]+/).filter((w) => w.length > 3));
    lt.split(/[^a-z0-9]+/).forEach((w) => { if (w.length > 3 && msgWords.has(w)) s += 1.5; });
    return { line: i + 1, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s || a.line - b.line);
  if (!scored.length) return [1];
  return scored.slice(0, 2).map((x) => x.line);
}

function highlightCodeLine(lineNumbers) {
  const lines = Array.isArray(lineNumbers) ? lineNumbers : (lineNumbers ? [lineNumbers] : []);
  let firstHit = null;
  $$('.code-line', els.codeEditor).forEach((line, index) => {
    if (lines.includes(index + 1)) {
      line.classList.add('current');
      if (!firstHit) firstHit = line;
    } else {
      line.classList.remove('current');
    }
  });
  if (firstHit && els.codeEditor) {
    const cRect = els.codeEditor.getBoundingClientRect();
    const lRect = firstHit.getBoundingClientRect();
    els.codeEditor.scrollTop += (lRect.top - cRect.top) - els.codeEditor.clientHeight / 2 + lRect.height / 2;
  }
}

function getCodeParts(slug, lang) {
  const entry = PROGRAMMING_CODE_PARTS[slug];
  const list = entry && entry[lang];
  return Array.isArray(list) ? list : [];
}

// One-line keyword meanings shown as a small note at the top corner of the
// code box (text only — the voice never spends time defining keywords).
const KEYWORD_NOTES = [
  [/super/i, 'super(...) = call the parent constructor to set up the inherited part'],
  [/extends|inheritance/i, 'extends = the child gets everything from the parent for free (is-a)'],
  [/static/i, 'static = one shared copy for the whole class'],
  [/constructor|__init__/i, 'constructor = a special method that sets up a new object automatically'],
  [/\bthis\b|this->|\bself\b/i, 'this / self = this object itself (the field, not the parameter)'],
  [/private/i, 'private = locked inside the class; outside code uses getter/setter methods'],
  [/overrid/i, '@Override = my own version of the parent’s method'],
  [/polymorph/i, 'polymorphism = one parent type, many real behaviours — the real object decides which method runs'],
  [/abstract/i, 'abstract = a promise with no body that every child must fulfil'],
  [/interface|implements/i, 'interface = a pure promise-list of methods a class signs up to provide'],
  [/virtual/i, "virtual = always run the child's version, even through a parent pointer"],
  [/lambda/i, 'lambda (n -> ...) = a tiny unnamed function written inline'],
  [/stream/i, 'stream = a pipeline: filter (keep) → change → collect'],
  [/synchron/i, 'synchronized = only one thread may run this method at a time'],
  [/finally/i, 'finally = runs always, even when an error was caught'],
  [/throw/i, 'throw = deliberately raise an error with a message'],
  [/catch|try/i, 'catch = runs when an error happens, with the reason in e'],
  [/generic/i, 'generics <T> = a type placeholder the user chooses (Box<Integer>, Box<String>)'],
  [/iterator/i, 'Iterator = a safe cursor for visiting and removing while looping'],
  [/recursion|recursive/i, 'recursion = a method calling itself with a smaller input until a base case stops it'],
  [/casting|cast/i, 'casting (double) x = convert a value to another type'],
  [/switch/i, 'switch = pick one branch by value'],
  [/stringbuilder/i, 'StringBuilder = a changeable text builder (String itself cannot change)'],
  [/heap/i, 'heap = where objects live; references are their addresses'],
  [/call stack|stack frame/i, 'stack frame = one method call’s local variables, removed on return'],
  [/start\(\)/i, 'start() begins a new thread; run() is the job that thread executes'],
  [/file|path/i, 'Path = a file’s address; Files.* does the actual file work'],
  [/method/i, 'method = a job every object can do; calling s.display() runs it for that one object'],
  [/\bclass\b|\bobject\b/i, 'class = a blueprint; object = one real thing made from it with new'],
];

function keywordNoteFor(text) {
  const t = String(text || '');
  for (const [re, note] of KEYWORD_NOTES) {
    if (re.test(t)) return note;
  }
  return '';
}

// Tie each learning part to a real LeetCode problem (Easy → Hard across parts),
// so every small code step leads straight into solving a problem with it.
function practiceLinkFor(slug, partIndex, isFinal) {
  const probs = (PROGRAMMING_PRACTICE[slug] && PROGRAMMING_PRACTICE[slug].problems) || [];
  if (!probs.length) return '';
  const p = probs[isFinal ? probs.length - 1 : Math.min(partIndex, probs.length - 1)];
  const lead = isFinal ? 'Now solve it yourself — start with LeetCode: ' : 'Your turn — try this same idea on LeetCode: ';
  return '<br><span style="color:var(--text);">' + lead + '<a href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener" style="color:var(--primary);font-weight:700;">#' + p.n + ' ' + escapeHtml(p.t) + ' ↗</a></span>';
}

function renderCode() {
  const entry = entryBySlug(currentSlug);
  const lesson = entry.lesson;
  const parts = getCodeParts(lesson.slug, currentLang);
  const javaParts = getCodeParts(lesson.slug, 'java');
  const partBar = els.codePartBar;
  const introEl = els.codePartIntro;
  let code = lesson[currentLang] || lesson.java || '';
  if (parts.length) {
    const isFinal = currentCodePart === 'final' || currentCodePart >= parts.length;
    let introText;
    if (!isFinal) {
      code = parts[currentCodePart].code;
      introText = parts[currentCodePart].concept;
    } else {
      introText = 'Final code — everything combined in one place. Press Play to trace it with the voice, then solve the LeetCode Practice problems for this lesson.';
    }
    if (partBar) {
      partBar.style.display = 'flex';
      partBar.innerHTML =
        parts.map((p, i) => '<button type="button" class="btn ' + (!isFinal && i === currentCodePart ? 'btn-primary' : 'btn-secondary') + ' btn-sm" data-part="' + i + '">' + escapeHtml(p.title) + '</button>').join('') +
        '<button type="button" class="btn ' + (isFinal ? 'btn-primary' : 'btn-secondary') + ' btn-sm" data-part="final">★ Final code</button>';
    }
    if (introEl) {
      const kwNote = keywordNoteFor(isFinal ? lesson.title : parts[currentCodePart].title);
      introEl.style.display = 'block';
      introEl.innerHTML =
        (kwNote ? '<span style="display:block;margin-bottom:4px;">🏷️ <b>' + escapeHtml(kwNote) + '</b></span>' : '') +
        escapeHtml(introText) +
        practiceLinkFor(lesson.slug, currentCodePart, isFinal);
    }
  } else {
    if (partBar) { partBar.style.display = 'none'; partBar.innerHTML = ''; }
    if (introEl) {
      if (javaParts.length && currentLang !== 'java') {
        introEl.style.display = 'block';
        introEl.innerHTML = '💡 This lesson’s learn-in-parts ladder is in the <b>Java</b> tab (this syllabus starts in Java) — switch to Java to build up step by step. Below is the final code in ' + escapeHtml(currentLang) + '.' + practiceLinkFor(lesson.slug, 0, false);
      } else {
        introEl.style.display = 'none';
        introEl.textContent = '';
      }
    }
  }
  els.codeContent.innerHTML = highlightCode(code, currentLang);
  els.codeEditor.scrollTop = 0;
}

function setCodePart(part) {
  currentCodePart = part;
  if (player && player.isPlaying) player.pause();
  renderCode();
  // Steps, visualization, output and voice now follow the selected sub-code.
  rebuildPlayerSteps();
}

// ---------------------------------------------------------------------------
// Step change (mirrors DSA onStepChange)
// ---------------------------------------------------------------------------
let narrationSession = 0;
let narrationStartedAt = 0;

function narrationTextForState(state) {
  if (!state || !state.step || !player) return '';
  const prev = state.currentStep > 0 ? player.steps[state.currentStep - 1] : null;
  return narrationForStep(state.step, prev);
}

function speakStepNarration(state) {
  const text = narrationTextForState(state);
  const mySession = ++narrationSession;
  narrationStartedAt = 0;
  if (!text) return text;
  narrationStartedAt = Date.now();
  const spokenOk = speakText(text, speechRateForSpeed(player ? player.speed : 1), () => {
    // Speech completely finished for this step — only now may playback advance.
    if (mySession === narrationSession && player && player.isPlaying) player.resumeAfterVoice();
  });
  if (!spokenOk) { narrationStartedAt = 0; narrationSession++; }
  return text;
}

// True while the current step's narration is still speaking (including the
// short startup grace before the browser flags speaking=true). The player
// holds the step while this is true, so a step only switches after the
// voice has completely finished explaining it.
function narrationActiveForState(state) {
  if (!voiceOn || !state || !state.step || !narrationStartedAt) return false;
  if (Date.now() - narrationStartedAt < 500) return true;
  return isSpeechActive();
}

function onStepChange(state) {
  const { step, currentStep, totalSteps, progress, isAtStart, isAtEnd } = state;
  if (voiceOn && player && player.isPlaying && step) speakStepNarration(state);
  els.currentStep.textContent = currentStep + 1;
  els.totalSteps.textContent = totalSteps;
  els.progressFill.style.width = (progress * 100) + '%';
  els.btnFirst.disabled = isAtStart;
  els.btnPrev.disabled = isAtStart;
  els.btnNext.disabled = isAtEnd;
  els.btnLast.disabled = isAtEnd;
  if (!step) return;
  renderStage(step, currentStep);
  renderStages(step, currentStep, totalSteps);
  renderCalc(step);
  renderMessage(step);
  renderVariables(step);
  if (!state.interacted) {
    renderOutput(state.fullOutput || step.output, [], { preview: true });
  } else {
    renderOutput(step._accOutput !== undefined ? step._accOutput : step.output,
      step._accHighlight && step._accHighlight.length ? step._accHighlight : step.outputHighlight);
  }
  renderStepLogic(step);
  renderFinal(step, currentStep, totalSteps);
  renderStepsList(state);
  highlightCodeLine(inferCodeLines(step));
}

// ---------------------------------------------------------------------------
// Lesson rendering
// ---------------------------------------------------------------------------
function renderLeetCodePractice(slug) {
  const body = els.leetcodeBody;
  const panel = els.leetcodePanel;
  if (!body) return;
  const entry = PROGRAMMING_PRACTICE[slug];
  if (!entry) {
    if (panel) panel.style.display = 'none';
    return;
  }
  if (panel) panel.style.display = '';
  const rows = (entry.problems || []).map((p) =>
    '<div class="lc-row"><span class="lc-badge ' + p.d.toLowerCase() + '">' + escapeHtml(p.d) + '</span><div><a href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener">' + p.n + '. ' + escapeHtml(p.t) + ' ↗</a><div class="lc-hint">' + escapeHtml(p.hint) + '</div></div></div>'
  ).join('');
  body.innerHTML =
    '<p class="lc-note" style="margin:0 0 8px;">Solve in this order — clear the Easys before touching the Hard. Free problems only; links open LeetCode. Solve in Java first, then redo in the other language tabs.</p>' +
    (rows ? '<div class="lc-list">' + rows + '</div>' : '') +
    (entry.note ? '<p class="lc-note" style="margin:8px 0 0;">' + escapeHtml(entry.note) + '</p>' : '');
}

function complexityExplainText(cx) {
  if (!cx) return '';
  const t = String(cx.time || '');
  const s = String(cx.space || '');
  return '<p style="margin:0;"><b>Time ' + escapeHtml(t) + ':</b> how the work grows when input grows. <b>Space ' + escapeHtml(s) + ':</b> extra memory used while running.</p>';
}

function renderLesson(slug) {
  const entry = entryBySlug(slug);
  currentSlug = entry.lesson.slug;
  const { unit, lesson } = entry;
  const cx = PROGRAMMING_COMPLEXITY[lesson.slug] || null;

  const topicEl = $('#topicTitle');
  if (topicEl) topicEl.textContent = lesson.title;
  els.unitBadge.textContent = 'Unit ' + unit.id + ': ' + unit.title;
  const pb = els.priorityBadge;
  pb.textContent = unit.priority;
  pb.className = 'priority-badge priority-' + unit.priority.toLowerCase();
  document.title = lesson.title + ' - Programming (Java/Python/C++)';
  if (els.topicSelect) els.topicSelect.value = lesson.slug;

  // Problem panel: simple-words box FIRST (complex topics), then core, then practice
  let problemHtml = '';
  if (lesson.simple) {
    problemHtml += '<div class="simple-box" style="margin-top:0;"><div class="tutor-head">🟢 In Very Simple Words — read this first</div><p>' + escapeHtml(lesson.simple) + '</p></div>';
  }
  problemHtml += '<div class="problem-statement" style="margin-top:10px;">' + escapeHtml(lesson.core) + '</div>';
  if (lesson.practice) {
    problemHtml += '<p style="margin:10px 0 0;font-size:0.88rem;"><b>💡 Practice — do it yourself:</b> ' + escapeHtml(lesson.practice) + '</p>';
  }
  els.problemBody.innerHTML = problemHtml;

  // Approach strip
  els.approachTitle.textContent = lesson.title;
  const firstSentence = (lesson.core || '').split('. ')[0];
  els.approachDesc.textContent = firstSentence ? ' — ' + firstSentence + '.' : '';
  els.approachMeta.textContent = cx ? (cx.time + ' time, ' + cx.space + ' space.') : '';

  // Why panel: key points + mistakes
  els.whyBody.innerHTML =
    '<p><b class="why-q">Key points:</b></p><ul class="prog-list">' +
    (lesson.points || []).map((p) => '<li>' + escapeHtml(p) + '</li>').join('') +
    '</ul>' +
    ((lesson.mistakes && lesson.mistakes.length)
      ? '<p style="margin-top:10px;"><b class="why-q">Common mistakes:</b></p><ul class="prog-list">' +
        lesson.mistakes.map((m) => '<li>' + escapeHtml(m) + '</li>').join('') + '</ul>'
      : '');

  // LeetCode Practice panel (language-angle picks, or an honest note)
  renderLeetCodePractice(lesson.slug);

  // Complexity panel
  els.timeComplexity.textContent = cx ? cx.time : '—';
  els.spaceComplexity.textContent = cx ? cx.space : '—';
  els.complexityExplain.innerHTML = complexityExplainText(cx);

  // Code + player
  if (els.languageSelect) els.languageSelect.value = currentLang;
  // Start at the simplest part when this lesson/language has a ladder.
  currentCodePart = getCodeParts(lesson.slug, currentLang).length ? 0 : 'final';
  renderCode();

  player = new AnimationPlayer({
    compressLimit: 24,
    onStepChange,
    voiceHoldFn: (state) => narrationActiveForState(state),
    onPlay: () => updatePlayPauseButton(true),
    onPause: () => updatePlayPauseButton(false),
    onComplete: () => updatePlayPauseButton(false),
    onReset: () => updatePlayPauseButton(false),
  });
  const steps = stepsForLesson(lesson);
  allVarNames = [];
  steps.forEach((s) => {
    Object.keys(s.variables || {}).forEach((k) => { if (!allVarNames.includes(k)) allVarNames.push(k); });
  });
  player.loadSteps(steps);
  if (player.steps && player.steps.length) onStepChange(player.getState());

  // Prev/next lesson buttons
  const idx = entry.index;
  els.prevLesson.disabled = idx === 0;
  els.nextLesson.disabled = idx === flat.length - 1;
  els.prevLesson.textContent = idx > 0 ? '← ' + flat[idx - 1].lesson.title : '← Previous lesson';
  els.nextLesson.textContent = idx < flat.length - 1 ? flat[idx + 1].lesson.title + ' →' : 'Next lesson →';

  refreshUnderstoodButton();

  if (window.history && window.history.replaceState) {
    window.history.replaceState({}, '', '?topic=' + lesson.slug);
  }
  window.scrollTo(0, 0);
}

function updateVoiceToggleLabel() {
  if (!els.voiceToggleBtn) return;
  els.voiceToggleBtn.textContent = voiceOn ? '🔊 Voice ON' : '🔇 Voice OFF';
  els.voiceToggleBtn.title = voiceOn ? 'Voice explanation while playing is ON — click to mute (tutor explains each step slowly; steps wait for the voice)' : 'Voice is OFF — click to turn narration on';
}

function updatePlayPauseButton(playing) {
  if (playing) {
    if (voiceOn && player) speakStepNarration(player.getState());
  } else {
    stopSpeaking();
  }
  if (!els.playIcon) return;
  els.playIcon.style.display = playing ? 'none' : 'block';
  els.pauseIcon.style.display = playing ? 'block' : 'none';
  els.btnPlayPause.setAttribute('aria-label', playing ? 'Pause' : 'Play');
  els.btnPlayPause.title = playing ? 'Pause (Space)' : 'Play (Space)';
  if (els.playLabel) els.playLabel.textContent = playing ? 'Pause' : 'Play';
}

// ---------------------------------------------------------------------------
// Init
// ---------------------------------------------------------------------------
function init() {
  els = {
    topicSelect: $('#topicSelect'),
    unitBadge: $('#unitBadge'),
    priorityBadge: $('#priorityBadge'),
    problemBody: $('#problemBody'),
    currentStep: $('#currentStep'),
    totalSteps: $('#totalSteps'),
    progressFill: $('#progressFill'),
    progressContainer: $('#progressContainer'),
    btnFirst: $('#btnFirst'),
    btnPrev: $('#btnPrev'),
    btnNext: $('#btnNext'),
    btnLast: $('#btnLast'),
    btnReset: $('#btnReset'),
    btnPlayPause: $('#btnPlayPause'),
    playIcon: $('#playIcon'),
    pauseIcon: $('#pauseIcon'),
    playLabel: $('#playLabel'),
    speedSlider: $('#speedSlider'),
    speedValue: $('#speedValue'),
    approachTitle: $('#approachTitle'),
    approachDesc: $('#approachDesc'),
    approachMeta: $('#approachMeta'),
    stageTracker: $('#stageTracker'),
    stageCanvas: $('#stageCanvas'),
    calcBar: $('#calcBar'),
    resetView: $('#resetView'),
    messageBody: $('#messageBody'),
    phaseChip: $('#phaseChip'),
    outputBody: $('#outputBody'),
    clearOutput: $('#clearOutput'),
    variablesBody: $('#variablesBody'),
    varCount: $('#varCount'),
    stepLogicBody: $('#stepLogicBody'),
    finalMessage: $('#finalMessage'),
    stepsBody: $('#stepsBody'),
    codePanel: $('#codePanel'),
    codeContent: $('#codeContent'),
    codeEditor: $('#codeEditor'),
    codePartBar: $('#codePartBar'),
    codePartIntro: $('#codePartIntro'),
    languageSelect: $('#languageSelect'),
    copyCodeBtn: $('#copyCodeBtn'),
    markUnderstoodBtn: $('#markUnderstoodBtn'),
    voiceToggleBtn: $('#voiceToggleBtn'),
    printBtn: $('#printBtn'),
    printThemeSelect: $('#printThemeSelect'),
    timeComplexity: $('#timeComplexity'),
    spaceComplexity: $('#spaceComplexity'),
    complexityExplain: $('#complexityExplain'),
    whyBody: $('#whyBody'),
    leetcodeBody: $('#leetcodeBody'),
    leetcodePanel: $('#leetcodePanel'),
    prevLesson: $('#prevLesson'),
    nextLesson: $('#nextLesson'),
  };

  // Topic picker (grouped by unit)
  if (els.topicSelect) {
    els.topicSelect.innerHTML = PROGRAMMING_UNITS.map((unit) =>
      '<optgroup label="' + escapeHtml(unit.id + '. ' + unit.title) + '">' +
      unit.topics.map((l) => '<option value="' + escapeHtml(l.slug) + '">' + escapeHtml(l.title) + '</option>').join('') +
      '</optgroup>'
    ).join('');
    els.topicSelect.addEventListener('change', (e) => renderLesson(e.target.value));
  }

  els.btnFirst?.addEventListener('click', () => player && player.goTo(0));
  els.btnPrev?.addEventListener('click', () => player && player.prev());
  els.btnNext?.addEventListener('click', () => player && player.manualNavigate('next'));
  els.btnLast?.addEventListener('click', () => player && player.goTo(player.steps.length - 1));
  els.btnReset?.addEventListener('click', () => player && player.reset());
  els.btnPlayPause?.addEventListener('click', () => player && player.togglePlay());
  els.speedSlider?.addEventListener('input', (e) => {
    if (!player) return;
    const speed = parseFloat(e.target.value);
    player.setSpeed(speed);
    els.speedValue.textContent = speed.toFixed(2) + '×';
  });
  els.progressContainer?.addEventListener('click', (e) => {
    if (!player || !player.steps.length) return;
    const rect = els.progressContainer.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    player.goTo(Math.min(Math.floor(percent * player.steps.length), player.steps.length - 1));
  });
  els.codePartBar?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-part]');
    if (!btn) return;
    setCodePart(btn.dataset.part === 'final' ? 'final' : parseInt(btn.dataset.part, 10));
  });
  els.languageSelect?.addEventListener('change', (e) => {
    currentLang = e.target.value;
    renderCode();
    // Parts exist only in some languages: if this language has no part data,
    // fall back to the final code and its steps.
    if (currentCodePart !== 'final' && !getCodeParts(currentSlug, currentLang).length) {
      currentCodePart = 'final';
      renderCode();
      rebuildPlayerSteps();
    }
    const st = player && player.getState ? player.getState().step : null;
    if (st) highlightCodeLine(inferCodeLines(st));
  });
  els.copyCodeBtn?.addEventListener('click', async () => {
    try {
      const entry = entryBySlug(currentSlug);
      const code = entry.lesson[currentLang] || entry.lesson.java || '';
      await navigator.clipboard.writeText(code);
      const old = els.copyCodeBtn.textContent;
      els.copyCodeBtn.textContent = 'Copied!';
      setTimeout(() => { els.copyCodeBtn.textContent = old; }, 1200);
    } catch {}
  });
  els.clearOutput?.addEventListener('click', () => {
    if (els.outputBody) els.outputBody.innerHTML = '<div class="stage-placeholder"><p>Output cleared — press Play or Next to rebuild it step by step</p></div>';
  });
  els.resetView?.addEventListener('click', () => { if (els.stageCanvas) els.stageCanvas.scrollLeft = 0; });
  els.markUnderstoodBtn?.addEventListener('click', () => {
    const p = progProgress();
    const understoodNow = !!(p[currentSlug] && p[currentSlug].status === 'understood');
    p[currentSlug] = { status: understoodNow ? 'viewed' : 'understood' };
    storage.set('programming_progress', p);
    refreshUnderstoodButton();
  });
  wirePrintControls(els.printThemeSelect, els.printBtn);
  els.voiceToggleBtn?.addEventListener('click', () => {
    voiceOn = !voiceOn;
    try { localStorage.setItem('dsa_voice', voiceOn ? 'on' : 'off'); } catch {}
    updateVoiceToggleLabel();
    if (!voiceOn) {
      stopSpeaking();
    } else if (player && player.isPlaying) {
      speakStepNarration(player.getState());
      player.resumeAfterVoice();
    }
  });

  els.prevLesson?.addEventListener('click', () => {
    const i = flat.findIndex((f) => f.lesson.slug === currentSlug);
    if (i > 0) renderLesson(flat[i - 1].lesson.slug);
  });
  els.nextLesson?.addEventListener('click', () => {
    const i = flat.findIndex((f) => f.lesson.slug === currentSlug);
    if (i >= 0 && i < flat.length - 1) renderLesson(flat[i + 1].lesson.slug);
  });

  document.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!player) return;
    if (e.key === ' ') { e.preventDefault(); player.togglePlay(); }
    else if (e.key === 'ArrowRight') player.manualNavigate('next');
    else if (e.key === 'ArrowLeft') player.manualNavigate('prev');
    else if (e.key === 'Home') player.goTo(0);
    else if (e.key === 'End') player.goTo(player.steps.length - 1);
    else if (e.key === 'r' || e.key === 'R') { if (!e.ctrlKey && !e.metaKey) player.reset(); }
  });

  // Tier-1 movable panels, same as DSA lessons
  [els.codePanel, $('#stagePanel'), $('#outputPanel'), $('#stepsPanel')].forEach((p) => { if (p) makePanelMovable(p); });

  updateVoiceToggleLabel();
  const params = new URLSearchParams(window.location.search);
  renderLesson(params.get('topic') || flat[0].lesson.slug);
}

init();
