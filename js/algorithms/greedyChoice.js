/**
 * Greedy Choice Property Step Generator
 */

class GreedyChoiceGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { mode } = this.parseInput(input);
    
    if (mode === 'interval') {
      return this.demoIntervalScheduling(steps);
    }
    return this.demoActivitySelection(steps);
  }
  
  parseInput(input) { return { mode: input?.mode || 'activity' }; }
  
  demoActivitySelection(steps) {
    const activities = [
      {start: 1, finish: 4}, {start: 3, finish: 5}, {start: 0, finish: 6},
      {start: 5, finish: 7}, {start: 3, finish: 8}, {start: 5, finish: 9},
      {start: 6, finish: 10}, {start: 8, finish: 11}, {start: 8, finish: 12},
      {start: 2, finish: 13}, {start: 12, finish: 14}
    ];
    activities.sort((a,b) => a.finish - b.finish);
    
    steps.push(this.createStep({ message: `Activity Selection (Greedy by earliest finish)`, messageType: 'info', description: 'Sort by finish time. Always pick activity with earliest finish that does not conflict.' }));
    
    let lastFinish = -1, count = 0;
    activities.forEach((act, i) => {
      if (act.start >= lastFinish) {
        count++;
        lastFinish = act.finish;
        steps.push(this.createStep({ message: `Select [${act.start}, ${act.finish}]`, messageType: 'success' }));
      } else {
        steps.push(this.createStep({ message: `Skip [${act.start}, ${act.finish}] (conflicts)`, messageType: 'info' }));
      }
    });
    steps.push(this.createStep({ message: `Maximum ${count} non-overlapping activities`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  demoIntervalScheduling(steps) {
    return this.demoActivitySelection(steps);
  }
}

export function generateGreedyChoiceSteps(input) { return new GreedyChoiceGenerator().generate(input); }