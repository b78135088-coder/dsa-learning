/**
 * DSA Learning Website - My Code Page
 * Runs Python code in browser via Pyodide Web Worker with step-by-step tracing
 */

import { AnimationPlayer } from './player.js';
import { $, $$, createElement, debounce, escapeHtml, formatValue } from './common.js';

// ========================================
// DOM Elements
// ========================================

const els = {
  codeEditor: $('#codeEditor'),
  inputEditor: $('#inputEditor'),
  runBtn: $('#runBtn'),
  languageSelect: $('#languageSelect'),
  formatCode: $('#formatCode'),
  templatesBtn: $('#templatesBtn'),
  templatesModal: $('#templatesModal'),
  closeTemplates: $('#closeTemplates'),
  modalOverlay: $('#modalOverlay'),
  templateList: $('#templateList'),
  pyodideStatus: $('#pyodideStatus'),
  pyodideStatusText: $('#pyodideStatusText'),
  
  // Visualize tab
  mycodeStage: $('#mycodeStage'),
  resetVizView: $('#resetVizView'),
  mycodeVariables: $('#mycodeVariables'),
  varCountMycode: $('#varCountMycode'),
  
  // Steps tab
  mycodeSteps: $('#mycodeSteps'),
  stepCountMycode: $('#stepCountMycode'),
  
  // Console tab
  consoleBody: $('#consoleBody'),
  clearConsole: $('#clearConsole'),
  
  // Tabs
  vizTabs: $$('.viz-tab'),
  panels: {
    visualize: $('#panelVisualize'),
    steps: $('#panelSteps'),
    console: $('#panelConsole')
  },
  
  // Error panel
  errorPanel: $('#errorPanel'),
  errorTitle: $('#errorTitle'),
  errorMessage: $('#errorMessage'),
  errorTrace: $('#errorTrace'),
  dismissError: $('#dismissError')
};

// ========================================
// State
// ========================================

let pyodideWorker = null;
let pyodideReady = false;
let player = null;
let executionSteps = [];
let currentStepIndex = -1;
let isRunning = false;

// ========================================
// Templates
// ========================================

const TEMPLATES = [
  {
    title: 'Bubble Sort',
    description: 'Classic sorting algorithm',
    code: 'def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n - 1):\n        swapped = False\n        for j in range(n - 1 - i):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swapped = True\n        if not swapped:\n            break\n    return arr\n\nif __name__ == \'__main__\':\n    arr = [5, 2, 9, 1, 5, 6]\n    print("Original:", arr)\n    result = bubble_sort(arr)\n    print("Sorted:", result)'
  },
  {
    title: 'Binary Search',
    description: 'Search in sorted array',
    code: 'def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nif __name__ == \'__main__\':\n    arr = [1, 3, 5, 7, 9, 11, 13]\n    target = 7\n    print(f"Array: {arr}")\n    print(f"Target: {target}")\n    result = binary_search(arr, target)\n    print(f"Found at index: {result}")'
  },
  {
    title: 'Kadane\'s Algorithm',
    description: 'Maximum subarray sum',
    code: 'def max_subarray_sum(arr):\n    max_so_far = arr[0]\n    max_ending_here = arr[0]\n    start = end = 0\n    temp_start = 0\n    \n    for i in range(1, len(arr)):\n        if max_ending_here + arr[i] < arr[i]:\n            max_ending_here = arr[i]\n            temp_start = i\n        else:\n            max_ending_here += arr[i]\n        \n        if max_ending_here > max_so_far:\n            max_so_far = max_ending_here\n            start = temp_start\n            end = i\n    \n    return max_so_far, arr[start:end+1]\n\nif __name__ == \'__main__\':\n    arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4]\n    print(f"Array: {arr}")\n    max_sum, subarray = max_subarray_sum(arr)\n    print(f"Max sum: {max_sum}")\n    print(f"Subarray: {subarray}")'
  },
  {
    title: 'Two Sum',
    description: 'Hash map approach',
    code: 'def two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]\n        seen[num] = i\n    return []\n\nif __name__ == \'__main__\':\n    nums = [2, 7, 11, 15]\n    target = 9\n    print(f"Array: {nums}")\n    print(f"Target: {target}")\n    result = two_sum(nums, target)\n    print(f"Indices: {result}")'
  },
  {
    title: 'Merge Sort',
    description: 'Divide and conquer sort',
    code: 'def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    \n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    \n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    \n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    \n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\nif __name__ == \'__main__\':\n    arr = [5, 2, 9, 1, 5, 6]\n    print("Original:", arr)\n    result = merge_sort(arr)\n    print("Sorted:", result)'
  },
  {
    title: 'DFS Graph Traversal',
    description: 'Depth-first search',
    code: 'def dfs(graph, start, visited=None):\n    if visited is None:\n        visited = set()\n    \n    visited.add(start)\n    result = [start]\n    \n    for neighbor in graph.get(start, []):\n        if neighbor not in visited:\n            result.extend(dfs(graph, neighbor, visited))\n    \n    return result\n\nif __name__ == \'__main__\':\n    graph = {\n        \'A\': [\'B\', \'C\'],\n        \'B\': [\'D\', \'E\'],\n        \'C\': [\'F\'],\n        \'D\': [],\n        \'E\': [\'F\'],\n        \'F\': []\n    }\n    print("Graph:", graph)\n    result = dfs(graph, \'A\')\n    print("DFS from A:", result)'
  },
  {
    title: 'Linked List Reverse',
    description: 'Iterative reversal',
    code: 'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n    \n    def __repr__(self):\n        return "ListNode(" + str(self.val) + ")"\n\ndef reverse_list(head):\n    prev = None\n    curr = head\n    while curr:\n        next_node = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_node\n    return prev\n\ndef list_to_array(head):\n    result = []\n    while head:\n        result.append(head.val)\n        head = head.next\n    return result\n\ndef array_to_list(arr):\n    if not arr:\n        return None\n    head = ListNode(arr[0])\n    curr = head\n    for val in arr[1:]:\n        curr.next = ListNode(val)\n        curr = curr.next\n    return head\n\nif __name__ == \'__main__\':\n    arr = [1, 2, 3, 4, 5]\n    head = array_to_list(arr)\n    print("Original:", list_to_array(head))\n    reversed_head = reverse_list(head)\n    print("Reversed:", list_to_array(reversed_head))'
  },
  {
    title: 'Dynamic Programming - Fibonacci',
    description: 'Memoization vs tabulation',
    code: 'def fib_memo(n, memo={}):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    memo[n] = fib_memo(n-1, memo) + fib_memo(n-2, memo)\n    return memo[n]\n\ndef fib_tab(n):\n    if n <= 1:\n        return n\n    dp = [0] * (n + 1)\n    dp[1] = 1\n    for i in range(2, n + 1):\n        dp[i] = dp[i-1] + dp[i-2]\n    return dp[n]\n\nif __name__ == \'__main__\':\n    n = 10\n    print("Fibonacci(" + str(n) + ") memo:", fib_memo(n))\n    print("Fibonacci(" + str(n) + ") tab:", fib_tab(n))\n    \n    # Show first 10\n    print("First 10:", [fib_tab(i) for i in range(10)])'
  }
];

// ========================================
// Pyodide Worker Code (as string)
// ========================================

const WORKER_CODE = 
'let pyodide = null;\n' +
'let traceFunction = null;\n' +
'\n' +
'async function initPyodide() {\n' +
'    try {\n' +
'        const response = await fetch(\'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js\');\n' +
'        const code = await response.text();\n' +
'        eval(code);\n' +
'        \n' +
'        pyodide = await loadPyodide({\n' +
'            indexURL: \'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/\'\n' +
'        });\n' +
'        \n' +
'        await pyodide.loadPackage([\'micropip\']);\n' +
'        \n' +
'        postMessage({ type: \'ready\' });\n' +
'    } catch (error) {\n' +
'        postMessage({ type: \'error\', error: error.message });\n' +
'    }\n' +
'}\n' +
'\n' +
'function setupTrace() {\n' +
'    traceFunction = function(frame, event, arg) {\n' +
'        if (event === \'line\') {\n' +
'            const lineno = frame.f_lineno;\n' +
'            const filename = frame.f_code.co_filename;\n' +
'            const funcName = frame.f_code.co_name;\n' +
'            \n' +
'            const locals = {};\n' +
'            for (const [key, value] of Object.entries(frame.f_locals)) {\n' +
'                if (!key.startsWith(\'_\') && key !== \'self\') {\n' +
'                    try {\n' +
'                        if (typeof value === \'object\' && value !== null) {\n' +
'                            if (Array.isArray(value)) {\n' +
'                                locals[key] = value.slice(0, 50);\n' +
'                            } else if (typeof value.toString === \'function\') {\n' +
'                                locals[key] = value.toString();\n' +
'                            } else {\n' +
'                                locals[key] = String(value);\n' +
'                            }\n' +
'                        } else {\n' +
'                            locals[key] = value;\n' +
'                        }\n' +
'                    } catch {\n' +
'                        locals[key] = String(value);\n' +
'                    }\n' +
'                }\n' +
'            }\n' +
'            \n' +
'            postMessage({\n' +
'                type: \'trace\',\n' +
'                line: lineno,\n' +
'                function: funcName,\n' +
'                locals: locals,\n' +
'                filename: filename\n' +
'            });\n' +
'        } else if (event === \'return\') {\n' +
'            postMessage({\n' +
'                type: \'return\',\n' +
'                value: arg,\n' +
'                function: frame.f_code.co_name\n' +
'            });\n' +
'        } else if (event === \'exception\') {\n' +
'            const [excType, excValue, excTraceback] = arg;\n' +
'            postMessage({\n' +
'                type: \'exception\',\n' +
'                error: excValue.toString(),\n' +
'                traceback: excTraceback ? formatTraceback(excTraceback) : null\n' +
'            });\n' +
'        }\n' +
'        return traceFunction;\n' +
'    };\n' +
'    \n' +
'    return traceFunction;\n' +
'}\n' +
'\n' +
'function formatTraceback(tb) {\n' +
'    const frames = [];\n' +
'    while (tb) {\n' +
'        frames.push({\n' +
'            file: tb.tb_frame.f_code.co_filename,\n' +
'            line: tb.tb_lineno,\n' +
'            function: tb.tb_frame.f_code.co_name\n' +
'        });\n' +
'        tb = tb.tb_next;\n' +
'    }\n' +
'    return frames;\n' +
'}\n' +
'\n' +
'async function runUserCode(code, inputData) {\n' +
'    if (!pyodide) return;\n' +
'    \n' +
'    try {\n' +
'        const originalStdin = pyodide.stdin;\n' +
'        const originalStdout = pyodide.stdout;\n' +
'        const originalStderr = pyodide.stderr;\n' +
'        \n' +
'        let inputIndex = 0;\n' +
'        const inputs = Array.isArray(inputData) ? inputData : [inputData];\n' +
'        \n' +
'        pyodide.stdin = function() {\n' +
'            if (inputIndex < inputs.length) {\n' +
'                return String(inputs[inputIndex++]);\n' +
'            }\n' +
'            return \'\';\n' +
'        };\n' +
'        \n' +
'        const outputLines = [];\n' +
'        pyodide.stdout = function(text) {\n' +
'            if (text.trim()) outputLines.push({ type: \'stdout\', text: text.trim() });\n' +
'        };\n' +
'        pyodide.stderr = function(text) {\n' +
'            if (text.trim()) outputLines.push({ type: \'stderr\', text: text.trim() });\n' +
'        };\n' +
'        \n' +
'        const traceFunc = setupTrace();\n' +
'        pyodide.runPython(\'import sys\\nsys.settrace(trace_function)\\n\');\n' +
'        \n' +
'        postMessage({ type: \'start\' });\n' +
'        \n' +
'        await pyodide.runPythonAsync(code);\n' +
'        \n' +
'        pyodide.runPython(\'sys.settrace(None)\');\n' +
'        pyodide.stdin = originalStdin;\n' +
'        pyodide.stdout = originalStdout;\n' +
'        pyodide.stderr = originalStderr;\n' +
'        \n' +
'        postMessage({ type: \'complete\', output: outputLines });\n' +
'        \n' +
'    } catch (error) {\n' +
'        postMessage({ \n' +
'            type: \'error\', \n' +
'            error: error.message,\n' +
'            traceback: error.traceback || null\n' +
'        });\n' +
'    }\n' +
'}\n' +
'\n' +
'self.onmessage = async function(e) {\n' +
'    const { type, code, input, action } = e.data;\n' +
'    \n' +
'    switch (type) {\n' +
'        case \'init\':\n' +
'            await initPyodide();\n' +
'            break;\n' +
'        case \'run\':\n' +
'            await runUserCode(code, input);\n' +
'            break;\n' +
'        case \'terminate\':\n' +
'            if (pyodide) {\n' +
'                pyodide.runPython(\'sys.settrace(None)\');\n' +
'            }\n' +
'            break;\n' +
'    }\n' +
'};\n' +
'\n' +
'initPyodide();\n';

// ========================================
// Initialize
// ========================================

function init() {
  setupTabs();
  setupEventListeners();
  initPyodideWorker();
  renderTemplates();
}

function setupTabs() {
  els.vizTabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      const targetTab = tab.dataset.tab;
      
      els.vizTabs.forEach(function(t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      
      Object.entries(els.panels).forEach(function(entry) {
        var key = entry[0];
        var panel = entry[1];
        panel.style.display = key === targetTab ? 'flex' : 'none';
      });
    });
  });
}

function setupEventListeners() {
  // Run button
  els.runBtn.addEventListener('click', runCode);
  
  // Format code
  els.formatCode.addEventListener('click', formatCode);
  
  // Templates
  els.templatesBtn.addEventListener('click', function() {
    els.templatesModal.style.display = 'block';
    els.modalOverlay.style.display = 'block';
  });
  
  els.closeTemplates.addEventListener('click', closeTemplates);
  els.modalOverlay.addEventListener('click', closeTemplates);
  
  // Template selection
  els.templateList.addEventListener('click', function(e) {
    var card = e.target.closest('.template-card');
    if (card) {
      var index = parseInt(card.dataset.index);
      loadTemplate(index);
      closeTemplates();
    }
  });
  
  // Clear console
  els.clearConsole.addEventListener('click', clearConsole);
  
  // Reset viz view
  els.resetVizView.addEventListener('click', function() {
    els.mycodeStage.scrollLeft = 0;
  });
  
  // Dismiss error
  els.dismissError.addEventListener('click', function() {
    els.errorPanel.classList.add('hidden');
  });
  
  // Keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!isRunning) runCode();
    }
    if (e.key === 'Escape') {
      closeTemplates();
      els.errorPanel.classList.add('hidden');
    }
  });
  
  // Auto-resize textareas
  [els.codeEditor, els.inputEditor].forEach(function(ta) {
    ta.addEventListener('input', function() {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 500) + 'px';
    });
  });
}

// ========================================
// Pyodide Worker
// ========================================

function initPyodideWorker() {
  var blob = new Blob([WORKER_CODE], { type: 'application/javascript' });
  var workerUrl = URL.createObjectURL(blob);
  
  pyodideWorker = new Worker(workerUrl);
  
  pyodideWorker.onmessage = handleWorkerMessage;
  pyodideWorker.onerror = function(error) {
    console.error('Worker error:', error);
    updatePyodideStatus('error', 'Worker failed to start');
  };
  
  pyodideWorker.postMessage({ type: 'init' });
}

function handleWorkerMessage(e) {
  var data = e.data;
  var type = data.type;
  
  switch (type) {
    case 'ready':
      pyodideReady = true;
      updatePyodideStatus('ready', 'Pyodide ready');
      els.runBtn.disabled = false;
      break;
      
    case 'start':
      onExecutionStart();
      break;
      
    case 'trace':
      onTraceStep(data);
      break;
      
    case 'return':
      onFunctionReturn(data);
      break;
      
    case 'exception':
      onExecutionError(data);
      break;
      
    case 'complete':
      onExecutionComplete(data);
      break;
      
    case 'error':
      onWorkerError(data);
      break;
  }
}

function updatePyodideStatus(status, text) {
  els.pyodideStatus.className = 'status-dot ' + status;
  els.pyodideStatusText.textContent = text;
}

// ========================================
// Code Execution
// ========================================

function runCode() {
  if (isRunning || !pyodideReady) return;
  
  var code = els.codeEditor.value.trim();
  if (!code) {
    showError('No code', 'Please enter some Python code to run.');
    return;
  }
  
  // Parse input
  var input = [];
  var inputText = els.inputEditor.value.trim();
  if (inputText) {
    try {
      input = JSON.parse(inputText);
      if (!Array.isArray(input)) input = [input];
    } catch (err) {
      input = inputText.split('\n').map(function(l) { return l.trim(); }).filter(function(l) { return l; });
      input = input.map(function(line) {
        try { return JSON.parse(line); } catch (e) { return line; }
      });
    }
  }
  
  clearExecutionState();
  
  isRunning = true;
  els.runBtn.classList.add('loading');
  els.runBtn.disabled = true;
  els.runBtn.textContent = 'Running...';
  
  player = new AnimationPlayer({
    onStepChange: onPlayerStepChange
  });
  
  pyodideWorker.postMessage({ type: 'run', code: code, input: input });
}

function clearExecutionState() {
  executionSteps = [];
  currentStepIndex = -1;
  els.mycodeStage.innerHTML = '<div class="stage-placeholder"><p>Executing...</p></div>';
  els.mycodeVariables.innerHTML = '<div class="stage-placeholder"><p>Waiting for execution...</p></div>';
  els.mycodeSteps.innerHTML = '<div class="stage-placeholder"><p>Steps will appear here</p></div>';
  els.consoleBody.innerHTML = '<div class="stage-placeholder"><p>Output will appear here</p></div>';
  els.varCountMycode.textContent = '0';
  els.stepCountMycode.textContent = '0 steps';
}

function onExecutionStart() {
  addConsoleLine('stdout', 'Starting execution...');
}

function onTraceStep(data) {
  var step = {
    line: data.line,
    function: data.function,
    variables: data.locals,
    message: generateStepMessage(data),
    messageType: 'info',
    output: '',
    metadata: { trace: true }
  };
  
  executionSteps.push(step);
  
  if (executionSteps.length > 1000) {
    pyodideWorker.postMessage({ type: 'terminate' });
    showError('Execution stopped', 'Step limit (1000) reached. Possible infinite loop.');
    finishExecution();
    return;
  }
  
  if (executionSteps.length === 1 || executionSteps.length % 5 === 0) {
    updateStepsPanel();
    updateVariablesPanel(step.variables);
    updateVisualization(step);
  }
}

function onFunctionReturn(data) {
  if (executionSteps.length > 0) {
    executionSteps[executionSteps.length - 1].returnValue = data.value;
  }
}

function onExecutionError(data) {
  showError('Runtime Error', data.error, data.traceback);
  finishExecution();
}

function onWorkerError(data) {
  showError('Worker Error', data.error);
  finishExecution();
}

function onExecutionComplete(data) {
  if (data.output) {
    data.output.forEach(function(out) {
      addConsoleLine(out.type, out.text);
    });
  }
  
  addConsoleLine('stdout', 'Execution completed');
  
  convertToPlayerSteps();
  finishExecution();
}

function finishExecution() {
  isRunning = false;
  els.runBtn.classList.remove('loading');
  els.runBtn.disabled = false;
  els.runBtn.textContent = 'Run Code';
  
  if (executionSteps.length > 0) {
    player.loadSteps(executionSteps);
    updateStepsPanel();
    updateVariablesPanel(executionSteps[0].variables || {});
    updateVisualization(executionSteps[0]);
  }
}

// ========================================
// Step Message Generation
// ========================================

function generateStepMessage(data) {
  var line = data.line;
  var funcName = data.function;
  var locals = data.locals;
  
  if (locals && Object.keys(locals).length > 0) {
    var varNames = Object.keys(locals);
    if (varNames.length === 1) {
      return varNames[0] + ' = ' + formatValue(locals[varNames[0]]);
    }
    return 'In ' + (funcName || 'function') + ' at line ' + line + ': ' + varNames.length + ' variables';
  }
  
  return 'Executing line ' + line + ' in ' + (funcName || 'main');
}

function convertToPlayerSteps() {
  var playerSteps = executionSteps.map(function(step, index) {
    return {
      line: step.line,
      variables: step.variables || {},
      data: extractArrayData(step.variables),
      pointers: extractPointers(step.variables),
      message: step.message,
      messageType: step.messageType || 'info',
      output: step.output || '',
      highlights: step.highlights || [],
      description: 'Step ' + (index + 1) + ': ' + step.message,
      metadata: step.metadata
    };
  });
  
  executionSteps = playerSteps;
}

function extractArrayData(variables) {
  for (var key in variables) {
    if (variables.hasOwnProperty(key)) {
      var value = variables[key];
      if (Array.isArray(value) && value.length > 0) {
        return { array: value };
      }
    }
  }
  return null;
}

function extractPointers(variables) {
  var pointers = {};
  var pointerIndex = 0;
  
  for (var key in variables) {
    if (variables.hasOwnProperty(key)) {
      var value = variables[key];
      if (typeof value === 'number' && (key.indexOf('i') !== -1 || key.indexOf('j') !== -1 || key.indexOf('index') !== -1 || key.indexOf('ptr') !== -1)) {
        if (pointerIndex < 4) {
          pointers[key] = { index: value, label: key };
          pointerIndex++;
        }
      }
    }
  }
  
  return pointers;
}

// ========================================
// UI Updates
// ========================================

function onPlayerStepChange(state) {
  var step = state.step;
  var currentStep = state.currentStep;
  var totalSteps = state.totalSteps;
  
  if (!step) return;
  
  currentStepIndex = currentStep;
  
  updateStepsPanelHighlight(currentStep);
  updateVariablesPanel(step.variables);
  updateVisualization(step);
  addConsoleLine('step', 'Step ' + (currentStep + 1) + '/' + totalSteps + ': ' + step.message);
}

function updateVisualization(step) {
  if (!step.data || !step.data.array) {
    els.mycodeStage.innerHTML = 
      '<div class="stage-placeholder">' +
        '<p>' + escapeHtml(step.message || 'No array to visualize') + '</p>' +
      '</div>';
    return;
  }
  
  var array = step.data.array;
  var pointers = step.pointers || {};
  var sortedIndices = new Set();
  
  var html = '<div class="array-container"><div class="array-row">';
  
  array.forEach(function(value, index) {
    var pointerNames = [];
    var primaryPointer = null;
    
    for (var name in pointers) {
      if (pointers.hasOwnProperty(name)) {
        var ptr = pointers[name];
        if (ptr.index === index) {
          pointerNames.push(name);
          if (!primaryPointer) primaryPointer = name;
        }
      }
    }
    
    var classes = 'array-cell';
    var dataAttrs = 'data-index="' + index + '"';
    
    if (primaryPointer) {
      classes += ' pointer pointer-' + (pointerNames.indexOf(primaryPointer) + 1);
      dataAttrs += ' data-pointer="' + escapeHtml(pointers[primaryPointer].label || primaryPointer) + '"';
    }
    
    if (sortedIndices.has(index)) classes += ' sorted';
    
    html += '<div class="' + classes + '" ' + dataAttrs + '>' + escapeHtml(value) + '</div>';
  });
  
  html += '</div>';
  
  if (Object.keys(pointers).length > 0) {
    html += '<div class="array-labels">';
    var i = 0;
    for (var name in pointers) {
      if (pointers.hasOwnProperty(name)) {
        var ptr = pointers[name];
        var color = getPointerColor(i);
        html += '<span class="array-label"><span class="dot" style="background: ' + color + '"></span>' + escapeHtml(ptr.label || name) + ': index ' + ptr.index + '</span>';
        i++;
      }
    }
    html += '</div>';
  }
  
  html += '</div>';
  els.mycodeStage.innerHTML = html;
}

function updateVariablesPanel(variables) {
  if (!variables || Object.keys(variables).length === 0) {
    els.mycodeVariables.innerHTML = '<div class="stage-placeholder"><p>No variables</p></div>';
    els.varCountMycode.textContent = '0';
    return;
  }
  
  var displayVars = [];
  for (var key in variables) {
    if (variables.hasOwnProperty(key) && !key.startsWith('_') && key !== 'self') {
      displayVars.push([key, variables[key]]);
    }
  }
  
  els.varCountMycode.textContent = displayVars.length;
  
  var html = '';
  displayVars.forEach(function(pair) {
    var name = pair[0];
    var value = pair[1];
    
    var valClass = 'var-value';
    var displayVal = formatValue(value);
    
    if (Array.isArray(value)) valClass += ' array';
    else if (typeof value === 'number') valClass += ' number';
    else if (typeof value === 'string') valClass += ' string';
    
    html += 
      '<div class="variable-card">' +
        '<div class="var-name">' + escapeHtml(name) + '</div>' +
        '<div class="' + valClass + '">' + escapeHtml(displayVal) + '</div>' +
      '</div>';
  });
  
  els.mycodeVariables.innerHTML = html;
}

function updateStepsPanel() {
  if (executionSteps.length === 0) {
    els.mycodeSteps.innerHTML = '<div class="stage-placeholder"><p>No steps yet</p></div>';
    els.stepCountMycode.textContent = '0 steps';
    return;
  }
  
  els.stepCountMycode.textContent = executionSteps.length + ' steps';
  
  var html = '';
  executionSteps.forEach(function(step, index) {
    var isCurrent = index === currentStepIndex;
    var status = isCurrent ? 'active' : (index < currentStepIndex ? 'completed' : 'pending');
    
    html += 
      '<div class="step-detail ' + status + '" data-step="' + index + '">' +
        '<div class="step-detail-header">' +
          '<span class="step-line">Line ' + (step.line || '?') + '</span>' +
          '<span class="step-type">' + (step.function ? 'in ' + step.function : '') + '</span>' +
        '</div>';
    
    if (step.variables && Object.keys(step.variables).length > 0) {
      html += '<div class="step-vars">';
      var count = 0;
      for (var k in step.variables) {
        if (step.variables.hasOwnProperty(k) && count < 5) {
          var v = step.variables[k];
          html += '<span class="step-var">' + escapeHtml(k) + ' = ' + escapeHtml(formatValue(v)) + '</span>';
          count++;
        }
      }
      html += '</div>';
    }
    
    html += 
        '<div class="step-message">' + escapeHtml(step.message || 'Executing...') + '</div>' +
      '</div>';
  });
  
  els.mycodeSteps.innerHTML = html;
  
  if (currentStepIndex >= 0) {
    var current = '.step-detail[data-step="' + currentStepIndex + '"]';
    var el = document.querySelector(current);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function updateStepsPanelHighlight(currentStep) {
  var items = document.querySelectorAll('.step-detail');
  items.forEach(function(item, index) {
    item.classList.remove('active', 'completed', 'pending');
    if (index < currentStep) item.classList.add('completed');
    else if (index === currentStep) item.classList.add('active');
    else item.classList.add('pending');
  });
}

function addConsoleLine(type, text) {
  var placeholder = document.querySelector('.stage-placeholder', els.consoleBody);
  if (placeholder) placeholder.remove();
  
  var line = document.createElement('div');
  line.className = 'console-line';
  
  if (type === 'stdout') {
    line.innerHTML = '<span class="console-prompt">></span> <span class="console-output">' + escapeHtml(text) + '</span>';
  } else if (type === 'stderr') {
    line.innerHTML = '<span class="console-prompt">!</span> <span class="console-error">' + escapeHtml(text) + '</span>';
  } else if (type === 'step') {
    line.innerHTML = '<span class="console-step">' + escapeHtml(text) + '</span>';
  } else {
    line.innerHTML = '<span class="console-return">' + escapeHtml(text) + '</span>';
  }
  
  els.consoleBody.appendChild(line);
  els.consoleBody.scrollTop = els.consoleBody.scrollHeight;
}

function clearConsole() {
  els.consoleBody.innerHTML = '<div class="stage-placeholder"><p>Console cleared</p></div>';
}

// ========================================
// Templates
// ========================================

function renderTemplates() {
  var html = '';
  TEMPLATES.forEach(function(template, index) {
    html += 
      '<div class="template-card" data-index="' + index + '" tabindex="0" role="button">' +
        '<div class="template-title">' + escapeHtml(template.title) + '</div>' +
        '<div class="template-desc">' + escapeHtml(template.description) + '</div>' +
      '</div>';
  });
  
  els.templateList.innerHTML = html;
  
  var cards = document.querySelectorAll('.template-card');
  cards.forEach(function(card) {
    card.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

function loadTemplate(index) {
  var template = TEMPLATES[index];
  if (!template) return;
  
  els.codeEditor.value = template.code;
  els.codeEditor.style.height = 'auto';
  els.codeEditor.style.height = Math.min(els.codeEditor.scrollHeight, 500) + 'px';
  
  var inputs = {
    'Bubble Sort': '[5, 2, 9, 1, 5, 6]',
    'Binary Search': '[1, 3, 5, 7, 9, 11, 13]\n7',
    'Kadane\'s Algorithm': '[-2, 1, -3, 4, -1, 2, 1, -5, 4]',
    'Two Sum': '[2, 7, 11, 15]\n9',
    'Merge Sort': '[5, 2, 9, 1, 5, 6]',
    'DFS Graph Traversal': '',
    'Linked List Reverse': '[1, 2, 3, 4, 5]',
    'Dynamic Programming - Fibonacci': ''
  };
  
  els.inputEditor.value = inputs[template.title] || '';
}

function closeTemplates() {
  els.templatesModal.style.display = 'none';
  els.modalOverlay.style.display = 'none';
}

// ========================================
// Code Formatting (basic)
// ========================================

function formatCode() {
  var lines = els.codeEditor.value.split('\n');
  var indentLevel = 0;
  var formatted = lines.map(function(line) {
    var trimmed = line.trim();
    if (!trimmed) return '';
    
    if (trimmed.match(/^(else|elif|except|finally|elif)\b/)) {
      indentLevel = Math.max(0, indentLevel - 1);
    }
    
    var result = '    '.repeat(indentLevel) + trimmed;
    
    if (trimmed.endsWith(':')) {
      indentLevel++;
    }
    
    if (trimmed.match(/^(return|break|continue|pass|raise)\b/)) {
      indentLevel = Math.max(0, indentLevel - 1);
    }
    
    return result;
  });
  
  els.codeEditor.value = formatted.join('\n');
}

// ========================================
// Error Handling
// ========================================

function showError(title, message, traceback) {
  els.errorTitle.textContent = title;
  els.errorMessage.textContent = message;
  
  if (traceback) {
    var traceHtml = '<strong>Traceback:</strong><br>';
    traceback.forEach(function(frame) {
      traceHtml += 'File "' + frame.file + '", line ' + frame.line + ', in ' + frame.function + '<br>';
    });
    els.errorTrace.innerHTML = traceHtml;
    els.errorTrace.style.display = 'block';
  } else {
    els.errorTrace.style.display = 'none';
  }
  
  els.errorPanel.classList.remove('hidden');
  
  setTimeout(function() {
    els.errorPanel.classList.add('hidden');
  }, 10000);
}

// ========================================
// Pointer Colors (shared)
// ========================================

function getPointerColor(index) {
  var colors = ['#a855f7', '#f97316', '#06b6d4', '#eab308'];
  return colors[index % colors.length];
}

// ========================================
// Cleanup on Unload
// ========================================

window.addEventListener('beforeunload', function() {
  if (pyodideWorker) {
    pyodideWorker.postMessage({ type: 'terminate' });
    pyodideWorker.terminate();
  }
});

// ========================================
// Initialize
// ========================================

document.addEventListener('DOMContentLoaded', init);

// Export for debugging
window.DSA = window.DSA || {};
window.DSA.mycode = { 
  worker: function() { return pyodideWorker; },
  executionSteps: function() { return executionSteps; }
};