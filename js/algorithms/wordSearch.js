/**
 * Word Search (LeetCode 79) Step Generator
 * DFS on 2D grid with backtracking
 */

class WordSearchGenerator {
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
    const { board, word } = this.parseInput(input);
    const grid = board || [
      ['A', 'B', 'C', 'E'],
      ['S', 'F', 'C', 'S'],
      ['A', 'D', 'E', 'E']
    ];
    const target = word || 'ABCCED';
    const rows = grid.length;
    const cols = grid[0].length;
    let found = false;
    
    steps.push(this.createStep({
      message: `Word Search: Find "${target}" in ${rows}x${cols} grid`,
      messageType: 'info',
      description: 'DFS from each cell. Mark visited, explore 4 directions, backtrack.',
      data: { grid: grid.map(r => [...r]), type: 'grid' }
    }));
    
    const dirs = [[0,1],[1,0],[0,-1],[-1,0]];
    
    const dfs = (r, c, index, visited) => {
      if (found) return true;
      
      if (index === target.length) {
        found = true;
        steps.push(this.createStep({
          message: `Complete word found! Path: ${visited.map(([x,y]) => `(${x},${y})`).join(' → ')}`,
          messageType: 'success',
          highlights: ['complete'],
          data: { grid: grid.map(r => [...r]), path: [...visited], type: 'grid' }
        }));
        return true;
      }
      
      if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== target[index]) {
        return false;
      }
      
      // Mark visited
      const temp = grid[r][c];
      grid[r][c] = '#';
      visited.push([r, c]);
      
      steps.push(this.createStep({
        message: `Match "${target[index]}" at (${r}, ${c}). Visited: ${visited.length}/${target.length}`,
        messageType: 'info',
        data: { grid: grid.map(r => [...r]), path: [...visited], type: 'grid' },
        pointers: { current: [r, c] }
      }));
      
      // Explore 4 directions
      for (const [dr, dc] of dirs) {
        if (dfs(r + dr, c + dc, index + 1, visited)) return true;
      }
      
      // Backtrack
      grid[r][c] = temp;
      visited.pop();
      
      steps.push(this.createStep({
        message: `Backtrack from (${r}, ${c})`,
        messageType: 'info',
        data: { grid: grid.map(r => [...r]), path: [...visited], type: 'grid' }
      }));
      
      return false;
    };
    
    // Try from each cell
    for (let r = 0; r < rows && !found; r++) {
      for (let c = 0; c < cols && !found; c++) {
        steps.push(this.createStep({
          message: `Start DFS from (${r}, ${c}) = '${grid[r][c]}'`,
          messageType: 'info',
          data: { grid: grid.map(r => [...r]), type: 'grid' },
          pointers: { start: [r, c] }
        }));
        dfs(r, c, 0, []);
      }
    }
    
    if (!found) {
      steps.push(this.createStep({
        message: `Word "${target}" NOT found in grid`,
        messageType: 'warning',
        highlights: ['not-found']
      }));
    }
    
    return steps;
  }
  
  parseInput(input) {
    if (typeof input === 'object') return { 
      board: input.board || [
        ['A', 'B', 'C', 'E'],
        ['S', 'F', 'C', 'S'],
        ['A', 'D', 'E', 'E']
      ],
      word: input.word || 'ABCCED'
    };
    return { 
      board: [
        ['A', 'B', 'C', 'E'],
        ['S', 'F', 'C', 'S'],
        ['A', 'D', 'E', 'E']
      ],
      word: 'ABCCED'
    };
  }
}

const wordSearchGenerator = new WordSearchGenerator();

export function generateWordSearchSteps(input) {
  return wordSearchGenerator.generate(input);
}

export { WordSearchGenerator };