/**
 * My Code page.
 * - Python: runs locally via Pyodide with a sys.settrace tracer. Every line
 *   event becomes a step in the shared AnimationPlayer (code highlight,
 *   variables with changes, output build-up) plus a tutor narration computed
 *   from the actual variable diffs.
 * - Java / C++: executed via the free Wandbox compile API (code is sent to
 *   that server; Piston's public API went whitelist-only in 2026). Static
 *   hosting cannot trace Java/C++ step-by-step, so these run in "run-only"
 *   mode with a heuristic structure breakdown as tutor aid.
 * Honest limits are labelled in the UI.
 */
import { AnimationPlayer } from './player.js?v=20241223_19';
import { $, $$, escapeHtml } from './common.js?v=20241223_4';

const $id = (id) => document.getElementById(id);

const els = {
  languageSelect: $('#languageSelect'),
  codeEditor: $('#codeEditor'),
  inputEditor: $('#inputEditor'),
  runBtn: $('#runBtn'),
  formatCode: $('#formatCode'),
  templatesBtn: $('#templatesBtn'),
  templatesModal: $('#templatesModal'),
  templateList: $('#templateList'),
  closeTemplates: $('#closeTemplates'),
  modalOverlay: $('#modalOverlay'),
  pyodideStatus: $('#pyodideStatus'),
  pyodideStatusText: $('#pyodideStatusText'),
  mycodeStage: $('#mycodeStage'),
  mycodeVariables: $('#mycodeVariables'),
  varCountMycode: $('#varCountMycode'),
  mycodeSteps: $('#mycodeSteps'),
  stepCountMycode: $('#stepCountMycode'),
  consoleBody: $('#consoleBody'),
  outputBodyMycode: $('#outputBodyMycode'),
  clearConsole: $('#clearConsole'),
  resetVizView: $$('#resetVizView')[0],
  errorPanel: $('#errorPanel'),
  errorTitle: $('#errorTitle'),
  errorMessage: $('#errorMessage'),
  errorTrace: $('#errorTrace'),
  dismissError: $('#dismissError'),
  tutorMsg: $('#tutorMsg'),
  mcPrev: $('#mcPrev'),
  mcPlay: $('#mcPlay'),
  mcNext: $('#mcNext'),
  mcReset: $('#mcReset'),
  mcStepInfo: $('#mcStepInfo'),
};

const DEFAULT_CODE = {
  python: [
    'arr = [5, 2, 9, 1, 5, 6]',
    'n = len(arr)',
    'for i in range(n):',
    '    for j in range(n - 1 - i):',
    '        if arr[j] > arr[j + 1]:',
    '            arr[j], arr[j + 1] = arr[j + 1], arr[j]',
    'print(arr)',
  ].join('\n'),
  java: [
    'class Main {',
    '    public static void main(String[] args) {',
    '        int[] arr = {5, 2, 9, 1, 5, 6};',
    '        for (int i = 0; i < arr.length; i++) {',
    '            for (int j = 0; j < arr.length - 1 - i; j++) {',
    '                if (arr[j] > arr[j + 1]) {',
    '                    int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;',
    '                }',
    '            }',
    '        }',
    '        System.out.println(java.util.Arrays.toString(arr));',
    '    }',
    '}',
  ].join('\n'),
  cpp: [
    '#include <iostream>',
    '#include <vector>',
    'using namespace std;',
    'int main() {',
    '    vector<int> arr = {5, 2, 9, 1, 5, 6};',
    '    for (int i = 0; i < (int)arr.size(); i++) {',
    '        for (int j = 0; j + 1 < (int)arr.size() - i; j++) {',
    '            if (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]);',
    '        }',
    '    }',
    '    for (int x : arr) cout << x << " ";',
    '    cout << endl;',
    '    return 0;',
    '}',
  ].join('\n'),
};

const TEMPLATES = {
  python: [
    DEFAULT_CODE.python,
    ['def fact(n):', '    if n <= 1:', '        return 1', '    return n * fact(n - 1)', '', 'print(fact(6))'].join('\n'),
    ['arr = [1, 2, 3, 4]', 'total = 0', 'for x in arr:', '    total += x', 'print("sum =", total)'].join('\n'),
  ],
  java: [
    DEFAULT_CODE.java,
    ['class Main {', '    static int fact(int n) {', '        if (n <= 1) return 1;', '        return n * fact(n - 1);', '    }', '    public static void main(String[] args) {', '        System.out.println(fact(6));', '    }', '}'].join('\n'),
  ],
  cpp: [
    DEFAULT_CODE.cpp,
    ['#include <iostream>', 'using namespace std;', 'int fact(int n) {', '    if (n <= 1) return 1;', '    return n * fact(n - 1);', '}', 'int main() {', '    cout << fact(6) << endl;', '    return 0;', '}'].join('\n'),
  ],
};

let currentLang = 'python';
const buffers = { python: DEFAULT_CODE.python, java: '', cpp: '' };
let player = null;
let isRunning = false;
let pyodide = null;
let pyodideReady = false;
let pyodidePromise = null;
let prevVizArray = null;

function setStatus(kind, text) {
  if (els.pyodideStatus) els.pyodideStatus.className = 'status-dot ' + kind;
  if (els.pyodideStatusText) els.pyodideStatusText.textContent = text;
}

function showError(title, message, traceText) {
  if (!els.errorPanel) return;
  els.errorPanel.classList.remove('hidden');
  els.errorTitle.textContent = title;
  els.errorMessage.textContent = message || '';
  els.errorTrace.textContent = traceText || '';
}
function hideError() {
  if (els.errorPanel) els.errorPanel.classList.add('hidden');
}

function fmtVal(v) {
  if (v === undefined) return '—';
  if (v === null) return 'None';
  if (typeof v === 'string') return '"' + v + '"';
  if (Array.isArray(v)) {
    const shown = v.slice(0, 10).map(fmtVal).join(', ');
    return '[' + shown + (v.length > 10 ? ', … +' + (v.length - 10) + ' more]' : ']');
  }
  if (typeof v === 'object') {
    const entries = Object.entries(v).slice(0, 6).map(([k, val]) => k + ': ' + fmtVal(val)).join(', ');
    return '{' + entries + '}';
  }
  return String(v);
}

// ---------------------------------------------------------------------------
// Python tracer (runs inside Pyodide). NOTE: no backticks / no ${ in here.
// ---------------------------------------------------------------------------
const TRACER_PY = `
import sys, io, re, json

def _conv(v, depth=0):
    if depth > 4:
        return repr(v)[:120]
    if v is None or isinstance(v, (bool, int, str)):
        return v
    if isinstance(v, float):
        return v if (v == v and abs(v) != float("inf")) else str(v)
    if callable(v):
        return "<fn " + getattr(v, "__name__", "?") + ">"
    if isinstance(v, (list, tuple)):
        return [_conv(x, depth + 1) for x in list(v)[:60]]
    if isinstance(v, (set, frozenset)):
        return sorted([_conv(x, depth + 1) for x in v], key=lambda x: str(x))[:60]
    if isinstance(v, dict):
        out = {}
        for k, val in list(v.items())[:40]:
            out[str(k)[:40]] = _conv(val, depth + 1)
        return out
    r = re.sub(r"0x[0-9a-fA-F]+", "0x...", repr(v))
    return r[:160]

_events = []
_outputs = []

class _Writer:
    def __init__(self):
        self.buf = ""
    def write(self, s):
        self.buf += s
        while chr(10) in self.buf:
            line, self.buf = self.buf.split(chr(10), 1)
            _outputs.append({"at": len(_events), "line": line})
        return len(s)
    def flush(self):
        pass

class _TooMany(Exception):
    pass

def _tracer(frame, event, arg):
    if frame.f_code.co_filename != "<user>":
        return None
    if len(_events) > 20000:
        raise _TooMany("step limit exceeded (20000 events) - possible infinite loop")
    if event in ("line", "call", "return", "exception") and not (event == "call" and frame.f_code.co_name == "<module>"):
        locs = {}
        for k, val in list(frame.f_locals.items()):
            if k.startswith("__"):
                continue
            try:
                locs[k] = _conv(val)
            except Exception:
                locs[k] = "<unavailable>"
        ev = {"type": event, "line": frame.f_lineno, "name": frame.f_code.co_name, "vars": locs, "out": len(_outputs)}
        if event == "return":
            try:
                ev["ret"] = _conv(arg)
            except Exception:
                ev["ret"] = "<unavailable>"
        _events.append(ev)
    return _tracer

def run_traced(code, stdin_text):
    del _events[:]
    del _outputs[:]
    old_out, old_in = sys.stdout, sys.stdin
    writer = _Writer()
    sys.stdout = writer
    sys.stdin = io.StringIO(stdin_text or "")
    err = None
    g = {"__name__": "__main__"}
    try:
        compiled = compile(code, "<user>", "exec")
    except SyntaxError as e:
        err = {"type": "SyntaxError", "message": str(e)}
        compiled = None
    if compiled is not None:
        try:
            sys.settrace(_tracer)
            try:
                exec(compiled, g)
            finally:
                sys.settrace(None)
        except _TooMany as e:
            err = {"type": "StepLimit", "message": str(e)}
        except BaseException as e:
            err = {"type": type(e).__name__, "message": str(e)}
        finally:
            sys.settrace(None)
    sys.stdout = old_out
    sys.stdin = old_in
    if writer.buf:
        _outputs.append({"at": len(_events), "line": writer.buf})
    return json.dumps({"events": list(_events), "outputs": list(_outputs), "error": err})
`;

async function loadPyodideOnce() {
  if (pyodideReady) return pyodide;
  if (pyodidePromise) return pyodidePromise; // de-dupe concurrent init calls
  pyodidePromise = (async () => {
    setStatus('loading', 'Loading Python (Pyodide)…');
    pyodide = await loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/' });
    pyodide.runPython(TRACER_PY);
    pyodideReady = true;
    setStatus('ready', 'Python ready (Pyodide)');
    updateRunButton();
    return pyodide;
  })();
  return pyodidePromise;
}

// ---------------------------------------------------------------------------
// Trace events -> player steps with tutor narration
// ---------------------------------------------------------------------------
function eventsToSteps(result) {
  const steps = [];
  let prevVars = {};
  const lineCounts = {};
  const outs = result.outputs || [];
  (result.events || []).forEach((ev, i) => {
    const vars = ev.vars || {};
    const changed = Object.keys(vars).filter((k) => JSON.stringify(vars[k]) !== JSON.stringify(prevVars[k]));
    let message = '';
    let description = '';
    let mtype = 'info';
    if (ev.type === 'call' && ev.name && ev.name !== '<module>') {
      message = 'Call ' + ev.name + '()';
      description = 'Control enters ' + ev.name + '(). Its parameters and locals now show in the Variables panel.';
    } else if (ev.type === 'return') {
      message = ev.name + ' returned ' + fmtVal(ev.ret);
      description = 'Control goes back to the caller, carrying this return value.';
      mtype = 'success';
    } else if (ev.type === 'exception') {
      message = 'Exception raised in ' + ev.name + ' at line ' + ev.line;
      description = 'An error happened here. Execution unwinds to the nearest handler (or stops).';
      mtype = 'warning';
    } else {
      lineCounts[ev.line] = (lineCounts[ev.line] || 0) + 1;
      const iter = lineCounts[ev.line];
      message = 'Line ' + ev.line + ' executed' + (iter > 1 ? ' (×' + iter + ')' : '');
      description = changed.length
        ? 'Changed: ' + changed.map((k) => k + ': ' + fmtVal(prevVars[k]) + ' -> ' + fmtVal(vars[k])).join(', ')
        : 'No variable changed on this line (condition check / loop step).';
    }
    const cumulativeOut = outs.filter((o) => o.at <= i).map((o) => o.line).join('\n');
    let data = null;
    for (const [k, v] of Object.entries(vars)) {
      if (Array.isArray(v) && v.length && v.every((x) => ['number', 'string', 'boolean'].includes(typeof x))) {
        data = { array: v, type: 'array', varName: k };
        break;
      }
    }
    if (!data) {
      for (const [k, v] of Object.entries(vars)) {
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          data = { type: 'map', varName: k, entries: Object.entries(v).slice(0, 24) };
          break;
        }
      }
    }
    steps.push({
      line: ev.line,
      variables: vars,
      varHighlight: changed,
      data,
      message,
      description,
      messageType: mtype,
      output: cumulativeOut,
      codeHighlight: [ev.line],
    });
    prevVars = vars;
  });

  if (result.error) {
    const last = steps[steps.length - 1];
    steps.push({
      line: last ? last.line : 1,
      variables: prevVars,
      varHighlight: [],
      message: 'Stopped: ' + result.error.type + ': ' + result.error.message,
      description: 'Execution stopped here. Read the error, fix the cause, and run again.',
      messageType: 'warning',
      output: outs.map((o) => o.line).join('\n'),
      codeHighlight: last ? [last.line] : [1],
    });
  }
  if (!steps.length) {
    steps.push({
      line: 1, variables: {}, varHighlight: [],
      message: 'No steps recorded',
      description: 'The program produced no traced lines (empty code?).',
      messageType: 'warning',
      output: outs.map((o) => o.line).join('\n'),
      codeHighlight: [1],
    });
  }
  return steps;
}

// ---------------------------------------------------------------------------
// Rendering (stage / variables / tutor / steps / console)
// ---------------------------------------------------------------------------
function renderStage(step) {
  const el = els.mycodeStage;
  if (!el) return;
  const data = step && step.data;
  if (!data) {
    el.innerHTML = '<div class="stage-placeholder"><p>No array/map variable in this step — see the Variables panel below.</p></div>';
    prevVizArray = null;
    return;
  }
  if (data.type === 'array') {
    const changedIdx = new Set();
    if (prevVizArray) {
      data.array.forEach((v, i) => { if (JSON.stringify(v) !== JSON.stringify(prevVizArray[i])) changedIdx.add(i); });
    }
    prevVizArray = data.array;
    let html = '<div class="mc-boxes"><div class="mc-boxes-label">' + escapeHtml(data.varName) + ' = [' + data.array.map(fmtVal).join(', ') + ']</div>';
    data.array.forEach((v, i) => {
      html += '<div class="mc-box' + (changedIdx.has(i) ? ' mc-changed' : '') + '"><span class="mc-idx">[' + i + ']</span><span class="mc-val">' + escapeHtml(fmtVal(v)) + '</span></div>';
    });
    html += '</div>';
    el.innerHTML = html;
    return;
  }
  prevVizArray = null;
  let html = '<div class="mc-boxes"><div class="mc-boxes-label">' + escapeHtml(data.varName) + ' (map)</div>';
  data.entries.forEach(([k, v]) => {
    html += '<span class="mc-entry"><b>' + escapeHtml(String(k)) + '</b> → ' + escapeHtml(fmtVal(v)) + '</span>';
  });
  html += '</div>';
  el.innerHTML = html;
}

function renderVariables(step) {
  const el = els.mycodeVariables;
  if (!el) return;
  const vars = (step && step.variables) || {};
  const changed = new Set((step && step.varHighlight) || []);
  const names = Object.keys(vars);
  if (els.varCountMycode) els.varCountMycode.textContent = String(names.length);
  if (!names.length) {
    el.innerHTML = '<div class="stage-placeholder"><p>No variables in this step</p></div>';
    return;
  }
  el.innerHTML = names.map((k) =>
    '<span class="step-var' + (changed.has(k) ? ' changed' : '') + '">' + escapeHtml(k) + ' = ' + escapeHtml(fmtVal(vars[k])) + '</span>'
  ).join(' ');
}

function renderTutor(step, state) {
  const el = els.tutorMsg;
  if (!el || !step) return;
  el.innerHTML =
    '<p style="margin:0 0 6px;"><b>What happened:</b> ' + escapeHtml(step.message || '') + '</p>' +
    '<p style="margin:0;"><b>Why:</b> ' + escapeHtml(step.description || '') + '</p>';
  if (els.mcStepInfo) els.mcStepInfo.textContent = 'Step ' + (state.currentStep + 1) + ' / ' + state.totalSteps;
}

function paintOutput(html) {
  [els.consoleBody, els.outputBodyMycode].forEach((el) => {
    if (el) { el.innerHTML = html; el.scrollTop = el.scrollHeight; }
  });
}

function renderConsole(step, state) {
  // Like DSA/Programming lessons: full output PREVIEW right after Run,
  // then it disappears on Play/Next and rebuilds step-by-step (accumulated).
  let text = '';
  let preview = false;
  if (state && !state.interacted) {
    text = state.fullOutput || (step && (step._accOutput !== undefined ? step._accOutput : step.output)) || '';
    preview = true;
  } else {
    text = step ? (step._accOutput !== undefined ? step._accOutput : step.output) || '' : '';
  }
  if (!text.trim()) {
    paintOutput(preview
      ? '<div class="stage-placeholder"><p>Program printed nothing (full output is empty)</p></div>'
      : '<div class="stage-placeholder"><p>No output yet at this step</p></div>');
    return;
  }
  const linesHtml = text.split('\n').filter((l) => l.trim() !== '' || true).map((ln) =>
    '<div class="console-line"><span class="console-prompt">&gt;</span><span class="console-output">' + escapeHtml(ln) + '</span></div>'
  ).join('');
  paintOutput((preview ? '<div class="output-preview-note">Final output (preview) — press Play and it rebuilds line by line as steps run</div>' : '') + linesHtml);
}

function renderStepsList(state) {
  const el = els.mycodeSteps;
  if (!el || !player) return;
  if (els.stepCountMycode) els.stepCountMycode.textContent = player.steps.length + ' steps';
  el.innerHTML = player.steps.map((s, i) => {
    const status = i < state.currentStep ? ' completed' : i === state.currentStep ? ' active' : '';
    const preview = (s.message || ('Step ' + (i + 1))).slice(0, 80);
    return '<div class="step-item' + status + '" data-step="' + i + '" role="button" tabindex="0"><span class="step-num">' + (i + 1) + '</span><span>' + escapeHtml(preview) + '</span></div>';
  }).join('');
  $$('.step-item', el).forEach((item) => {
    item.addEventListener('click', () => player.goTo(parseInt(item.dataset.step, 10)));
  });
}

function onStepChange(state) {
  const step = state.step;
  renderStage(step);
  renderVariables(step);
  renderTutor(step, state);
  renderConsole(step, state);
  if (player && player.steps.length) renderStepsList(state);
  const atStart = state.currentStep <= 0;
  const atEnd = state.currentStep >= state.totalSteps - 1;
  if (els.mcPrev) els.mcPrev.disabled = atStart;
  if (els.mcNext) els.mcNext.disabled = atEnd;
  if (els.mcPlay) els.mcPlay.disabled = false;
  if (els.mcReset) els.mcReset.disabled = false;
}

function setPlayLabel(playing) {
  if (els.mcPlay) els.mcPlay.textContent = playing ? '⏸ Pause' : '▶ Play';
}

// ---------------------------------------------------------------------------
// Java / C++ via Wandbox + structure breakdown (run-only mode, honestly labelled)
// ---------------------------------------------------------------------------
function structureNotes(code, lang) {
  const notes = [];
  const count = (re) => (code.match(re) || []).length;
  const names = (re) => [...code.matchAll(re)].map((m) => m[1]).filter(Boolean);
  if (lang === 'java') {
    const classes = names(/\bclass\s+(\w+)/g);
    notes.push(classes.length ? 'Classes found: ' + [...new Set(classes)].join(', ') : 'No class found — Java code needs a class with public static void main.');
    if (!/\bclass\s+Main\b/.test(code)) notes.push('Runner note: no class Main found — the online runner compiles your file as prog.java, so declare the entry class as "class Main" WITHOUT public.');
    else if (/public\s+class\s+Main\b/.test(code)) notes.push('Runner note: your entry class is "public class Main" — the online runner rejects that (it compiles prog.java). Remove the public keyword: class Main { ... }');
  } else {
    notes.push('C++ entry point: int main() ' + (/\bmain\s*\(/.test(code) ? 'found.' : 'NOT found — C++ needs int main().'));
  }
  const fnNames = lang === 'java'
    ? names(/(?:public|private|protected)?\s*(?:static\s+)?[\w<>\[\]]+\s+(\w+)\s*\([^)]*\)\s*\{/g).filter((n) => !['if', 'for', 'while', 'switch', 'catch'].includes(n))
    : names(/\b(?:int|void|double|float|long|bool|string|auto)\s+(\w+)\s*\([^)]*\)\s*\{/g);
  const uniqFns = [...new Set(fnNames)];
  if (uniqFns.length) notes.push('Functions/methods detected: ' + uniqFns.join(', ') + '.');
  const recursive = uniqFns.filter((n) => (code.match(new RegExp('\\b' + n + '\\s*\\(', 'g')) || []).length > 1);
  if (recursive.length) notes.push('Recursion detected: ' + recursive.join(', ') + ' call(s) themselves — check the base case stops the calls.');
  const loops = count(/\b(for|while)\b/g);
  const ifs = count(/\bif\b/g);
  notes.push('Loops: ' + loops + ' · Conditions (if): ' + ifs + (loops ? ' — watch loop-exit progress (index++/counter) to rule out infinite loops.' : '.'));
  const prints = lang === 'java' ? count(/System\.out\.print/g) : count(/cout\s*<</g);
  notes.push('Print statements: ' + prints + '.');
  notes.push('Run-only mode: Java/C++ cannot be step-traced in the browser on static hosting, so there is no line-by-line visualization here — output below is the real program output.');
  return notes;
}

async function runViaPiston(lang, code, stdinText) {
  // Wandbox free compile API (verified working; Piston public API is
  // whitelist-only since Feb 2026, Judge0 CE demo currently returns 502s).
  const compiler = lang === 'java' ? 'openjdk-jdk-22+36' : 'gcc-13.2.0';
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000); // Wandbox javac cold compiles can take >20s
  try {
    const res = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, compiler, options: '', stdin: stdinText || '' }),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error('Runner responded HTTP ' + res.status);
    const data = await res.json();
    const ok = String(data.status) === '0';
    const stdout = data.program_output || '';
    const stderr = [data.compiler_error, data.program_error].filter(Boolean).join('\n').trim();
    return { stdout, stderr, output: stdout, code: ok ? 0 : 1 };
  } finally {
    clearTimeout(timer);
  }
}

function renderRunOnlyResult(lang, code, run) {
  const stdout = run.stdout || '';
  const stderr = (run.stderr || '').trim();
  const outText = (run.output || stdout || '').trim();
  paintOutput(outText
    ? outText.split('\n').map((ln) => '<div class="console-line"><span class="console-prompt">&gt;</span><span class="console-output">' + escapeHtml(ln) + '</span></div>').join('')
    : '<div class="stage-placeholder"><p>No output (program printed nothing)</p></div>');
  if (els.mycodeStage) {
    els.mycodeStage.innerHTML = '<div class="stage-placeholder"><p>Run-only mode for ' + escapeHtml(lang === 'java' ? 'Java' : 'C++') + ' — see the Output box below and the tutor breakdown.</p></div>';
    prevVizArray = null;
  }
  const notes = structureNotes(code, lang);
  if (els.tutorMsg) {
    els.tutorMsg.innerHTML = '<p style="margin:0 0 6px;"><b>Structure breakdown (tutor):</b></p><ul class="prog-list">' +
      notes.map((n) => '<li>' + escapeHtml(n) + '</li>').join('') + '</ul>';
  }
  if (els.mcStepInfo) els.mcStepInfo.textContent = 'Run-only mode (no step tracing for ' + (lang === 'java' ? 'Java' : 'C++') + ')';
  if (stderr && run.code !== 0) {
    showError((lang === 'java' ? 'Java' : 'C++') + ' error (exit code ' + (run.code ?? '?') + ')', stderr.slice(0, 3000));
  } else {
    hideError();
  }
}

// ---------------------------------------------------------------------------
// Run orchestration
// ---------------------------------------------------------------------------
function updateRunButton() {
  if (!els.runBtn) return;
  els.runBtn.disabled = isRunning || (currentLang === 'python' && !pyodideReady);
}

async function runCode() {
  if (isRunning) return;
  hideError();
  const code = els.codeEditor ? els.codeEditor.value : '';
  const stdinText = els.inputEditor ? els.inputEditor.value : '';
  if (!code.trim()) { showError('Nothing to run', 'Paste some code first, or load a template.'); return; }
  isRunning = true;
  updateRunButton();
  buffers[currentLang] = code;
  try {
    if (currentLang === 'python') {
      await loadPyodideOnce();
      setStatus('loading', 'Running Python (tracing)…');
      prevVizArray = null;
      pyodide.globals.set('USER_CODE', code);
      pyodide.globals.set('STDIN_TEXT', stdinText);
      const result = JSON.parse(pyodide.runPython('run_traced(USER_CODE, STDIN_TEXT)'));
      const steps = eventsToSteps(result);
      player = new AnimationPlayer({
        compressLimit: 160,
        onStepChange,
        onPlay: () => setPlayLabel(true),
        onPause: () => setPlayLabel(false),
        onComplete: () => setPlayLabel(false),
        onReset: () => setPlayLabel(false),
      });
      player.loadSteps(steps);
      if (result.error && result.error.type !== 'StepLimit') {
        showError(result.error.type, result.error.message, 'The traced steps above show exactly where execution stopped.');
      }
      setStatus('ready', 'Python ready (Pyodide)');
    } else {
      setStatus('loading', 'Running ' + (currentLang === 'java' ? 'Java' : 'C++') + ' via online runner… (first compile can take up to a minute)');
      let run;
      try {
        run = await runViaPiston(currentLang, code, stdinText);
      } catch (firstErr) {
        // Slow online compile (cold javac/gcc) — retry once automatically
        // instead of failing the user's first Run.
        if (firstErr && firstErr.name === 'AbortError') {
          setStatus('loading', 'Online compiler is slow — retrying once…');
          run = await runViaPiston(currentLang, code, stdinText);
        } else {
          throw firstErr;
        }
      }
      renderRunOnlyResult(currentLang, code, run);
      setStatus('ready', (currentLang === 'java' ? 'Java' : 'C++') + ' runner ready');
    }
  } catch (e) {
    const msg = e && e.name === 'AbortError' ? 'The online compiler did not respond even after retrying (45s ×2). It may be busy — please press Run again in a moment. (If your program waits for input, type it in the Input box first.)'
      : 'Could not run: ' + (e && e.message ? e.message : String(e)) + '. Check your connection (Java/C++ run via a remote execute service; Python runs locally).';
    showError('Run failed', msg);
    setStatus('error', 'Run failed — see error panel');
  } finally {
    isRunning = false;
    updateRunButton();
  }
}

// ---------------------------------------------------------------------------
// UI wiring
// ---------------------------------------------------------------------------
function setLanguage(lang) {
  currentLang = ['python', 'java', 'cpp'].includes(lang) ? lang : 'python';
  if (els.languageSelect) els.languageSelect.value = currentLang;
  if (buffers[currentLang] !== undefined && buffers[currentLang] !== '') {
    els.codeEditor.value = buffers[currentLang];
  } else {
    buffers[currentLang] = DEFAULT_CODE[currentLang];
    els.codeEditor.value = DEFAULT_CODE[currentLang];
  }
  if (currentLang === 'python') {
    if (!pyodideReady) loadPyodideOnce().catch(() => setStatus('error', 'Pyodide failed to load — check connection'));
    else setStatus('ready', 'Python ready (Pyodide)');
  } else {
    setStatus('ready', (currentLang === 'java' ? 'Java' : 'C++') + ' runner ready (run-only mode)');
  }
  updateRunButton();
  renderTemplates();
}

function renderTemplates() {
  if (!els.templateList) return;
  const list = TEMPLATES[currentLang] || [];
  els.templateList.innerHTML = list.map((code, i) => {
    const firstLine = code.split('\n').find((l) => l.trim() && !l.trim().startsWith('//') && !l.trim().startsWith('#')) || 'Sample ' + (i + 1);
    return '<div class="template-card" data-idx="' + i + '"><div class="template-title">Sample ' + (i + 1) + '</div><div class="template-desc">' + escapeHtml(firstLine.trim().slice(0, 70)) + '</div></div>';
  }).join('');
  $$('.template-card', els.templateList).forEach((card) => {
    card.addEventListener('click', () => {
      const code = list[parseInt(card.dataset.idx, 10)];
      buffers[currentLang] = code;
      els.codeEditor.value = code;
      closeTemplates();
    });
  });
}

function closeTemplates() {
  if (els.templatesModal) els.templatesModal.style.display = 'none';
  if (els.modalOverlay) els.modalOverlay.style.display = 'none';
}

function init() {
  els.codeEditor.value = buffers.python;

  els.languageSelect?.addEventListener('change', (e) => setLanguage(e.target.value));
  els.runBtn?.addEventListener('click', runCode);
  els.formatCode?.addEventListener('click', () => {
    // Basic cleanup only (labelled honestly): trim trailing spaces per line.
    els.codeEditor.value = els.codeEditor.value.split('\n').map((l) => l.replace(/\s+$/, '')).join('\n');
  });
  els.templatesBtn?.addEventListener('click', () => {
    if (els.templatesModal) els.templatesModal.style.display = 'block';
    if (els.modalOverlay) els.modalOverlay.style.display = 'block';
  });
  els.closeTemplates?.addEventListener('click', closeTemplates);
  els.modalOverlay?.addEventListener('click', closeTemplates);
  els.clearConsole?.addEventListener('click', () => { paintOutput(''); });
  els.resetVizView?.addEventListener('click', () => { if (els.mycodeStage) els.mycodeStage.scrollLeft = 0; });
  els.dismissError?.addEventListener('click', hideError);

  $$('.viz-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.viz-tab').forEach((t) => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
      const target = tab.dataset.tab;
      const map = { visualize: 'panelVisualize', steps: 'panelSteps', console: 'panelConsole' };
      Object.entries(map).forEach(([key, id]) => {
        const el = $id(id);
        if (el) el.classList.toggle('active', key === target);
      });
    });
  });

  els.mcPrev?.addEventListener('click', () => player && player.prev());
  els.mcNext?.addEventListener('click', () => player && player.next());
  els.mcPlay?.addEventListener('click', () => {
    if (!player) return;
    if (player.isPlaying) player.pause();
    else player.play();
  });
  els.mcReset?.addEventListener('click', () => player && player.reset());

  document.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!player) return;
    if (e.key === 'ArrowRight') player.next();
    else if (e.key === 'ArrowLeft') player.prev();
    else if (e.key === ' ') { e.preventDefault(); player.togglePlay(); }
  });

  setLanguage('python');
  loadPyodideOnce().catch(() => setStatus('error', 'Pyodide failed to load — check connection'));
}

init();
