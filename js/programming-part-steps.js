/**
 * Per-part player steps for Programming lessons (learn-in-parts).
 * When a sub-code part is selected, the stage visualization, Lesson Steps,
 * Output panel and voice narration all follow THIS part's execution — not
 * the final code's. Each part is a list of steps in compact tuple form:
 *   [message, why, outputSoFar, variables?, data?]
 * Steps are shared across languages for a part (the programs print the same
 * output in Java/Python/C++ by design; messages avoid language syntax).
 * Index aligns with PROGRAMMING_CODE_PARTS[slug][lang] part order.
 */

export const PROGRAMMING_PART_STEPS = {

  "how-java-runs": [
    [ // Part 1: method copies a number
      ["n is 10 in main. We call change(n).", "The method receives a copy of the number 10.", "", { n: 10 }],
      ["Inside change(), x becomes 99.", "x is only the copy — changing it changes nothing outside.", "inside change(), x = 99", { x: 99 }],
      ["Back in main, n is printed.", "The caller’s n was never touched. It is still 10.", "inside change(), x = 99\nn after change() = 10", { n: 10, x: 99 }],
    ],
    [ // Part 2: object reference
      ["Box box is created with v = 1.", "box holds the address of one Box object.", "", { v: 1 }, { type: "boxes", varName: "box", items: [["v", 1]] }],
      ["changeBox(box) gives the method the same address.", "For objects, the copy is the address — the same real object.", "", { v: 1 }, { type: "boxes", varName: "box", items: [["v", 1]] }],
      ["Inside, b.v becomes 99.", "Changing through the address changes the one real object.", "", { v: 99 }, { type: "boxes", varName: "box", items: [["v", 99]] }],
      ["main prints box.v.", "Same object, so main sees the change: it is 99.", "box.v after changeBox() = 99", { v: 99 }, { type: "boxes", varName: "box", items: [["v", 99]] }],
    ],
  ],

  "types-casting-scope": [
    [
      ["Three variables are created: age, height and name.", "Each variable is a named box with its own type.", "", { age: 19, height: 5.7 }],
      ["The values are printed, one per line.", "Printing shows what is stored in each box.", "Asha\nage = 19\nheight = 5.7", { age: 19, height: 5.7 }],
    ],
    [
      ["total is 7 and students is 2, both whole numbers.", "Without a cast, 7 / 2 would give the whole-number answer 3.", "", { total: 7, students: 2 }],
      ["The cast (double) forces decimal division: average is 3.5.", "Casting total to double makes the division produce a decimal.", "average = 3.5", { total: 7, students: 2, average: 3.5 }],
      ["Casting 3.9 down to int drops the decimal part: whole is 3.", "Casting to int truncates — it does not round.", "average = 3.5\nwhole = 3", { whole: 3 }],
    ],
  ],

  "operators-conditions": [
    [
      ["marks is 42. The if question is: is 42 at least 40?", "The condition is true, so the if-block runs.", "", { marks: 42 }],
      ["It prints Pass.", "The else-block is skipped because the condition was true.", "Pass", { marks: 42 }],
    ],
    [
      ["day is 3. switch checks which case matches.", "switch jumps straight to the matching case.", "", { day: 3 }],
      ["Case 3 matches, so it prints Wed.", "break stops the switch after this case.", "Wed", { day: 3 }],
      ["Both conditions are true: age is at least 18 AND hasId is true.", "&& needs both sides true for the block to run.", "Wed\nEntry allowed", { age: 20, hasId: true }],
    ],
  ],

  "loops": [
    [
      ["i starts at 1. The loop condition i <= 5 is true.", "The for loop counts: start, condition, step.", "", { i: 1 }],
      ["It prints 1, 2, 3, 4, 5 as i climbs to 5.", "Each round prints the current i, then i increases by 1.", "1 2 3 4 5", { i: 5 }],
      ["i becomes 6. The condition fails, so the loop stops.", "6 <= 5 is false — exit the loop.", "1 2 3 4 5", { i: 6 }],
    ],
    [
      ["n starts at 3. while n > 0 keeps going: it prints 3, 2, 1.", "while repeats until its condition becomes false.", "3 2 1 ", { n: 0 }],
      ["The second loop reaches i = 3 and continue skips the print.", "continue jumps to the next round without printing 3.", "3 2 1 \n1 2 ", { i: 3 }],
      ["At i = 6, break stops the loop for good.", "break exits immediately — numbers after 6 are never printed.", "3 2 1 \n1 2 4 5 ", { i: 6 }],
    ],
  ],

  "methods-recursion": [
    [
      ["main calls add(2, 3).", "Arguments 2 and 3 are handed to the method's parameters.", "", {}],
      ["Inside add, a + b is 5, and return sends 5 back.", "return gives the answer back to the caller.", "2 + 3 = 5", { result: 5 }],
    ],
    [
      ["main calls Calculator.square(4) — no object needed.", "square is static, so it belongs to the class itself.", "", {}],
      ["It returns 16, and main prints it.", "Static methods are called with the class name.", "16", { result: 16 }],
    ],
    [
      ["factorial(4) is called. It needs factorial(3) first.", "The method calls itself with a smaller input.", "", { n: 4 }],
      ["factorial(3) needs factorial(2), which needs factorial(1).", "Each call waits for the smaller one to finish.", "", { n: 1 }],
      ["factorial(1) is the base case: it returns 1.", "The base case stops the chain of calls.", "", { n: 1 }],
      ["The answers multiply back up: 24. main prints 24.", "4 × 3 × 2 × 1 = 24.", "24", { result: 24 }],
    ],
  ],

  "arrays-1d": [
    [
      ["marks holds 80, 75, 92, 60. The loop prints each value.", "marks[i] reads the value at position i.", "marks[0] = 80", { i: 0, sum: 80 }, { type: "array", varName: "marks", array: [80, 75, 92, 60] }],
      ["The loop keeps adding: 80 + 75 + 92 + 60.", "sum is a running total, updated every round.", "marks[0] = 80\nmarks[1] = 75\nmarks[2] = 92\nmarks[3] = 60\ntotal = 307", { sum: 307 }, { type: "array", varName: "marks", array: [80, 75, 92, 60] }],
    ],
    [
      ["best starts as the first value, 80 — the champion.", "We compare every later value against the champion.", "", { best: 80 }, { type: "array", varName: "marks", array: [80, 75, 92, 60] }],
      ["75 does not beat 80. Then 92 beats it and becomes the new best.", "Only a bigger value replaces the champion.", "", { best: 92 }, { type: "array", varName: "marks", array: [80, 75, 92, 60] }],
      ["60 does not beat 92. The loop ends and 92 is printed.", "The champion after every comparison is the maximum.", "highest = 92", { best: 92 }],
    ],
  ],

  "arrays-2d": [
    [
      ["The grid has 2 rows. The outer loop picks row 0.", "grid[r] is one whole row; grid[r][c] is one cell.", "", { r: 0, c: 0 }],
      ["Row 0 prints: 80 75 92. Then row 1 prints: 60 88 71.", "The inner loop walks the columns of the current row.", "80 75 92 \n60 88 71 ", { r: 1, c: 2 }],
    ],
    [
      ["Row 0 adds up: 80 + 75 + 92 = 247.", "rowSum restarts at 0 for each row, then accumulates.", "row 0 total = 247", { rowSum: 247 }],
      ["Row 1 adds up: 60 + 88 + 71 = 219.", "Same inner-loop adding, fresh total for this row.", "row 0 total = 247\nrow 1 total = 219", { rowSum: 219 }],
    ],
  ],

  "strings": [
    [
      ["name is the text Asha. Its length is 4.", "length() counts the characters in the String.", "", { len: 4 }],
      ["charAt(0) gives the first character, A.", "Positions count from 0, like arrays.", "length = 4", {}],
      ["equals compares the actual text and is true.", "For Strings, equals checks the words — == would check addresses.", "length = 4\nfirst letter = A\nsame text? true", {}],
    ],
    [
      ["A StringBuilder starts as Hello.", "Unlike String, a StringBuilder can be changed in place.", "", {}],
      ["append adds ', Asha' to the end.", "append grows the same builder instead of making a new String.", "Hello, Asha", {}],
      ["reverse flips the whole text.", "The builder now reads backwards.", "Hello, Asha\nahsA ,olleH", {}],
    ],
  ],

  "classes-constructors": [
    [ // P1 simple class + object
      ["Student s = new Student() creates one blank object.", "new makes a real object from the class blueprint.", "", {}, { type: "boxes", varName: "s", items: [["name", "(blank)"], ["roll", 0]] }],
      ["s.name becomes Asha and s.roll becomes 42.", "Fields are set directly on this object.", "", {}, { type: "boxes", varName: "s", items: [["name", "Asha"], ["roll", 42]] }],
      ["main prints the object's fields.", "The object carries its own name and roll.", "Asha (42)", {}, { type: "boxes", varName: "s", items: [["name", "Asha"], ["roll", 42]] }],
    ],
    [ // P2 constructor + this
      ["new Student(Asha, 42) runs the constructor automatically.", "The constructor sets up the object at creation time.", "", {}, { type: "boxes", varName: "s", items: [["name", "Asha"], ["roll", 42]] }],
      ["this.name gets the parameter name; this.roll gets the parameter roll.", "this. tells Java: the field, not the parameter with the same name.", "", {}, { type: "boxes", varName: "s", items: [["name", "Asha"], ["roll", 42]] }],
      ["main prints the fields the constructor set.", "No manual setting needed — the object was born ready.", "Asha (42)", {}, { type: "boxes", varName: "s", items: [["name", "Asha"], ["roll", 42]] }],
    ],
    [ // P3 method display
      ["s1 is created, then s1.display() prints s1's values.", "A method call runs the job for that one object.", "Asha (42)", {}, { type: "boxes", varName: "s1", items: [["name", "Asha"], ["roll", 42]] }],
      ["s2 is a different object with its own values.", "Each object carries its own fields — display() reads its own.", "Asha (42)", {}, { type: "boxes", varName: "s2", items: [["name", "Rahul"], ["roll", 7]] }],
      ["s2.display() prints Rahul's values.", "Same method, different object, different output.", "Asha (42)\nRahul (7)", {}, { type: "boxes", varName: "s2", items: [["name", "Rahul"], ["roll", 7]] }],
    ],
    [ // P4 static + two constructors
      ["new Student() uses the no-argument constructor and count becomes 1.", "The no-arg constructor fills blanks, then delegates to the full one.", "Unknown (0)", { count: 1 }, { type: "boxes", varName: "a", items: [["name", "Unknown"], ["roll", 0]] }],
      ["new Student(Asha, 42) makes count 2.", "count is static — one shared copy for the whole class.", "Unknown (0)\nAsha (42)", { count: 2 }, { type: "boxes", varName: "b", items: [["name", "Asha"], ["roll", 42]] }],
      ["Student.count is printed through the class.", "There is only one count, shared by every object.", "Unknown (0)\nAsha (42)\nobjects made = 2", { count: 2 }],
    ],
  ],

  "encapsulation-inheritance": [
    [ // P1 recap direct fields
      ["Account a is created and its fields are set directly.", "Recap: public fields can be changed by anyone, from anywhere.", "", {}, { type: "boxes", varName: "a", items: [["owner", "Asha"], ["balance", 1000]] }],
      ["a.balance grows by 500 — set directly from main.", "Nothing stops outside code from changing the balance to anything.", "Asha has 1500.0", { balance: 1500 }, { type: "boxes", varName: "a", items: [["owner", "Asha"], ["balance", 1500]] }],
    ],
    [ // P2 private + getter/setter
      ["setOwner and setBalance store values inside the locked fields.", "private means only Account's own methods can touch the fields.", "", {}, { type: "boxes", varName: "a", items: [["owner", "Asha"], ["balance", 1000]] }],
      ["deposit(500) adds through the class's own method.", "Outside code asks nicely through methods instead of grabbing fields.", "", { balance: 1500 }, { type: "boxes", varName: "a", items: [["owner", "Asha"], ["balance", 1500]] }],
      ["getOwner and getBalance read the values back for printing.", "Getters are the controlled window for reading private data.", "Asha has 1500.0", { balance: 1500 }],
    ],
    [ // P3 extends + super
      ["new SavingsAccount(Asha, 1000) starts — super(owner, balance) runs first.", "super calls the parent constructor to set up the inherited part.", "", {}, { type: "boxes", varName: "s", items: [["owner", "Asha"], ["balance", 1000]] }],
      ["applyInterest deposits 4% of the balance: 1000 grows by 40.", "The child reuses the parent's deposit and getters for free.", "", { balance: 1040 }, { type: "boxes", varName: "s", items: [["owner", "Asha"], ["balance", 1040]] }],
      ["printInfo is inherited from Account, so s.printInfo() works.", "Everything public in the parent is available in the child.", "Asha has 1040.0", { balance: 1040 }, { type: "boxes", varName: "s", items: [["owner", "Asha"], ["balance", 1040]] }],
    ],
    [ // P4 overriding
      ["Account a actually holds a SavingsAccount object. withdraw(4950) is called.", "The reference is Account, but the real object is SavingsAccount.", "", {}, { type: "boxes", varName: "a", items: [["owner", "Asha"], ["balance", 5000]] }],
      ["The child's withdraw runs first: 5000 − 4950 leaves 50, below the 100 reserve — refused.", "Overriding: the child's version of withdraw is used, and it says no.", "false", { balance: 5000 }],
      ["withdraw(1000) passes the reserve check, so it reuses super.withdraw.", "super.withdraw runs the parent logic the child chose to reuse.", "false\ntrue\nbalance = 4000.0", { balance: 4000 }, { type: "boxes", varName: "a", items: [["owner", "Asha"], ["balance", 4000]] }],
    ],
  ],

  "abstraction-polymorphism": [
    [
      ["Shape s is a plain object named Blob.", "A normal class: describe() prints name and area().", "", {}, { type: "boxes", varName: "s", items: [["name", "Blob"], ["area()", 0]] }],
      ["describe() prints Blob area=0.0.", "The placeholder area() just returns 0 for now.", "Blob area=0.0", {}],
    ],
    [
      ["Circle c = new Circle(2). super(Circle) sets the name first.", "The child constructor runs the parent setup with super(...).", "", {}, { type: "boxes", varName: "c", items: [["name", "Circle"], ["r", 2]] }],
      ["c.describe() calls area() — Circle's own version gives π×2×2.", "Circle fulfilled the abstract promise with its own formula.", "Circle area=12.566370614359172", { r: 2 }],
    ],
    [
      ["The array holds a Circle and a Rectangle, both as Shape references.", "One parent type in the array, two different real objects.", "", {}, { type: "boxes", varName: "shapes[0]", items: [["real object", "Circle"]] }],
      ["The loop calls describe() on the first — Circle's area runs.", "Polymorphism: the real object's method is chosen at run time.", "Circle area=12.566370614359172", { r: 2 }],
      ["describe() on the second runs Rectangle's area: 4×5 = 20.", "Same loop, same call — different behaviour per object.", "Circle area=12.566370614359172\nRectangle area=20.0", { w: 4, h: 5 }],
    ],
  ],

  "library-system": [
    [
      ["An empty list of books is created.", "ArrayList<Book> holds Book objects, not text.", "", {}, { type: "array", varName: "books", array: ["(empty)"] }],
      ["Two books are added. The loop prints both titles.", "Each Book object carries its own title field.", "Java Basics\nDSA Handbook", {}, { type: "array", varName: "books", array: ["Java Basics", "DSA Handbook"] }],
    ],
    [
      ["Library lib is created with its own list inside.", "The Library class wraps the list and offers jobs like addBook.", "", {}],
      ["addBook stores both books inside the library.", "main no longer touches the raw list — the class does it.", "", {}],
      ["findBook(Java Basics) walks the list and returns that book.", "Search compares each title until it matches.", "found: Java Basics", {}],
    ],
  ],

  "collections-overview": [
    [
      ["names gets Asha, then Rahul, then Meera.", "add() appends each value at the end, positions 0, 1, 2.", "", {}, { type: "array", varName: "names", array: ["Asha", "Rahul", "Meera"] }],
      ["remove(0) deletes Asha; everyone shifts one position left.", "remove by index — later values move up.", "[Rahul, Meera]", {}, { type: "array", varName: "names", array: ["Rahul", "Meera"] }],
      ["get(0) now reads Rahul, the new first element.", "After removal, position 0 holds a different value.", "[Rahul, Meera]\nfirst now = Rahul", {}],
    ],
    [
      ["HashSet add(Asha) returns true — first time seen.", "A set keeps only unique values.", "true", {}],
      ["add(Asha) again returns false — already present.", "Duplicates are rejected by the set itself.", "true\nfalse\ntrue", {}],
      ["marks.put(Asha, 80), then get(Asha) reads 80 back.", "A map stores key → value pairs for lookup by key.", "true\nfalse\ntrue\nAsha got 80", {}],
    ],
  ],

  "list-iteration": [
    [
      ["The list holds 3, 8, 5. The for-each loop visits each one.", "for (int n : nums) reads values without index numbers.", "", { sum: 0 }, { type: "array", varName: "nums", array: [3, 8, 5] }],
      ["Sum accumulates 3 + 8 + 5 and prints 16.", "Reading-only loops are what for-each is for.", "sum = 16", { sum: 16 }],
    ],
    [
      ["The iterator reads 3 (odd — keep), then 8 (even — remove safely).", "it.remove() deletes the current item without breaking the walk.", "", {}, { type: "array", varName: "nums", array: [3, 5] }],
      ["12 is also removed. The list is printed.", "Only the odd values survive the iterator pass.", "[3, 5]", {}, { type: "array", varName: "nums", array: [3, 5] }],
    ],
  ],

  "hashmap-frequency": [
    [
      ["put(Asha, 80) and put(Rahul, 75) store two pairs.", "Each key (a name) points to one value (marks).", "", {}, { type: "map", varName: "marks", entries: [["Asha", 80], ["Rahul", 75]] }],
      ["get(Asha) returns 80 and the whole map is printed.", "Lookup by key is the map's whole job.", "Asha = 80\n{Asha=80, Rahul=75}", {}, { type: "map", varName: "marks", entries: [["Asha", 80], ["Rahul", 75]] }],
    ],
    [
      ["eat is counted: first time 1, then 2, then 3.", "getOrDefault reads the old count (0 if missing), put writes count + 1.", "", {}, { type: "map", varName: "freq", entries: [["eat", 3]] }],
      ["After all five words, the map is the frequency table.", "tea appears once, tan appears once, eat appears three times.", "{eat=3, tea=1, tan=1}", {}, { type: "map", varName: "freq", entries: [["eat", 3], ["tea", 1], ["tan", 1]] }],
    ],
  ],

  "queue-deque-pq": [
    [
      ["Asha, Rahul and Meera join the queue in that order.", "offer() always joins at the back of the line.", "", {}, { type: "array", varName: "q", array: ["Asha", "Rahul", "Meera"] }],
      ["peek() shows the front: Asha — first in, first served.", "peek looks without removing.", "front = Asha", {}],
      ["poll() serves Asha. The front becomes Rahul.", "poll removes from the front — FIFO order.", "front = Asha\nserved = Asha\nnow front = Rahul", {}, { type: "array", varName: "q", array: ["Rahul", "Meera"] }],
    ],
    [
      ["5, 2 and 8 are added — but the queue keeps the smallest at the front.", "A PriorityQueue orders by value, not by arrival.", "", {}, { type: "array", varName: "pq", array: [2, 5, 8] }],
      ["peek() reads 2, the smallest. poll() removes 2, then 5.", "poll always takes the current smallest first.", "smallest = 2\n2\n5", {}],
    ],
  ],

  "stack-complete": [
    [
      ["10, 20 and 30 are pushed. 30 sits on top.", "push() puts each new value on the top of the pile.", "", { top: 30 }, { type: "array", varName: "s", array: [10, 20, 30] }],
      ["peek() reads 30 without removing it.", "peek looks at the top plate only.", "top = 30", { top: 30 }],
      ["pop() removes and returns 30. The new top is 20.", "Last in, first out — the top comes off first.", "top = 30\npopped = 30\ntop now = 20", { top: 20 }, { type: "array", varName: "s", array: [10, 20] }],
    ],
    [
      ["Our own stack: push(10), push(20). top points at 20.", "top is the index of the highest filled slot.", "", { top: 1 }, { type: "array", varName: "data", array: [10, 20, "·", "·", "·"] }],
      ["peek() reads data[top] = 20. pop() returns 20 and top drops to 0.", "pop reads the top slot, then moves top down by one.", "20\n20", { top: 0 }],
      ["peek() now reads the new top, 10.", "Exactly like the ready-made Stack — built from an array and one marker.", "20\n20\n10", { top: 0 }, { type: "array", varName: "data", array: [10, 20, "·", "·", "·"] }],
    ],
  ],

  "exceptions": [
    [
      ["Inside try, 10 / 0 is attempted and fails immediately.", "Division by zero throws ArithmeticException — control jumps to catch.", "", {}],
      ["catch prints the problem, then the program continues after the block.", "catch handles the error so the program does not crash.", "caught: cannot divide by zero\nprogram still running", {}],
    ],
    [
      ["checkAge(-1) throws an IllegalArgumentException with a message.", "throw deliberately creates the error when input is unacceptable.", "", {}],
      ["catch prints the message. finally runs no matter what.", "finally always runs — cleanup and last words live here.", "caught: age cannot be negative\nfinally always runs", {}],
    ],
  ],

  "generics": [
    [
      ["The plain Box stores 42 as an Object.", "Object can hold anything — including the wrong type.", "", {}, { type: "boxes", varName: "box", items: [["value", 42]] }],
      ["get() returns Object, so we cast it back to Integer to use it.", "The cast is needed because Object has forgotten the real type.", "42", {}],
    ],
    [
      ["Box<Integer> promises only Integers inside.", "The <T> placeholder is replaced by Integer for this box.", "", {}, { type: "boxes", varName: "numbers", items: [["value", 42]] }],
      ["get() returns an Integer directly — no cast. A Box<String> works the same way.", "Type safety is checked before the program runs, not during.", "42\nhello", {}],
    ],
  ],

  "lambdas-streams": [
    [
      ["The loop visits 3, 8, 5, 12 and checks each one: is it even?", "Plain loop baseline — same job the stream will do next.", "", { n: 3 }, { type: "array", varName: "nums", array: [3, 8, 5, 12] }],
      ["Only 8 and 12 pass the check and are printed.", "The if inside the loop filters the values.", "8 12 ", {}],
    ],
    [
      ["filter(n -> n even) keeps 8 and 12 from the stream.", "The lambda n -> ... is a tiny inline function used as the filter test.", "", {}],
      ["map doubles each kept value: 16 and 24. collect gathers them into a list.", "Pipeline reads left to right: keep, change, collect.", "[16, 24]", {}],
    ],
  ],

  "jvm-memory": [
    [
      ["main starts, then calls greet(). A new stack frame is pushed for greet.", "Each call gets its own frame with its own local variables.", "main starts", {}],
      ["greet prints Hello, Asha. Then greet returns and its frame disappears.", "Local name lived and died inside greet's frame.", "main starts\nHello, Asha", {}],
      ["Back in main: main ends.", "When main returns, the whole stack is empty.", "main starts\nHello, Asha\nmain ends", {}],
    ],
    [
      ["s1 points to one Student object on the heap, named Asha.", "new creates the object on the heap; s1 holds its address.", "", {}, { type: "boxes", varName: "s1 → object", items: [["name", "Asha"]] }],
      ["s2 = s1 copies the address. s2.name becomes Rahul.", "Both references point at the SAME heap object.", "", {}, { type: "boxes", varName: "s1/s2 → same object", items: [["name", "Rahul"]] }],
      ["Printing s1.name gives Rahul.", "One object, two addresses — change one, both see it.", "Rahul", {}],
    ],
  ],

  "threads": [
    [
      ["t.run() is called directly by main.", "Calling run() yourself is an ordinary method call on the same thread.", "task running", {}],
      ["main continues right after — everything ran in order on one thread.", "No new thread exists yet; start() is what creates one.", "task running\nmain finished", {}],
    ],
    [
      ["thread.start() begins a new thread, which calls run() itself.", "start() creates the thread; run() is just the job it executes.", "task running on Thread-0", {}],
      ["main prints finished — the two threads raced, and here main came second.", "With real threads the print order can swap run to run.", "task running on Thread-0\nmain finished", {}],
    ],
    [
      ["Two threads each increment the shared counter 1000 times.", "Without synchronized, increments could collide and be lost.", "", { count: 0 }],
      ["synchronized lets only one thread increment at a time. join() waits for both.", "The lock makes each increment atomic — no lost updates.", "", { count: 1000 }],
      ["After both joins, the count is exactly 2000.", "1000 + 1000, with nothing lost to the race.", "count = 2000", { count: 2000 }],
    ],
  ],

  "packages-files-debug": [
    [
      ["Files.writeString writes 'Hello, file!' to note.txt.", "The text leaves the program and lands in a real file on disk.", "", {}],
      ["main confirms where it wrote.", "Path.of(note.txt) is the file's address.", "written to note.txt", {}],
    ],
    [
      ["readAllLines reads note.txt back into a list of lines.", "The file written in part 1 is read as text lines.", "", {}],
      ["The loop prints line 1: Hello, file!", "Each line is printed with its number.", "1: Hello, file!", {}],
    ],
  ],

  "build-test-backend": [
    [
      ["add(2, 3) is called and returns 5.", "The method does its small job.", "", { result: 5 }],
      ["The check compares result with the expected 5: PASS.", "A test is code that checks code — expected vs actual.", "PASS: add(2,3) = 5", { result: 5 }],
    ],
    [
      ["getBook(1) finds book 1 and returns 200 OK with its title.", "A backend method: request in, response with status out.", "200 OK: Java Basics", {}],
      ["getBook(9) finds nothing and returns 404 Not Found.", "Missing resources get their own status — not a crash.", "200 OK: Java Basics\n404 Not Found", {}],
    ],
  ],
};
