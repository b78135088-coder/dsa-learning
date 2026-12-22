/**
 * Number of Islands Step Generator
 */

class NumberOfIslandsGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { grid } = this.parseInput(input);
    const g = grid || [
      ['1','1','0','0','0'],
      ['1','1','0','0','0'],
      ['0','0','1','0','0'],
      ['0','0','0','1','1']
    ];
    const rows = g.length, cols = g[0].length;
    let count = 0;
    
    steps.push(this.createStep({ message: `Number of Islands (DFS on grid)`, messageType: 'info', description: 'Each "1" is land. DFS/BFS to mark connected land as visited (water).' }));
    
    const dfs = (r, c) => {
      if (r < 0 || r >= rows || c < 0 || c >= cols || g[r][c] !== '1') return;
      g[r][c] = '0';
      dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
    };
    
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (g[r][c] === '1') {
          count++;
          steps.push(this.createStep({ message: `Found island #${count} at (${r},${c})`, messageType: 'success' }));
          dfs(r, c);
          steps.push(this.createStep({ message: `Marked entire island as water`, messageType: 'info' }));
        }
      }
    }
    
    steps.push(this.createStep({ message: `Total islands: ${count}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { grid: input?.grid || [['1','1','0','0','0'],['1','1','0','0','0'],['0','0','1','0','0'],['0','0','0','1','1']] }; }
}

export function generateNumberOfIslandsSteps(input) { return new NumberOfIslandsGenerator().generate(input); }