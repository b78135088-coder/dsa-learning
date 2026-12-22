/**
 * Course Schedule Step Generator
 * Cycle detection in directed graph (topological sort)
 */

class CourseScheduleGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { numCourses, prerequisites } = this.parseInput(input);
    const n = numCourses || 4;
    const edges = prerequisites || [[1,0],[2,0],[3,1],[3,2]];
    
    const adj = new Map();
    const indegree = Array(n).fill(0);
    
    edges.forEach(([a,b]) => {
      if (!adj.has(b)) adj.set(b, []);
      adj.get(b).push(a);
      indegree[a]++;
    });
    
    steps.push(this.createStep({ message: `Course Schedule: ${n} courses, prerequisites = ${edges.map(e => e.join('→')).join(', ')}`, messageType: 'info', description: 'Can finish all courses? = Is there a valid topological order? = No cycle in directed graph.' }));
    
    const queue = [];
    for (let i = 0; i < n; i++) if (indegree[i] === 0) queue.push(i);
    
    let count = 0;
    while (queue.length) {
      const u = queue.shift();
      count++;
      steps.push(this.createStep({ message: `Take course ${u} (indegree 0). Completed: ${count}/${n}`, messageType: 'success' }));
      for (const v of adj.get(u) || []) {
        indegree[v]--;
        if (indegree[v] === 0) queue.push(v);
      }
    }
    
    steps.push(this.createStep({ message: count === n ? `All ${n} courses can be completed!` : `Cycle detected. Cannot complete all courses.`, messageType: count === n ? 'success' : 'danger', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { numCourses: input?.numCourses || 4, prerequisites: input?.prerequisites || [[1,0],[2,0],[3,1],[3,2]] }; }
}

export function generateCourseScheduleSteps(input) { return new CourseScheduleGenerator().generate(input); }