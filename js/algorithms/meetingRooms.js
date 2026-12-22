/**
 * Meeting Rooms I & II Step Generator
 */

class MeetingRoomsGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { intervals, mode } = this.parseInput(input);
    const arr = intervals || [[0,30],[5,10],[15,20]];
    
    if (mode === 'rooms2') {
      return this.demoMeetingRooms2(arr, steps);
    }
    return this.demoMeetingRooms1(arr, steps);
  }
  
  parseInput(input) { return { intervals: input?.intervals || [[0,30],[5,10],[15,20]], mode: input?.mode || 'rooms1' }; }
  
  demoMeetingRooms1(arr, steps) {
    const intervals = [...arr].sort((a,b) => a[0] - b[0]);
    let canAttend = true;
    
    steps.push(this.createStep({ message: `Meeting Rooms I: Can attend all meetings?`, messageType: 'info', description: 'Sort by start. If any meeting starts before previous ends → conflict.' }));
    
    for (let i = 1; i < intervals.length; i++) {
      if (intervals[i][0] < intervals[i-1][1]) {
        canAttend = false;
        steps.push(this.createStep({ message: `Conflict: [${intervals[i-1]}] overlaps [${intervals[i]}]`, messageType: 'danger', highlights: ['found'] }));
        break;
      } else {
        steps.push(this.createStep({ message: `[${intervals[i-1]}] and [${intervals[i]}] OK`, messageType: 'success' }));
      }
    }
    steps.push(this.createStep({ message: canAttend ? 'Can attend all meetings' : 'Cannot attend all', messageType: canAttend ? 'success' : 'danger', highlights: ['complete'] }));
    return steps;
  }
  
  demoMeetingRooms2(arr, steps) {
    const starts = arr.map(([s]) => s).sort((a,b) => a-b);
    const ends = arr.map(([,e]) => e).sort((a,b) => a-b);
    let rooms = 0, maxRooms = 0, i = 0, j = 0;
    
    steps.push(this.createStep({ message: `Meeting Rooms II: Min rooms needed`, messageType: 'info', description: 'Two pointers on sorted starts/ends. If start < end → need room. Else free room.' }));
    
    while (i < starts.length) {
      if (starts[i] < ends[j]) {
        rooms++;
        maxRooms = Math.max(maxRooms, rooms);
        steps.push(this.createStep({ message: `Meeting starts at ${starts[i]}, need room. Rooms: ${rooms}`, messageType: 'info' }));
        i++;
      } else {
        rooms--;
        steps.push(this.createStep({ message: `Meeting ends at ${ends[j]}, free room. Rooms: ${rooms}`, messageType: 'success' }));
        j++;
      }
    }
    steps.push(this.createStep({ message: `Min rooms required: ${maxRooms}`, messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
}

export function generateMeetingRoomsSteps(input) { return new MeetingRoomsGenerator().generate(input); }