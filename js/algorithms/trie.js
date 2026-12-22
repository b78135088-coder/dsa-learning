/**
 * Trie (Prefix Tree) Step Generator
 */

class TrieGenerator {
  createStep(overrides = {}) {
    return { line: null, variables: {}, data: null, pointers: {}, message: '', messageType: 'info', output: '', highlights: [], description: '', metadata: {}, ...overrides };
  }
  
  generate(input) {
    const steps = [];
    const { words, searchWord } = this.parseInput(input);
    const ws = words || ["apple", "app", "apricot", "banana"];
    const search = searchWord || "app";
    
    steps.push(this.createStep({ message: `Trie: Insert [${ws.join(', ')}]`, messageType: 'info', description: 'Each node = character. Path from root = prefix. isEnd marks complete word.' }));
    
    const root = { children: {}, isEnd: false };
    const insert = (word) => {
      let node = root;
      for (const ch of word) {
        if (!node.children[ch]) node.children[ch] = { children: {}, isEnd: false };
        node = node.children[ch];
        steps.push(this.createStep({ message: `Insert '${ch}'`, messageType: 'info' }));
      }
      node.isEnd = true;
      steps.push(this.createStep({ message: `Mark end of "${word}"`, messageType: 'success' }));
    };
    
    ws.forEach(insert);
    
    // Search
    steps.push(this.createStep({ message: `Search "${search}"`, messageType: 'info' }));
    let node = root, found = true;
    for (const ch of search) {
      if (!node.children[ch]) { found = false; break; }
      node = node.children[ch];
    }
    if (found && node.isEnd) steps.push(this.createStep({ message: `"${search}" found as complete word`, messageType: 'success' }));
    else if (found) steps.push(this.createStep({ message: `"${search}" is a prefix but not a complete word`, messageType: 'info' }));
    else steps.push(this.createStep({ message: `"${search}" not found`, messageType: 'danger' }));
    
    steps.push(this.createStep({ message: 'Trie operations complete', messageType: 'success', highlights: ['complete'] }));
    return steps;
  }
  
  parseInput(input) { return { words: input?.words || ["apple", "app", "apricot", "banana"], searchWord: input?.searchWord || "app" }; }
}

export function generateTrieSteps(input) { return new TrieGenerator().generate(input); }