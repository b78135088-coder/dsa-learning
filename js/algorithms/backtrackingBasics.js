/**
 * Backtracking Template Step Generator
 * Choose, Explore, Un-choose pattern
 */

class BacktrackingBasicsGenerator {
  constructor() {
    this.stepId = 0;
  }
  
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
  
  addStep(steps, step) {
    steps.push(step);
    return step;
  }
  
  generate(input) {
    const steps = [];
    const { mode } = this.parseInput(input);
    
    if (mode === 'nQueens') {
      return this.demoNQueens(4, steps);
    } else if (mode === 'maze') {
      return this.demoMaze(steps);
    } else {
      return this.demoTemplate(steps);
    }
  }
  
  parseInput(input) {
    if (typeof input === 'object') return { mode: input.mode || 'template' };
    return { mode: 'template' };
  }
  
  demoTemplate(steps) {
    steps.push(this.createStep({
      message: `Backtracking Template: Choose → Explore → Un-choose`,
      messageType: 'info',
      description: 'General pattern for generating all valid configurations'
    }));
    
    // Show template structure
    const templateSteps = [
      '1. If solution found → add to results, return',
      '2. For each choice from current state:',
      '   a. Make choice (Choose)',
      '   b. Recurse with new state (Explore)',
      '   c. Undo choice (Un-choose / Backtrack)',
      '3. Return'
    ];
    
    templateSteps.forEach((step, i) => {
      steps.push(this.createStep({
        message: step,
        messageType: i === 0 ? 'info' : 'info'
      }));
    });
    
    // Example: Generate parentheses
    steps.push(this.createStep({
      message: `Example: Generate valid parentheses for n=2`,
      messageType: 'info',
      description: 'At each step: add "(" if count < n, add ")" if open > close'
    }));
    
    const results = [];
    const n = 2;
    
    const backtrack = (current, open, close) => {
      if (current.length === 2 * n) {
        results.push(current);
        steps.push(this.createStep({
          message: `Valid: ${current}`,
          messageType: 'success',
          variables: { current }
        }));
        return;
      }
      
      if (open < n) {
        steps.push(this.createStep({
          message: `Choose: add "(" (open=${open+1}, close=${close})`,
          messageType: 'info',
          variables: { current: current + '(', open: open + 1, close }
        }));
        backtrack(current + '(', open + 1, close);
        steps.push(this.createStep({
          message: `Un-choose: remove "("`,
          messageType: 'info'
        }));
      }
      
      if (close < open) {
        steps.push(this.createStep({
          message: `Choose: add ")" (open=${open}, close=${close+1})`,
          messageType: 'info',
          variables: { current: current + ')', open, close: close + 1 }
        }));
        backtrack(current + ')', open, close + 1);
        steps.push(this.createStep({
          message: `Un-choose: remove ")"`,
          messageType: 'info'
        }));
      }
    };
    
    backtrack('', 0, 0);
    
    steps.push(this.createStep({
      message: `All valid: ${results.join(', ')}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  demoNQueens(n, steps) {
    steps.push(this.createStep({
      message: `N-Queens (${n}x${n}): Place ${n} queens so none attack each other`,
      messageType: 'info',
      description: 'Backtrack row by row. Check columns and diagonals for conflicts.'
    }));
    
    const board = Array(n).fill().map(() => Array(n).fill('.'));
    const cols = new Set();
    const diag1 = new Set(); // row - col
    const diag2 = new Set(); // row + col
    const solutions = [];
    
    const solve = (row) => {
      if (row === n) {
        solutions.push(board.map(r => r.join('')));
        steps.push(this.createStep({
          message: `Solution ${solutions.length}:`,
          messageType: 'success',
          variables: { board: board.map(r => r.join('')) }
        }));
        return;
      }
      
      for (let col = 0; col < n; col++) {
        if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) {
          steps.push(this.createStep({
            message: `Row ${row}, Col ${col}: Conflict! Skip.`,
            messageType: 'warning',
            variables: { row, col }
          }));
          continue;
        }
        
        // Place queen
        board[row][col] = 'Q';
        cols.add(col);
        diag1.add(row - col);
        diag2.add(row + col);
        
        steps.push(this.createStep({
          message: `Place Q at (${row}, ${col})`,
          messageType: 'success',
          variables: { board: board.map(r => r.join('')), row, col }
        }));
        
        solve(row + 1);
        
        // Backtrack
        board[row][col] = '.';
        cols.delete(col);
        diag1.delete(row - col);
        diag2.delete(row + col);
        
        steps.push(this.createStep({
          message: `Backtrack: remove Q from (${row}, ${col})`,
          messageType: 'info',
          variables: { board: board.map(r => r.join('')) }
        }));
      }
    };
    
    solve(0);
    
    steps.push(this.createStep({
      message: `Total solutions for ${n}-Queens: ${solutions.length}`,
      messageType: 'success',
      highlights: ['complete']
    }));
    
    return steps;
  }
  
  demoMaze(steps) {
    const maze = [
      ['S', '.', '.', '#'],
      ['#', '#', '.', '#'],
      ['.', '.', '.', '.'],
      ['#', '#', '#', 'E']
    ];
    const rows = 4, cols = 4;
    const visited = Array(rows).fill().map(() => Array(cols).fill(false));
    const path = [];
    
    steps.push(this.createStep({
      message: `Maze Solver: Find path from S to E`,
      messageType: 'info',
      description: 'Backtrack through maze. Try all 4 directions.'
    }));
    
    const solve = (r, c) => {
      if (r < 0 || r >= rows || c < 0 || c >= cols || maze[r][c] === '#' || visited[r][c]) {
        return false;
      }
      
      visited[r][c] = true;
      path.push([r, c]);
      
      steps.push(this.createStep({
        message: `Move to (${r}, ${c}) = '${maze[r][c]}'`,
        messageType: 'info',
        variables: { path: [...path] }
      }));
      
      if (maze[r][c] === 'E') {
        steps.push(this.createStep({
          message: `Reached End! Path: ${path.map(([x,y]) => `(${x},${y})`).join(' → ')}`,
          messageType: 'success',
          highlights: ['complete']
        }));
        return true;
      }
      
      const dirs = [[0,1],[1,0],[0,-1],[-1,0]];
      for (const [dr, dc] of dirs) {
        if (solve(r + dr, c + dc)) return true;
      }
      
      // Backtrack
      path.pop();
      steps.push(this.createStep({
        message: `Backtrack from (${r}, ${c})`,
        messageType: 'info',
        variables: { path: [...path] }
      }));
      return false;
    };
    
    solve(0, 0);
    return steps;
  }
}

const backtrackingBasicsGenerator = new BacktrackingBasicsGenerator();

export function generateBacktrackingBasicsSteps(input) {
  return backtrackingBasicsGenerator.generate(input);
}

export { BacktrackingBasicsGenerator };