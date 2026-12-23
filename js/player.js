/**
 * DSA Learning Website - Animation Player
 * Shared player that manages algorithm visualization steps
 */

import { EventEmitter } from './common.js';

class AnimationPlayer extends EventEmitter {
  constructor(options = {}) {
    super();
    this.steps = [];
    this.currentStep = 0; // Start at first step by default
    this.isPlaying = false;
    this.speed = 1;
    this.playTimer = null;
    this.baseDelay = 800; // ms per step at 1x speed
    this.maxSteps = 500;
    this.compressLimit = options.compressLimit || 16; // lessons: 16 key steps; My Code traces may pass more
    
    // Callbacks
    this.onStepChange = options.onStepChange || (() => {});
    this.onPlay = options.onPlay || (() => {});
    this.onPause = options.onPause || (() => {});
    this.onComplete = options.onComplete || (() => {});
    this.onReset = options.onReset || (() => {});
    // Optional: (state) => true while the current step's voice narration is
    // still speaking. While true, playback waits (poll + speech-end resume)
    // instead of advancing on the fixed interval — used by the DSA/Programming
    // tutor voice so a step never switches (and never cuts the voice off)
    // before its explanation has completely finished.
    this.voiceHoldFn = options.voiceHoldFn || null;
  }

  /**
   * Load steps from an algorithm generator
   * @param {Function|Array} stepsOrGenerator - Either an array of steps or a function(input) that returns steps
   * @param {*} input - Input data for the algorithm
   */
  loadSteps(stepsOrGenerator, input = null) {
    if (Array.isArray(stepsOrGenerator)) {
      this.steps = stepsOrGenerator;
    } else if (typeof stepsOrGenerator === 'function') {
      this.steps = stepsOrGenerator(input);
    } else {
      throw new Error('Steps must be an array or a generator function');
    }
    
    // Validate and normalize steps
    this.steps = this.steps.map((step, index) => this.normalizeStep(step, index));
    
    // Limit steps
    if (this.steps.length > this.maxSteps) {
      console.warn(`Step count ${this.steps.length} exceeds max ${this.maxSteps}, truncating`);
      this.steps = this.steps.slice(0, this.maxSteps);
    }

    // Compress steps so a lesson is ~16 key steps, not 40 (like the reference site):
    // 1) merge a comparison with its immediate swap/decision follow-up into one step
    // 2) drop lowest-importance middle steps until at most 16 remain (first/last always kept)
    this.steps = this.compressSteps(this.steps);

    // Derive synchronized highlights for every step (like the reference site):
    // code line, visualization pointers/indices, changed variables, new output lines.
    // Algorithm-provided highlights always win; these only fill in the gaps.
    let prevVars = {};
    let prevOutputLines = [];
    let accLines = [];
    this.steps.forEach((step, stepIdx) => {
      step.stepHighlight = stepIdx;
      // Synthesize variables from pointers/data when a generator didn't set any,
      // so the Variables panel is populated on every topic.
      if (!step.variables || !Object.keys(step.variables).length) {
        const synth = {};
        Object.entries(step.pointers || {}).forEach(([n, p]) => {
          if (p && typeof p === 'object' && typeof p.index === 'number') synth[n] = p.index;
          else if (typeof p === 'number' || typeof p === 'string') synth[n] = p;
        });
        if (Array.isArray(step.data?.visited)) synth.visited = step.data.visited;
        if (step.data?.result !== undefined) synth.result = step.data.result;
        if (step.data?.current !== undefined) synth.current = step.data.current;
        if (Array.isArray(step.data?.result)) synth.result = step.data.result;
        // Parse `name = value` assignments out of the message as a last resort
        if (!Object.keys(synth).length) {
          const text = `${step.message || ''} ${step.description || ''}`;
          const re = /([A-Za-z_][A-Za-z0-9_]*(?:\[[^\]]+\])?)\s*=\s*(-?\d+(?:\.\d+)?|"[^"]*"|'[^']*'|\[[^\]]*\]|[A-Za-z_][\w.\[\]]*)/g;
          let m;
          while ((m = re.exec(text)) && Object.keys(synth).length < 6) {
            const raw = m[2];
            const num = Number(raw);
            synth[m[1]] = Number.isFinite(num) && /^-?\d/.test(raw) ? num : raw.replace(/^["']|["']$/g, '');
          }
          const mapSet = text.match(/map\.set\(['"]([^'"]+)['"],\s*([^)]+)\)/i);
          if (mapSet && !synth[mapSet[1]]) synth[mapSet[1]] = mapSet[2].trim();
          const sizeMatch = text.match(/size:\s*(\d+)/i);
          if (sizeMatch && synth.size === undefined) synth.size = Number(sizeMatch[1]);
          const stackMatch = text.match(/Stack:\s*\[([^\]]*)\]/i);
          if (stackMatch && !synth.stack) synth.stack = stackMatch[1].split(',').map((s) => s.trim()).filter(Boolean);
          const queueMatch = text.match(/Queue:\s*\[([^\]]*)\]/i);
          if (queueMatch && !synth.queue) synth.queue = queueMatch[1].split(',').map((s) => s.trim()).filter(Boolean);
        }
        step.variables = synth;
      }
      if (!step.varHighlight || !step.varHighlight.length) {
        const changed = [];
        Object.keys(step.variables || {}).forEach((k) => {
          if (JSON.stringify(step.variables[k]) !== JSON.stringify(prevVars[k])) changed.push(k);
        });
        step.varHighlight = changed;
      }
      prevVars = { ...(step.variables || {}) };

      const outLines = step.output ? String(step.output).split('\n') : [];
      if (!step.outputHighlight || !step.outputHighlight.length) {
        if (outLines.length > prevOutputLines.length) {
          step.outputHighlight = outLines.map((_, i) => i).slice(prevOutputLines.length);
        }
      }
      prevOutputLines = outLines;

      // Accumulated output per step: real printed output if the generator emits it,
      // otherwise one output line when a step finds/completes something.
      // _accHighlight marks the line(s) that appeared at THIS step, so during
      // playback the Output panel builds up line by line, in sync with steps.
      if (!accLines) accLines = [];
      if (step.output) {
        step._accOutput = String(step.output);
        const newLines = String(step.output).split('\n').filter(Boolean);
        step._accHighlight = newLines.map((_, i) => i).slice(accLines.length);
        accLines = newLines;
      } else {
        const msg = step.message || '';
        const isOutputStep = step.messageType === 'success' ||
          (step.highlights || []).includes('complete') ||
          (step.highlights || []).includes('found') ||
          /found|complete|order:|result:|distances:|max =|sum =|answer/i.test(msg);
        const isLast = stepIdx === this.steps.length - 1;
        const prevLen = accLines.length;
        if (isOutputStep && !(accLines.length && accLines[accLines.length - 1] === msg)) {
          accLines.push(msg.replace(/\n/g, ' '));
        } else if (isLast && !accLines.length && msg) {
          accLines.push(msg.replace(/\n/g, ' '));
        }
        step._accHighlight = accLines.map((_, i) => i).slice(prevLen);
        step._accOutput = accLines.join('\n');
      }
      if (stepIdx === this.steps.length - 1) {
        this._fullOutput = step._accOutput || step.output || '';
      }

      const viz = step.vizHighlight;
      const ptrEntries = Object.entries(step.pointers || {});
      const ptrIdx = ptrEntries
        .map(([, p]) => (p && typeof p === 'object' && typeof p.index === 'number') ? p.index : null)
        .filter((v) => v !== null);
      if (!viz.indices.length) viz.indices = ptrIdx.slice();
      if (!viz.pointers.length) viz.pointers = ptrEntries.map(([n]) => n);
      const hl = step.highlights || [];
      if (hl.includes('comparison') && !viz.comparing.length) viz.comparing = ptrIdx.slice();
      if ((hl.includes('swap') || hl.includes('swapping')) && !viz.swapping.length) viz.swapping = ptrIdx.slice();
      if (hl.includes('current') && !viz.current.length) viz.current = ptrIdx.slice();
      if (hl.includes('found')) viz.current = Array.from(new Set([...(viz.current || []), ...ptrIdx]));
      if (hl.includes('complete') && step.data && Array.isArray(step.data.array) && !viz.sorted.length) {
        viz.sorted = step.data.array.map((_, i) => i);
      }
      Object.keys(step.variables || {}).forEach((k) => {
        const m = k.match(/^sorted\[(\d+)\]$/);
        if (m && step.variables[k] === true && !viz.sorted.includes(+m[1])) viz.sorted.push(+m[1]);
      });
      if (!step.codeHighlight || !step.codeHighlight.length) {
        if (step.line) step.codeHighlight = [step.line];
      }
    });
    
    // Show first step immediately so code/variables/visualization are present on open
    this.currentStep = this.steps.length > 0 ? 0 : -1;
    this.isPlaying = false;
    this._interacted = false;
    this.emit('stepsLoaded', this.steps);
    this.onStepChange(this.getState());
  }

  /**
   * Compress a long step list into ~16 key steps.
   * Merges comparison+swap pairs, then drops least important middle steps.
   */
  compressSteps(steps) {
    if (!steps.length) return steps;
    const MAX = this.compressLimit || 16;
    // 1) Merge compare -> swap/decision pairs
    const merged = [];
    for (let i = 0; i < steps.length; i++) {
      const cur = steps[i];
      const nxt = steps[i + 1];
      const curIdx = new Set(Object.values(cur.pointers || {}).map(p => p && p.index).filter(v => typeof v === 'number'));
      const nxtIdx = new Set(Object.values(nxt?.pointers || {}).map(p => p && p.index).filter(v => typeof v === 'number'));
      const overlap = [...curIdx].some(v => nxtIdx.has(v));
      const nxtIsDecision = nxt && (
        nxt.messageType === 'swap' ||
        /is true|false|so we swap|no swap/i.test(nxt.message || '') ||
        (nxt.messageType === 'success' && /swap|complete/i.test(nxt.message || ''))
      );
      if (cur.messageType === 'comparison' && nxtIsDecision && (overlap || !curIdx.size)) {
        const combined = { ...nxt };
        combined.message = cur.message;
        combined.description = nxt.description || cur.description || '';
        combined.codeHighlight = Array.from(new Set([...(cur.codeHighlight || []), ...(nxt.codeHighlight || [])]));
        combined.highlights = Array.from(new Set([...(cur.highlights || []), ...(nxt.highlights || [])]));
        const cv = cur.vizHighlight || {}, nv = nxt.vizHighlight || {};
        combined.vizHighlight = {
          indices: Array.from(new Set([...(cv.indices || []), ...(nv.indices || [])])),
          pointers: Array.from(new Set([...(cv.pointers || []), ...(nv.pointers || [])])),
          sorted: Array.from(new Set([...(cv.sorted || []), ...(nv.sorted || [])])),
          comparing: Array.from(new Set([...(cv.comparing || []), ...(nv.comparing || [])])),
          swapping: Array.from(new Set([...(cv.swapping || []), ...(nv.swapping || [])])),
          current: Array.from(new Set([...(cv.current || []), ...(nv.current || [])]))
        };
        merged.push(combined);
        i++; // skip the decision step, it is merged in
      } else {
        merged.push(cur);
      }
    }
    // 2) Cap at MAX by dropping least important middle steps
    const importance = (s, idx, arr) => {
      if (idx === 0 || idx === arr.length - 1) return 100;
      let score = 0;
      const hl = s.highlights || [];
      if (hl.includes('swap') || hl.includes('found') || hl.includes('complete')) score += 50;
      if (s.messageType === 'comparison' || s.messageType === 'swap') score += 20;
      if (s.messageType === 'success') score += 15;
      if (idx > 0 && s.line !== arr[idx - 1].line) score += 10;
      if (s.vizHighlight?.swapping?.length) score += 30;
      return score;
    };
    while (merged.length > MAX) {
      let worstIdx = 1, worstScore = Infinity;
      for (let i = 1; i < merged.length - 1; i++) {
        const sc = importance(merged[i], i, merged);
        if (sc < worstScore) { worstScore = sc; worstIdx = i; }
      }
      merged.splice(worstIdx, 1);
    }
    return merged;
  }

  /**
   * Normalize a step object to ensure all required fields exist
   * Enhanced with comprehensive highlighting fields for synchronized visualization
   */
  normalizeStep(step, index) {
    return {
      // Core step data
      line: step.line ?? null,
      variables: step.variables ?? {},
      data: step.data ?? null,
      pointers: step.pointers ?? {},
      message: step.message ?? '',
      messageType: step.messageType ?? 'info',
      output: step.output ?? '',
      description: step.description ?? '',
      metadata: step.metadata ?? {},
      
      // Enhanced highlighting fields (all optional, with sensible defaults)
      codeHighlight: step.codeHighlight ?? (step.line ? [step.line] : []),
      vizHighlight: {
        indices: [],           // Array indices to highlight
        pointers: [],          // Pointer names to highlight
        sorted: [],            // Sorted indices
        comparing: [],         // Comparing indices
        swapping: [],          // Swapping indices
        current: [],           // Current processing index
        ...(step.vizHighlight || {})
      },
      varHighlight: step.varHighlight ?? [], // Variable names that changed
      outputHighlight: step.outputHighlight ?? [], // Output line indices to highlight
      stepHighlight: step.stepHighlight ?? index, // Which step in algorithm steps
      
      // Legacy support
      highlights: step.highlights ?? [],
      _index: index
    };
  }

  /**
   * Get current player state
   */
  getState() {
    const step = this.currentStep >= 0 && this.currentStep < this.steps.length ? this.steps[this.currentStep] : null;
    return {
      steps: this.steps,
      currentStep: this.currentStep,
      totalSteps: this.steps.length,
      step,
      isPlaying: this.isPlaying,
      speed: this.speed,
      progress: this.steps.length > 0 ? (this.currentStep + 1) / this.steps.length : 0,
      canGoPrev: this.currentStep > 0,
      canGoNext: this.currentStep < this.steps.length - 1,
      interacted: !!this._interacted,
      fullOutput: this._fullOutput || '',
      isAtStart: this.currentStep === 0,
      isAtEnd: this.currentStep === this.steps.length - 1
    };
  }

  /**
   * Go to a specific step
   */
  goTo(stepIndex) {
    const clampedIndex = Math.max(0, Math.min(stepIndex, this.steps.length - 1));
    if (clampedIndex === this.currentStep) return false;

    // Any manual stepping (Next/Prev/Play/slider/step-list) switches Output
    // from the full preview to the step-by-step build-up.
    this._interacted = true;
    this.currentStep = clampedIndex;
    this.emit('stepChange', this.getState());
    this.onStepChange(this.getState());
    return true;
  }

  /**
   * Go to next step
   */
  next() {
    if (this.currentStep < this.steps.length - 1) {
      return this.goTo(this.currentStep + 1);
    }
    return false;
  }

  /**
   * Go to previous step
   */
  prev() {
    if (this.currentStep > 0) {
      return this.goTo(this.currentStep - 1);
    } else if (this.currentStep === 0) {
      return this.goTo(-1);
    }
    return false;
  }

  /**
   * Reset to initial state (step 0)
   */
  reset() {
    this.pause();
    this.currentStep = 0;
    // Back to the untouched state: Output shows the full preview again.
    this._interacted = false;
    this.emit('reset', this.getState());
    this.onReset(this.getState());
    this.emit('stepChange', this.getState());
    this.onStepChange(this.getState());
  }

  /**
   * Start playback
   */
  play() {
    if (this.isPlaying) return;
    this._interacted = true;
    if (this.currentStep >= this.steps.length - 1) {
      this.goTo(0);
    }
    this.isPlaying = true;
    this.emit('play', this.getState());
    this.onPlay(this.getState());
    this.scheduleNext();
  }

  /**
   * Pause playback
   */
  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.playTimer) {
      clearTimeout(this.playTimer);
      this.playTimer = null;
    }
    this.emit('pause', this.getState());
    this.onPause(this.getState());
  }

  /**
   * Toggle play/pause
   */
  togglePlay() {
    if (this.isPlaying) this.pause();
    else this.play();
  }

  /**
   * Set playback speed (0.25 to 3)
   */
  setSpeed(speed) {
    this.speed = Math.max(0.25, Math.min(3, speed));
    this.emit('speedChange', this.speed);
  }

  /**
   * Schedule the next step during playback
   */
  scheduleNext() {
    if (!this.isPlaying) return;

    // Voice-paced playback: while the current step's narration is still
    // speaking, do NOT advance (and never cut the voice off). Re-check
    // shortly with a safety poll; normally resumeAfterVoice() (called from
    // the speech-end callback) advances immediately when speech finishes.
    // With voice OFF (voiceHoldFn returns false) steps use the normal timer.
    if (this.voiceHoldFn) {
      let waiting = false;
      try { waiting = !!this.voiceHoldFn(this.getState()); } catch { waiting = false; }
      if (waiting) {
        this.playTimer = setTimeout(() => {
          this.playTimer = null;
          if (this.isPlaying) this.scheduleNext();
        }, 200);
        return;
      }
    }

    if (this.currentStep >= this.steps.length - 1) {
      this.pause();
      this.emit('complete', this.getState());
      this.onComplete(this.getState());
      return;
    }

    const delay = this.baseDelay / this.speed;
    this.playTimer = setTimeout(() => {
      this.playTimer = null;
      if (this.isPlaying) {
        this.next();
        this.scheduleNext();
      }
    }, delay);
  }

  /**
   * Called by lesson pages when the current step's narration has finished
   * speaking completely. Cancels any pending poll/timer and advances now
   * (or completes, on the final step). No-op while paused.
   */
  resumeAfterVoice() {
    if (!this.isPlaying) return;
    if (this.playTimer) {
      clearTimeout(this.playTimer);
      this.playTimer = null;
    }
    this.scheduleNext();
  }

  /**
   * Handle manual navigation (pauses auto-play)
   */
  manualNavigate(direction) {
    const wasPlaying = this.isPlaying;
    if (wasPlaying) this.pause();
    
    if (direction === 'next') this.next();
    else if (direction === 'prev') this.prev();
    else if (direction === 'first') this.goTo(0);
    else if (direction === 'last') this.goTo(this.steps.length - 1);
    
    return wasPlaying;
  }

  /**
   * Get step by index (for external access)
   */
  getStep(index) {
    return this.steps[index] ?? null;
  }

  /**
   * Get all steps
   */
  getAllSteps() {
    return [...this.steps];
  }

  /**
   * Destroy player and clean up
   */
  destroy() {
    this.pause();
    this.steps = [];
    this.currentStep = -1;
    this.removeAllListeners();
  }
}

/**
 * Step Generator Base Class
 * Algorithm implementations extend this to generate visualization steps
 */
class StepGenerator {
  constructor() {
    this.stepId = 0;
  }

  /**
   * Create a new step object
   */
  createStep(overrides = {}) {
    return {
      line: null,
      variables: {},
      data: null,
      pointers: {},
      message: '',
      messageType: 'info',
      output: '',
      highlights: [],
      description: '',
      metadata: {},
      ...overrides
    };
  }

  /**
   * Add a step to the steps array
   */
  addStep(steps, step) {
    steps.push(step);
    return step;
  }

  /**
   * Generate all steps for the algorithm
   * Must be implemented by subclasses
   */
  generate(input) {
    throw new Error('generate() must be implemented by subclass');
  }

  /**
   * Helper to format variable changes in message
   */
  formatVarChange(name, oldVal, newVal) {
    if (oldVal === undefined) return `${name} = ${this.formatVal(newVal)}`;
    if (oldVal === newVal) return `${name} unchanged (${this.formatVal(newVal)})`;
    return `${name} changed from ${this.formatVal(oldVal)} to ${this.formatVal(newVal)}`;
  }

  /**
   * Format a value for display
   */
  formatVal(val) {
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    if (Array.isArray(val)) return `[${val.join(', ')}]`;
    if (typeof val === 'object') return JSON.stringify(val);
    if (typeof val === 'string') return `"${val}"`;
    return String(val);
  }

  /**
   * Create comparison message
   */
  createComparisonMessage(a, b, operator, result) {
    const ops = {
      '>': 'greater than',
      '<': 'less than',
      '>=': 'greater than or equal to',
      '<=': 'less than or equal to',
      '==': 'equal to',
      '===': 'strictly equal to',
      '!=': 'not equal to',
      '!==': 'strictly not equal to'
    };
    const opText = ops[operator] || operator;
    return `${this.formatVal(a)} ${opText} ${this.formatVal(b)} is ${result}`;
  }

  /**
   * Create swap message
   */
  createSwapMessage(arr, i, j) {
    return `Swapped arr[${i}] (${this.formatVal(arr[i])}) with arr[${j}] (${this.formatVal(arr[j])})`;
  }

  /**
   * Create pointer move message
   */
  createPointerMessage(name, oldPos, newPos) {
    if (oldPos === undefined) return `${name} moved to index ${newPos}`;
    return `${name} moved from index ${oldPos} to ${newPos}`;
  }

  /**
   * Create loop message
   */
  createLoopMessage(loopName, iteration, maxIterations) {
    return `${loopName} iteration ${iteration} of ${maxIterations}`;
  }
}

/**
 * Array Algorithm Step Generator Base
 */
class ArrayStepGenerator extends StepGenerator {
  constructor() {
    super();
    this.array = [];
    this.pointers = {};
    this.variables = {};
    this.output = [];
    this.lineNumber = 0;
  }

  init(input) {
    this.array = Array.isArray(input) ? [...input] : (input?.array ? [...input.array] : []);
    this.pointers = {};
    this.variables = {};
    this.output = [];
    this.lineNumber = 0;
    this.stepId = 0;
  }

  getDataState() {
    const arr = Array.isArray(this.array) ? this.array : [];
    return {
      array: [...arr],
      pointers: { ...this.pointers }
    };
  }

  getVariablesState() {
    return { ...this.variables };
  }

  setLine(line) {
    this.lineNumber = line;
  }

  setVariable(name, value) {
    const oldVal = this.variables[name];
    this.variables[name] = value;
    return oldVal;
  }

  setPointer(name, index, label = null) {
    const oldIndex = this.pointers[name]?.index;
    this.pointers[name] = { index, label: label || name };
    return oldIndex;
  }

  clearPointer(name) {
    delete this.pointers[name];
  }

  addOutput(text, type = 'stdout') {
    this.output.push({ text, type, timestamp: Date.now() });
  }

  getOutputText() {
    return this.output.map(o => o.text).join('\n');
  }

  // Create a step with current state
  snapshot(overrides = {}) {
    return this.createStep({
      line: this.lineNumber,
      variables: this.getVariablesState(),
      data: this.getDataState(),
      pointers: { ...this.pointers },
      output: this.getOutputText(),
      ...overrides
    });
  }
}

// Export for use in algorithm modules
window.DSA = window.DSA || {};
window.DSA.player = {
  AnimationPlayer,
  StepGenerator,
  ArrayStepGenerator
};

export { AnimationPlayer, StepGenerator, ArrayStepGenerator };