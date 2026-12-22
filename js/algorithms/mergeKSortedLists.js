/**
 * Merge K Sorted Lists Step Generator
 */

class MergeKListsGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { lists } = this.parseInput(input);
    const inputLists = lists || [[1,4,5],[1,3,4],[2,6]];
    
    steps.push(this.createStep({ message: `Merge ${inputLists.length} Sorted Lists`, messageType: 'info', description: 'Min heap of size k. Push first element of each list, pop min, push next from same list.' }));
    
    const heap = [];
    const push = (val, listIdx, elemIdx) => { heap.push({val, listIdx, elemIdx}); heap.sort((a,b) => a.val - b.val); };
    const pop = () => heap.shift();
    
    inputLists.forEach((list, i) => { if (list.length) push(list[0], i, 0); });
    steps.push(this.createStep({ message: `Initial heap: [${heap.map(h => h.val).join(', ')}]`, messageType: 'info' }));
    
    const result = [];
    while (heap.length) {
      const {val, listIdx, elemIdx} = pop();
      result.push(val);
      steps.push(this.createStep({ message: `Pop ${val} from list ${listIdx}`, messageType: 'success' }));
      if (elemIdx + 1 < inputLists[listIdx].length) {
        push(inputLists[listIdx][elemIdx + 1], listIdx, elemIdx + 1);
        steps.push(this.createStep({ message: `Push next from list ${listIdx}: ${inputLists[listIdx][elemIdx + 1]}`, messageType: 'info' }));
      }
    }
    steps.push(this.createStep({ message: `Merged: [${result.join(', ')}]`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { lists: input?.lists || [[1,4,5],[1,3,4],[2,6]] }; }
}

export function generateMergeKListsSteps(input) { return new MergeKListsGenerator().generate(input); }