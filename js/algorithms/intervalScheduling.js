/**
 * Interval Scheduling / Merge Intervals Step Generator
 */

class IntervalSchedulingGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { intervals, mode } = this.parseInput(input);
    const arr = intervals || [[1,3],[2,6],[8,10],[15,18]];
    
    if (mode === 'merge') {
      return this.demoMergeIntervals(arr, steps);
    }
    return this.demoIntervalScheduling(arr, steps);
  }
  
  parseInput(input) { return { intervals: input?.intervals || [[1,3],[2,6],[8,10],[15,18]], mode: input?.mode || 'schedule' }; }
  
  demoIntervalScheduling(arr, steps) {
    const intervals = arr.map(([s,f],i) => ({s,f,i})).sort((a,b) => a.f - b.f);
    let lastEnd = -Infinity, count = 0, selected = [];
    
    steps.push(this.createStep({ message: `Interval Scheduling (max non-overlapping)`, messageType: 'info', description: 'Greedy: sort by end time, pick earliest ending that does not overlap.' }));
    
    intervals.forEach(int => {
      if (int.s >= lastEnd) {
        selected.push(int);
        lastEnd = int.f;
        count++;
        steps.push(this.createStep({ message: `Select [${int.s}, ${int.f}]`, messageType: 'success' }));
      } else {
        steps.push(this.createStep({ message: `Skip [${int.s}, ${int.f}] (overlaps)`, messageType: 'info' }));
      }
    });
    steps.push(this.createStep({ message: `Max ${count} intervals: ${selected.map(s => `[${s.s},${s.f}]`).join(', ')}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  demoMergeIntervals(arr, steps) {
    const intervals = [...arr].sort((a,b) => a[0] - b[0]);
    const merged = [];
    let current = [...intervals[0]];
    
    steps.push(this.createStep({ message: `Merge Overlapping Intervals`, messageType: 'info', description: 'Sort by start. If current overlaps next, merge. Else push current, start new.' }));
    
    for (let i = 1; i < intervals.length; i++) {
      if (intervals[i][0] <= current[1]) {
        current[1] = Math.max(current[1], intervals[i][1]);
        steps.push(this.createStep({ message: `Merge [${intervals[i][0]}, ${intervals[i][1]}] into [${current[0]}, ${current[1]}]`, messageType: 'info' }));
      } else {
        merged.push([...current]);
        steps.push(this.createStep({ message: `Push [${current[0]}, ${current[1]}], start new [${intervals[i][0]}, ${intervals[i][1]}]`, messageType: 'success' }));
        current = [...intervals[i]];
      }
    }
    merged.push(current);
    steps.push(this.createStep({ message: `Merged: ${merged.map(m => `[${m[0]},${m[1]}]`).join(', ')}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateIntervalSchedulingSteps(input) { return new IntervalSchedulingGenerator().generate(input); }