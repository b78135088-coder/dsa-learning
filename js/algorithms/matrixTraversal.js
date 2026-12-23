/**
 * Matrix Traversal Step Generator
 * Row-major order over a grid, then diagonal highlight.
 */

class MatrixTraversalGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }

  generate(input) {
    const steps = [];
    const grid = (Array.isArray(input) && Array.isArray(input[0]))
      ? input
      : [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
    const rows = grid.length;
    const cols = grid[0].length;
    const visited = [];
    let sum = 0;

    const pushRowMajor = () => {
      steps.push(this.createStep({
        message: `Row-major traversal of ${rows}x${cols} matrix`,
        messageType: 'info',
        description: 'Outer loop = rows, inner loop = columns. Visit m[0][0], m[0][1], ... row by row.',
        codeHighlight: [3, 4],
        data: { grid: grid.map(r => [...r]), path: [], type: 'grid' },
        variables: { row: 0, col: 0, sum: 0 }
      }));
    };
    pushRowMajor();

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        visited.push([r, c]);
        sum += grid[r][c];
        steps.push(this.createStep({
          message: `Visit m[${r}][${c}] = ${grid[r][c]} (running sum = ${sum})`,
          messageType: 'info',
          description: `Row ${r}, column ${c}. ${visited.length} of ${rows * cols} cells visited.`,
          codeHighlight: [5, 6],
          data: { grid: grid.map(row => [...row]), path: visited.map(p => [...p]), type: 'grid' },
          variables: { row: r, col: c, sum },
          pointers: { current: [r, c] }
        }));
      }
    }

    const diag = [];
    for (let i = 0; i < Math.min(rows, cols); i++) diag.push([i, i]);
    steps.push(this.createStep({
      message: `Main diagonal (r == c): ${diag.map(([r, c]) => grid[r][c]).join(', ')}`,
      messageType: 'success',
      description: 'Diagonal cells are where row equals column. Total sum of all cells = ' + sum + '.',
      codeHighlight: [9],
      data: { grid: grid.map(row => [...row]), path: diag, type: 'grid' },
      variables: { sum },
      highlights: ['complete']
    }));

    steps[steps.length - 1].metadata = { timeComplexity: 'O(rows × cols)', spaceComplexity: 'O(1) extra (excluding output)' };
    return steps;
  }
}

export function generateMatrixTraversalSteps(input) {
  return new MatrixTraversalGenerator().generate(input);
}