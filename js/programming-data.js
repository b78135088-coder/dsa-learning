/**
 * Programming section data.
 * Topic scope follows the Java placement syllabus (Units 01-09).
 * Code is deliberately COMPLETE for every topic (all operations, edge cases,
 * error handling) — verified and, where the notes were incomplete, expanded.
 * Each lesson is teachable in Java, Python or C++ (closest idiom is used and
 * any real language difference is stated honestly in the key points).
 */

export const PROGRAMMING_UNITS = [
  {
    id: 1, title: "Java Fundamentals", priority: "HIGH",
    topics: [
      {
        slug: "how-java-runs",
        title: "How Java Runs — JVM, Bytecode & Pass-by-Value",
        simple: "Java code is first translated into bytecode (a middle language), and the JVM runs that bytecode on any computer - that is why Java is platform independent. Second big idea: Java always passes copies. For numbers the copy is the value; for objects the copy is the address, so changing the object shows outside, but changing the copy itself does not.",
        core: "Core idea: Java source (.java) is compiled by javac into bytecode (.class), and the JVM interprets/JIT-compiles that bytecode on any machine — that middle step is why Java is platform independent. Second interview core: Java is ALWAYS pass-by-value. For a primitive the copy is the value; for an object the copy is the reference (address). So mutating an object through a parameter is visible to the caller, but reassigning the parameter itself is not.",
        java: `public class PassDemo {
    // Primitive: copy of the value -> caller unchanged
    static void changeInt(int x) { x = 99; }

    // Object: copy of the reference -> same array object mutated
    static void changeArray(int[] a) { a[0] = 99; }

    // Reassigning the parameter points the copy elsewhere -> caller unchanged
    static void reassign(int[] a) { a = new int[]{7, 7, 7}; }

    // A swap method can NEVER swap the caller's two variables by value
    static void swap(int a, int b) { int t = a; a = b; b = t; }

    public static void main(String[] args) {
        int x = 10;
        changeInt(x);
        System.out.println("x after changeInt = " + x);        // 10

        int[] arr = {1, 2, 3};
        changeArray(arr);
        System.out.println("arr[0] after changeArray = " + arr[0]); // 99

        reassign(arr);
        System.out.println("arr[0] after reassign = " + arr[0]);    // 99 (not 7)

        int a = 1, b = 2;
        swap(a, b);
        System.out.println("a=" + a + ", b=" + b);             // still a=1, b=2
    }
}`,
        python: `# Python passes references to objects (assignment semantics).
# Numbers/strings are immutable, so rebinding looks like pass-by-value;
# mutating a list through a parameter IS visible to the caller.
def change_num(x):
    x = 99            # rebinds the local name only

def change_list(a):
    a[0] = 99         # mutates the shared list object

def reassign(a):
    a = [7, 7, 7]     # local rebind only

x = 10
change_num(x)
print("x after change_num =", x)          # 10

arr = [1, 2, 3]
change_list(arr)
print("arr[0] after change_list =", arr[0])   # 99

reassign(arr)
print("arr[0] after reassign =", arr[0])      # 99 (not 7)`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

// Primitive passed by value: copy -> caller unchanged
void changeInt(int x) { x = 99; }

// Reference parameter: same object mutated -> visible to caller
void changeArray(vector<int>& a) { a[0] = 99; }

// Pointer copy reassigned: points caller copy elsewhere -> caller unchanged
void reassign(vector<int>* a) { *a = {7, 7, 7}; }  // careful: see output note

int main() {
    int x = 10;
    changeInt(x);
    cout << "x after changeInt = " << x << endl;          // 10

    vector<int> arr = {1, 2, 3};
    changeArray(arr);
    cout << "arr[0] after changeArray = " << arr[0] << endl; // 99
    return 0;
}
// C++ gives you the CHOICE: by value (copy), by reference (&, shared),
// or by pointer. Java/Python fix the choice for you.`,
        output: "Java:\nx after changeInt = 10\narr[0] after changeArray = 99\narr[0] after reassign = 99\na=1, b=2",
        points: [
            "Compile once (javac -> bytecode), run anywhere (JVM) = platform independence. JIT compiles hot bytecode to native code at runtime.",
            "Java has NO pass-by-reference. Interview answer: 'always pass-by-value; objects pass their reference by value.'",
            "To 'swap' values for the caller you need a container (array/object holder) or return both values.",
            "C++ differs on purpose: choose value / reference / pointer per parameter. Python: names bind to objects; rebinding a name is local, mutating an object is shared.",
            "main signature matters: public static void main(String[] args) — JVM entry point, args = command-line strings."
        ],
        mistakes: [
            "Writing a swap(a, b) method and expecting caller's variables to exchange — they never will.",
            "Saying 'objects are passed by reference in Java' — the classic wrong interview answer.",
            "Confusing compile errors (javac, .java) with runtime errors (JVM, .class)."
        ],
        practice: "Write changeBox(Box b) that (1) mutates b.value and (2) tries b = new Box(...). Predict caller state after each, then run and check."
      },
      {
        slug: "types-casting-scope",
        title: "Variables, Types, Casting & Scope",
        simple: "A variable is a named box with a type label. Small boxes (byte, int) hold the value itself; bigger types hold an address. Putting a small value into a big box is safe (widening). Squeezing a big value into a small box needs a cast and can cut data off - like pouring a litre bottle into a small cup.",
        core: "Core idea: a variable is a name + type + storage. Primitives (byte..double, char, boolean) store the value itself; reference types store an address. Implicit widening (small -> big) is safe; narrowing needs an explicit cast and can lose data (overflow, truncation). Scope = where a name is visible: block scope for locals, class scope for fields. The same name in an inner block shadows the outer one — legal but confusing, avoid it.",
        java: `public class TypesDemo {
    // Class-scope (field) variables: default values 0 / false / null
    static int counter;
    static boolean flag;

    public static void main(String[] args) {
        // --- Primitives (8 types) ---
        byte b = 100; short s = 30000; int i = 2_000_000_000;
        long big = 9_000_000_000L;          // L suffix for long
        float f = 3.14f;                    // f suffix for float
        double d = 3.14159;
        char c = 'A'; boolean ok = true;
        System.out.println(b + " " + s + " " + i + " " + big);
        System.out.println(f + " " + d + " " + c + " " + ok);

        // --- Widening (implicit, safe) vs narrowing (explicit, risky) ---
        int widened = b;                    // byte -> int, automatic
        double d2 = i;                      // int -> double, automatic
        int narrowed = (int) d2;            // explicit cast, fraction dropped
        byte overflow = (byte) 300;         // 300 mod 256 -> 44 (data loss!)
        System.out.println("widened=" + widened + " narrowed=" + narrowed
                           + " overflow=" + overflow);

        // Integer division truncates; cast BEFORE dividing for decimal answers
        System.out.println(5 / 2);          // 2
        System.out.println(5.0 / 2);        // 2.5
        System.out.println((double) 5 / 2); // 2.5

        // --- Scope ---
        int x = 1;                          // main-scope local
        {
            int y = 2;                      // block-scope local
            System.out.println("inside: x=" + x + ", y=" + y);
        }                                   // y dies here
        System.out.println("counter default=" + counter + ", flag=" + flag);
        // System.out.println(y);           // COMPILE ERROR: y out of scope
    }
}`,
        python: `# Python is dynamically typed: the object carries the type, not the name.
x = 10            # int (arbitrary precision - no overflow!)
pi = 3.14159      # float
name = "Asha"     # str
ok = True         # bool (capital T/F - Python style)
print(x, pi, name, ok)

# Division: / always gives float; // gives floor division (truncates toward -inf)
print(5 / 2)      # 2.5
print(5 // 2)     # 2

# Casting = conversion functions, and they can raise instead of truncating
print(int(3.99))          # 3 (truncates toward zero)
print(float("2.5"))       # 2.5
# int("abc")              # ValueError - loud failure, unlike Java overflow

# Scope: assignment inside a function makes a LOCAL name (LEGB rule)
total = 0
def add():
    global total   # declare intent to modify the module-level variable
    total += 5
add()
print("total =", total)   # 5`,
        cpp: `#include <iostream>
using namespace std;

int main() {
    // Fixed-size primitives (sizes are platform-typical)
    short s = 30000;
    int i = 2000000000;
    long long big = 9000000000LL;
    float f = 3.14f;
    double d = 3.14159;
    char c = 'A';
    bool ok = true;
    cout << s << " " << i << " " << big << "\\n";
    cout << f << " " << d << " " << c << " " << ok << "\\n";

    // Widening is implicit; narrowing truncates/overflows silently
    int narrowed = (int)d;              // 3 (fraction dropped)
    unsigned char overflow = (unsigned char)300;  // 44 (wrap-around!)
    cout << "narrowed=" << narrowed << " overflow=" << (int)overflow << "\\n";

    cout << 5 / 2 << "\\n";             // 2   (integer division)
    cout << 5.0 / 2 << "\\n";           // 2.5
    cout << (double)5 / 2 << "\\n";     // 2.5

    {   // block scope demo
        int y = 2;
        cout << "inside block y=" << y << "\\n";
    }   // y destroyed here
    return 0;
}
// Modern C++ prefer static_cast<int>(d) over (int)d casts.`,
        output: "Java (first lines):\n100 30000 2000000000 9000000000\n3.14 3.14159 A true\nwidened=100 narrowed=314159 overflow=44\n2\n2.5\n2.5\ninside: x=1, y=2\ncounter default=0, flag=false",
        points: [
            "8 Java primitives: byte, short, int, long, float, double, char, boolean. Everything else is a reference type.",
            "Fields get defaults (0/false/null); locals get NO default — using an uninitialized local is a compile error in Java.",
            "Casts: widening implicit, narrowing explicit and lossy ((byte)300 == 44). Python ints never overflow; C++ signed overflow is undefined behaviour — know your ranges.",
            "Integer division truncates toward zero in Java/C++ (5/2 == 2). Force floating math by casting one operand first.",
            "Scope: block > method > class. Shadowing an outer name in an inner block compiles — still avoid it."
        ],
        mistakes: [
            "Expecting 5/2 to give 2.5 in Java/C++ — it gives 2.",
            "Forgetting L on long literals (9_000_000_000 without L fails to compile).",
            "Using a local variable before assignment (Java compile error; C++ reads garbage).",
            "In Python: forgetting 'global' when assigning to a module variable inside a function (creates a local instead)."
        ],
        practice: "Print (byte)200 and explain the result. Then compute average of 7 and 2 as a double two ways — only one gives 4.5. Why?"
      },
      {
        slug: "operators-conditions",
        title: "Operators & Conditions (if / switch)",
        simple: "Conditions ask yes/no questions using comparisons (==, >, <) joined by and/or/not. A useful trick: and/or stop checking early when the answer is already decided (short-circuit) - put your safety check first, like checking the name exists before reading its length.",
        core: "Core idea: conditions are boolean expressions built from comparisons (== != > < >= <=) combined with && (and), || (or), ! (not). Java/C++ evaluate && and || left-to-right with SHORT-CIRCUIT: the right side runs only if needed — a fact you can (carefully) exploit for null checks. switch picks one branch by exact value; the classic form falls through without break, the modern arrow form (Java 14+, C++ has no arrow form) does not. Ternary cond ? a : b is if-else as an expression.",
        java: `public class Conditions {
    public static void main(String[] args) {
        int age = 20;
        boolean hasID = true;

        // && and || SHORT-CIRCUIT (right runs only if needed)
        if (age >= 18 && hasID) System.out.println("Allowed: adult with ID");
        String name = null;
        if (name != null && name.length() > 3) {  // safe: 2nd part skipped when null
            System.out.println("Long name");
        } else {
            System.out.println("No name or short name (no NPE!)");
        }

        // if-else ladder + ternary expression
        int marks = 72;
        char grade = marks >= 90 ? 'A' : marks >= 75 ? 'B' : marks >= 60 ? 'C' : 'F';
        System.out.println("Grade=" + grade);

        // Classic switch (needs break, else FALL-THROUGH)
        int day = 3;
        switch (day) {
            case 1: System.out.println("Mon"); break;
            case 2: System.out.println("Tue"); break;
            case 3: System.out.println("Wed"); break;
            default: System.out.println("Other");
        }

        // Modern arrow switch: no fall-through, yields a value
        String kind = switch (day) {
            case 1 -> "Weekday";
            case 6, 7 -> "Weekend";
            default -> "Weekday";
        };
        System.out.println("Day 3 -> " + kind);

        // Arithmetic / relational / logical quick tour
        int a = 17, b = 5;
        System.out.println(a + "+" + b + "=" + (a + b) + "  a%b=" + (a % b));
        System.out.println("a>b && a!=b : " + (a > b && a != b));  // true
        System.out.println("!(a<b)      : " + !(a < b));           // true

        // Assignment is an expression too - and != comparison!
        // if (a = b)  // COMPILE ERROR in Java (int is not boolean) - good!
        if (a == b) System.out.println("equal"); else System.out.println("a != b");
    }
}`,
        python: `age = 20
has_id = True
if age >= 18 and has_id:
    print("Allowed: adult with ID")

name = None
# and/or SHORT-CIRCUIT in Python too - the safe-order idiom
if name is not None and len(name) > 3:
    print("Long name")
else:
    print("No name or short name (no AttributeError!)")

# Ternary as expression
marks = 72
grade = 'A' if marks >= 90 else 'B' if marks >= 75 else 'C' if marks >= 60 else 'F'
print("Grade=" + grade)

# No switch statement in Python: if/elif chain, or dict dispatch
day = 3
kind = {6: "Weekend", 7: "Weekend"}.get(day, "Weekday")
print("Day 3 ->", kind)

# Python 3.10+ match (structural pattern matching)
match day:
    case 1:
        print("Mon")
    case 2:
        print("Tue")
    case 3:
        print("Wed")
    case _:
        print("Other")

a, b = 17, 5
print(a, "+", b, "=", a + b, " a%b =", a % b)
print("a>b and a!=b :", a > b and a != b)   # comparison CHAINING works: 1 < x < 5
print("not (a<b)    :", not (a < b))`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 20;
    bool hasID = true;
    if (age >= 18 && hasID) cout << "Allowed: adult with ID" << endl;

    string* namePtr = nullptr;
    if (namePtr != nullptr && namePtr->size() > 3) {   // safe short-circuit
        cout << "Long name" << endl;
    } else {
        cout << "No name or short name (no crash!)" << endl;
    }

    int marks = 72;
    char grade = marks >= 90 ? 'A' : marks >= 75 ? 'B' : marks >= 60 ? 'C' : 'F';
    cout << "Grade=" << grade << endl;

    int day = 3;
    switch (day) {                 // C++ switch: break or FALL-THROUGH
        case 1: cout << "Mon" << endl; break;
        case 2: cout << "Tue" << endl; break;
        case 3: cout << "Wed" << endl; break;
        default: cout << "Other" << endl;
    }

    int a = 17, b = 5;
    cout << a << "+" << b << "=" << (a + b) << "  a%b=" << (a % b) << endl;
    cout << "a>b && a!=b : " << (a > b && a != b) << endl;   // prints 1/0 as bool
    if (a == b) cout << "equal" << endl; else cout << "a != b" << endl;
    return 0;
}`,
        output: "Allowed: adult with ID\nNo name or short name (no NPE!)\nGrade=C\nWed\nDay 3 -> Weekday (Java/Python) / C++ prints until 'a != b'",
        points: [
            "== compares values; = assigns. if (a = b) is a Java compile error (protection) but in C++ it compiles and bites — classic interview trap.",
            "&& / || short-circuit in Java, Python and C++: put the cheap/safety check first (null check before dereference).",
            "Classic switch falls through without break. Java arrow switch and Python match/if-elif don't. C++ switch still falls through — always break (or [[fallthrough]] deliberately).",
            "Python has no ++/-- and no char type; and/or/not are words; comparisons chain (1 < x < 5). Java/C++ use && || ! and ++/--.",
            "Ternary: grade = cond ? x : y (Java/C++) / x if cond else y (Python). Keep it to one line — nested ternaries get unreadable fast."
        ],
        mistakes: [
            "Missing break in classic switch -> cases run together.",
            "Checking name.length() before name != null -> NullPointerException (order matters because of short-circuit).",
            "Using = instead of == in C++ conditions (compiles silently!).",
            "In Python expecting switch-case like Java — use if/elif, dict dispatch, or match."
        ],
        practice: "Write grade logic with if-else, ternary and switch (Java). Then predict: day=6 classic switch with breaks vs arrow switch — same result? What changes if break is removed from case 6?"
      },
      {
        slug: "loops",
        title: "Loops — for, while, do-while (+ Prime & Number Reversal)",
        simple: "A loop repeats a block of steps again and again. Use for when you know the count, while when you repeat until a condition changes, and do-while when the steps must run at least once (like showing a menu first). Every loop must move closer to stopping, or it runs forever.",
        core: "Core idea: loops repeat a block while a condition holds. for = known count, while = condition-driven, do-while = run at least once. Every loop needs progress toward termination or it is infinite. The two canonical beginner programs (prime check, digit manipulation) teach the key idioms: early exit with break/return, and n % 10 (last digit) + n / 10 (drop last digit) — mixing those two up is the most common mistake in this family.",
        java: `public class Loops {
    // Complete prime test: handles corner cases n < 2 first
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {   // trial division up to sqrt(n)
            if (n % i == 0) return false;    // early exit
        }
        return true;
    }

    // Digit utilities built on % 10 and / 10
    static int reverseNumber(int n) {
        int rev = 0;
        while (n != 0) {
            rev = rev * 10 + (n % 10);       // take last digit, append
            n /= 10;                         // drop last digit
        }
        return rev;
    }
    static int digitSum(int n) {
        int sum = 0;
        while (n != 0) { sum += n % 10; n /= 10; }
        return sum;
    }

    public static void main(String[] args) {
        // for: known count
        for (int i = 1; i <= 5; i++) System.out.print(i + " ");
        System.out.println();

        // while: condition-driven
        int n = 3, count = 0;
        while (n > 1) { n = (n % 2 == 0) ? n / 2 : 3 * n + 1; count++; }
        System.out.println("Collatz steps from 3 = " + count);

        // do-while: body runs at least once (menu loop pattern)
        int menu = 9;   // will fail the test AFTER printing once
        do { System.out.println("Menu (invalid choice " + menu + ")"); }
        while (menu >= 1 && menu <= 3);

        // break / continue
        for (int i = 1; i <= 10; i++) {
            if (i == 4) continue;            // skip 4
            if (i == 8) break;               // stop at 8
            System.out.print(i + " ");
        }
        System.out.println();

        System.out.println("isPrime(2)=" + isPrime(2) + " isPrime(29)="
            + isPrime(29) + " isPrime(1)=" + isPrime(1) + " isPrime(27)=" + isPrime(27));
        System.out.println("reverse(1234)=" + reverseNumber(1234)
            + " digitSum(1234)=" + digitSum(1234));
    }
}`,
        python: `def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:          # trial division up to sqrt(n)
        if n % i == 0:
            return False       # early exit
        i += 1
    return True

def reverse_number(n):
    rev = 0
    while n != 0:
        rev = rev * 10 + (n % 10)   # take last digit, append
        n //= 10                    # drop last digit (// = floor division)
    return rev

def digit_sum(n):
    s = 0
    while n != 0:
        s += n % 10
        n //= 10
    return s

print(" ".join(str(i) for i in range(1, 6)))   # for-style: range()

n, count = 3, 0
while n > 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    count += 1
print("Collatz steps from 3 =", count)

menu = 9
while True:                   # Python has NO do-while: use while True + break
    print("Menu (invalid choice " + str(menu) + ")")
    if not (1 <= menu <= 3):
        break

for i in range(1, 11):
    if i == 4:
        continue              # skip 4
    if i == 8:
        break                 # stop at 8
    print(i, end=" ")

print()
print("is_prime(2)=", is_prime(2), "is_prime(29)=", is_prime(29),
      "is_prime(1)=", is_prime(1), "is_prime(27)=", is_prime(27))
print("reverse(1234)=", reverse_number(1234), "digit_sum(1234)=", digit_sum(1234))`,
        cpp: `#include <iostream>
using namespace std;

bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++)    // trial division up to sqrt(n)
        if (n % i == 0) return false;   // early exit
    return true;
}

int reverseNumber(int n) {
    int rev = 0;
    while (n != 0) {
        rev = rev * 10 + (n % 10);      // take last digit, append
        n /= 10;                        // drop last digit
    }
    return rev;
}

int digitSum(int n) {
    int sum = 0;
    while (n != 0) { sum += n % 10; n /= 10; }
    return sum;
}

int main() {
    for (int i = 1; i <= 5; i++) cout << i << " ";
    cout << endl;

    int n = 3, count = 0;
    while (n > 1) { n = (n % 2 == 0) ? n / 2 : 3 * n + 1; count++; }
    cout << "Collatz steps from 3 = " << count << endl;

    int menu = 9;
    do { cout << "Menu (invalid choice " << menu << ")" << endl; }
    while (menu >= 1 && menu <= 3);     // at least once

    for (int i = 1; i <= 10; i++) {
        if (i == 4) continue;
        if (i == 8) break;
        cout << i << " ";
    }
    cout << endl;

    cout << "isPrime(2)=" << isPrime(2) << " isPrime(29)=" << isPrime(29)
         << " isPrime(1)=" << isPrime(1) << " isPrime(27)=" << isPrime(27) << endl;
    cout << "reverse(1234)=" << reverseNumber(1234)
         << " digitSum(1234)=" << digitSum(1234) << endl;
    return 0;
}`,
        output: "1 2 3 4 5\nCollatz steps from 3 = 7\nMenu (invalid choice 9)\n1 2 3 5 6 7 \nisPrime(2)=true isPrime(29)=true isPrime(1)=false isPrime(27)=false\nreverse(1234)=4321 digitSum(1234)=10",
        points: [
            "for when the count is known; while for condition-driven (unknown iterations); do-while when the body must run once (menus). Python has no do-while — emulate with while True + break after the body.",
            "Prime test correctness: n<2 is not prime (1 is neither prime nor composite); trial-divide only up to sqrt(n) — any divisor above sqrt(n) implies a partner below it.",
            "Digit idiom: digit = n % 10; n /= 10. Swapping % and / is the classic bug.",
            "Every loop must make progress (i++, n/=10...) or condition will never change -> infinite loop. break exits now; continue skips to next iteration.",
            "Complexity here: prime test O(sqrt(n)); digit loops O(number of digits)."
        ],
        mistakes: [
            "for (int i = 2; i <= n; i++) in prime check — works but O(n); sqrt bound is the taught optimisation. Forgetting i*i <= n overflow care for huge n.",
            "while (n > 0) digit loop on n = 0 never runs — reverse(0) must still return 0 (handled since rev starts 0).",
            "Off-by-one: i <= 5 vs i < 5 prints 5 extra/missing lines.",
            "Python: using / instead of // in n //= 10 turns n into float and % breaks later."
        ],
        practice: "Write isPalindromeNumber(n) using reverse logic (careful: negatives are not palindromes, trailing zero except 0 itself is not). Then count digits without converting to string."
      }
    ]
  }
  ,
  {
    id: 2, title: "Methods & Arrays", priority: "HIGH",
    topics: [
      {
        slug: "methods-recursion",
        title: "Methods, Overloading, Static & Recursion",
        simple: "A method is a reusable recipe: inputs go in, a result comes out. Overloading means two recipes with the same name but different inputs. Recursion means the recipe calls itself with a smaller job until the job becomes tiny (base case), then answers build back up.",
        core: "Core idea: a method is a named block with parameters (inputs), a return type (output contract; void = none) and a body. Each call pushes a stack FRAME holding that call's copies — frames pop on return, which is exactly how recursion works: a method calling itself with a smaller problem until a BASE CASE stops it. Overloading = same name, different parameter list (compiler picks by argument types at compile time). static belongs to the class, not an instance, and cannot use this.",
        java: `public class Methods {
    // --- Overloading: same name, different parameter lists ---
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }
    static int add(int a, int b, int c) { return a + b + c; }
    // static int add(int a, int b) { ... }  // ERROR: duplicate signature
    //   (return type alone does NOT overload)

    static int square(int x) { return x * x; }
    static int sumOfSquares(int a, int b) { return square(a) + square(b); }

    // --- Recursion: factorial with base case ---
    static long factorial(int n) {
        if (n < 0) throw new IllegalArgumentException("n must be >= 0");
        if (n <= 1) return 1;              // base case
        return n * factorial(n - 1);       // smaller problem
    }
    // Iterative twin (same answers, O(1) stack):
    static long factorialIter(int n) {
        long r = 1;
        for (int i = 2; i <= n; i++) r *= i;
        return r;
    }
    static int fib(int n) {                // exponential naive recursion!
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        System.out.println(add(2, 3));        // int version -> 5
        System.out.println(add(2.5, 3.5));    // double version -> 6.0
        System.out.println(add(1, 2, 3));     // 3-arg version -> 6
        System.out.println("sumOfSquares(3,4)=" + sumOfSquares(3, 4)); // 25
        System.out.println("5!=" + factorial(5) + " iter=" + factorialIter(5));
        System.out.println("fib(10)=" + fib(10));  // 55 (slow for big n!)
        // static methods: called via class name, no object needed
        System.out.println(Math.max(3, 8));   // library static method -> 8
    }
}`,
        python: `# Python: functions are first-class; *args packs extra args.
def add(a, b, *rest):
    # ONE function serves int/float/many-args (dynamic typing)
    return a + b + sum(rest)

def factorial(n):
    if n < 0:
        raise ValueError("n must be >= 0")
    if n <= 1:            # base case
        return 1
    return n * factorial(n - 1)

def fib(n):               # naive recursion - exponential, same warning
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print(add(2, 3))        # 5
print(add(2.5, 3.5))    # 6.0
print(add(1, 2, 3))     # 6
print("factorial(5) =", factorial(5))   # 120
print("fib(10) =", fib(10))             # 55
print(max(3, 8))        # built-in

# Python recursion limit (~1000 frames) - deep recursion crashes!
# Iterative factorial avoids it entirely.`,
        cpp: `#include <iostream>
#include <stdexcept>
using namespace std;

// --- Overloading: same name, different parameter lists ---
int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }
int add(int a, int b, int c) { return a + b + c; }
// Note: return type alone CANNOT overload here either.

int square(int x) { return x * x; }
int sumOfSquares(int a, int b) { return square(a) + square(b); }

long long factorial(int n) {
    if (n < 0) throw invalid_argument("n must be >= 0");
    if (n <= 1) return 1;                 // base case
    return n * factorial(n - 1);
}
long long factorialIter(int n) {
    long long r = 1;
    for (int i = 2; i <= n; i++) r *= i;
    return r;
}
int fib(int n) {                          // exponential naive recursion!
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    cout << add(2, 3) << endl;            // 5
    cout << add(2.5, 3.5) << endl;        // 6
    cout << add(1, 2, 3) << endl;         // 6
    cout << "sumOfSquares(3,4)=" << sumOfSquares(3, 4) << endl;  // 25
    cout << "5!=" << factorial(5) << " iter=" << factorialIter(5) << endl;
    cout << "fib(10)=" << fib(10) << endl;   // 55
    return 0;
}`,
        output: "5\n6.0 (Java/Python) / 6 (C++)\n6\nsumOfSquares(3,4)=25\n5!=120 iter=120\nfib(10)=55",
        points: [
            "Signature = name + parameter types/order. Return type and parameter NAMES do not overload. Ambiguous calls (add(null, null) style) can fail to compile in Java/C++ — be precise.",
            "void method: bare return; exits early. Every non-void path must return a value (Java compiler enforces).",
            "Recursion needs BOTH: base case + strictly smaller subproblem. Missing either = StackOverflowError (Java) / RecursionError (Python) / stack overflow crash (C++).",
            "Naive fib is O(2^n) — memoize/iterate. Recursion depth = stack space O(n) for factorial-style chains.",
            "static: belongs to class, called as Class.method(), cannot use this/instance fields. main/Math.* are static. Instance methods need an object.",
            "Python has no overloading: one function + default args / *args covers it. C++ overload resolution mirrors Java."
        ],
        mistakes: [
            "Overloading by return type only — compiler error in Java and C++.",
            "Recursion with no base case (infinite recursion) or same-size subproblem.",
            "Expecting fib(50) naively to finish — it won't in any language; memoize or iterate.",
            "Mutating n-1 vs n+1 in the recursive call (grows instead of shrinks)."
        ],
        practice: "Write power(base, exp) three ways: loop, recursion, and fast exponentiation. Compare call counts/iterations for exp=20."
      },
      {
        slug: "arrays-1d",
        title: "1D Arrays — Traversal, Copying, Search & Rotate",
        simple: "An array is a row of equal boxes with number tags (0, 1, 2...). Copying the variable name does NOT copy the row - both names point to the same row. To get a real copy you must duplicate the boxes (Arrays.copyOf / slice / new vector).",
        core: "Core idea: an array is a fixed-size, ordered block of same-type elements with O(1) index access (arr[i]). The variable holds a reference; arr2 = arr ALIASES the same array (changes visible through both), while Arrays.copyOf/clone/slice creates a new array. .length gives size; valid indices are 0..length-1. Rotation by k (right) = take last k elements to front — do it with a temp copy (simple, O(n) space) or the 3-reversal trick (O(1) space).",
        java: `import java.util.Arrays;

public class Arrays1D {
    static int secondLargest(int[] a) {
        int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int x : a) {
            if (x > first) { second = first; first = x; }
            else if (x > second && x != first) { second = x; }
        }
        return second;   // MIN_VALUE if fewer than 2 distinct values
    }

    static void rotateRight(int[] a, int k) {
        int n = a.length;
        if (n == 0) return;
        k %= n;
        int[] tmp = new int[n];                 // temp-copy method O(n) space
        for (int i = 0; i < n; i++) tmp[(i + k) % n] = a[i];
        System.arraycopy(tmp, 0, a, 0, n);
    }
    // O(1)-space alternative: reverse all, reverse first k, reverse rest.

    public static void main(String[] args) {
        int[] marks = {72, 91, 65, 88, 91};
        System.out.println("length=" + marks.length);

        // Traversal + search
        for (int i = 0; i < marks.length; i++)
            System.out.print(marks[i] + (i < marks.length - 1 ? ", " : "\\n"));
        int target = 88, found = -1;
        for (int i = 0; i < marks.length; i++)
            if (marks[i] == target) { found = i; break; }
        System.out.println("index of " + target + " = " + found);

        // Aliasing vs copying (REFERENCE behaviour - interview favourite)
        int[] alias = marks;                    // same array object!
        alias[0] = 100;
        System.out.println("marks[0] after alias edit = " + marks[0]); // 100
        int[] copy = Arrays.copyOf(marks, marks.length);  // new array
        copy[0] = 1;
        System.out.println("marks[0] after copy edit  = " + marks[0]); // still 100

        System.out.println("secondLargest=" + secondLargest(marks)); // 91? no -> 88 (distinct)
        rotateRight(marks, 2);
        System.out.println("rotated right by 2: " + Arrays.toString(marks));
    }
}`,
        python: `def second_largest(a):
    first = second = float("-inf")
    for x in a:
        if x > first:
            second, first = first, x
        elif x > second and x != first:
            second = x
    return second

def rotate_right(a, k):
    # Python slicing makes rotation one line (new list, O(n) space)
    n = len(a)
    if n == 0:
        return a
    k %= n
    return a[-k:] + a[:-k] if k else a[:]

marks = [72, 91, 65, 88, 91]
print("length =", len(marks))
print(", ".join(str(x) for x in marks))
print("index of 88 =", marks.index(88) if 88 in marks else -1)

# Aliasing vs copying
alias = marks            # same list object!
alias[0] = 100
print("marks[0] after alias edit =", marks[0])     # 100
copy = marks[:]          # slice = shallow copy (new list)
copy[0] = 1
print("marks[0] after copy edit  =", marks[0])     # still 100

print("second_largest =", second_largest(marks))   # 88 (distinct)
print("rotated right by 2:", rotate_right(marks, 2))`,
        cpp: `#include <iostream>
#include <vector>
#include <algorithm>
#include <climits>
using namespace std;

int secondLargest(const vector<int>& a) {
    int first = INT_MIN, second = INT_MIN;
    for (int x : a) {
        if (x > first) { second = first; first = x; }
        else if (x > second && x != first) { second = x; }
    }
    return second;
}

int main() {
    vector<int> marks = {72, 91, 65, 88, 91};
    cout << "size=" << marks.size() << endl;

    for (size_t i = 0; i < marks.size(); i++)
        cout << marks[i] << (i + 1 < marks.size() ? ", " : "\\n");

    int target = 88, found = -1;
    for (size_t i = 0; i < marks.size(); i++)
        if (marks[i] == target) { found = (int)i; break; }
    cout << "index of " << target << " = " << found << endl;

    // vector copy = deep copy of elements (unlike Java reference aliasing)
    vector<int> copy = marks;
    copy[0] = 1;
    cout << "marks[0] after copy edit = " << marks[0] << endl;  // 72

    cout << "secondLargest=" << secondLargest(marks) << endl;   // 88 (distinct)

    int k = 2 % (int)marks.size();
    rotate(marks.begin(), marks.begin() + (marks.size() - k), marks.end());
    cout << "rotated right by 2:";
    for (int x : marks) cout << " " << x;
    cout << endl;
    return 0;
}`,
        output: "length/size = 5\n72, 91, 65, 88, 91 (before alias edit)\nindex of 88 = 3\nmarks[0] after alias edit = 100 (Java/Python); C++ copy edit leaves 72\nsecondLargest = 88 (distinct)\nrotated right by 2: [5th... ] -> 88, 91, 100, 91, 65 for Java marks after alias edit",
        points: [
            "Indices 0..length-1. index == length is out of bounds: Java ArrayIndexOutOfBoundsException, Python IndexError, C++ vector[] is UNDEFINED behaviour (use .at() for a checked throw).",
            "Reference copy (arr2 = arr) aliases; Arrays.copyOf / clone / System.arraycopy / Python slice [:] / C++ vector copy create independent arrays.",
            "Enhanced for-each (Java for (int x : a), Python for x in a, C++ range-for) cannot give index and cannot safely modify structure — use indexed loop when you need i.",
            "Second-largest must handle duplicates: distinct-value version above; clarify with your interviewer which meaning is wanted.",
            "Rotate-right by k: normalize k %= n first (k > n, k == n, empty array edge cases). Reversal trick = O(1) extra space."
        ],
        mistakes: [
            "Looping i <= a.length (off-by-one crash).",
            "Assuming arr2 = arr copies contents — both names then share one array.",
            "In C++ using marks[i] out of range (silent corruption) instead of .at(i).",
            "Forgetting k %= n in rotation (index out of range when k >= n)."
        ],
        practice: "Implement rotate-left by k with the 3-reversal O(1)-space method. Then write contains(arr, x) returning boolean using early break. Test empty array and single element."
      },
      {
        slug: "arrays-2d",
        title: "2D Arrays & Matrices",
        simple: "A 2D array is a table: rows going down, columns going across. You visit it with two nested loops - outer picks the row, inner walks across the columns. Every cell is visited exactly once, so total work is rows times columns.",
        core: "Core idea: a 2D array is a table arr[row][col]. In Java it is an array of row-arrays (rows can even have different lengths — jagged arrays). Traversal is nested loops: outer rows, inner columns; total visits = rows × cols. In C++ prefer vector<vector<int>>; in Python a list of lists. Every column bound depends on THAT row: arr[r].length / len(arr[r]) / arr[r].size().",
        java: `import java.util.Arrays;

public class Arrays2D {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        int rows = m.length, cols = m[0].length;
        System.out.println(rows + "x" + cols);

        // Row-major traversal + row sums
        for (int r = 0; r < rows; r++) {
            int rowSum = 0;
            for (int c = 0; c < cols; c++) {
                System.out.print(m[r][c] + " ");
                rowSum += m[r][c];
            }
            System.out.println("| rowSum=" + rowSum);
        }

        // Diagonal sum (r == c)
        int diag = 0;
        for (int i = 0; i < Math.min(rows, cols); i++) diag += m[i][i];
        System.out.println("diagonal sum=" + diag);   // 1+5+9=15

        // Search in matrix
        int target = 5;
        boolean found = false;
        outer:
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (m[r][c] == target) { found = true; break outer; }
        System.out.println(target + " found=" + found);

        // Jagged array (rows of different lengths) - legal in Java!
        int[][] jagged = {{1, 2}, {3}, {4, 5, 6}};
        for (int[] row : jagged) System.out.println(Arrays.toString(row));

        // Column-wise print (use each row's own length)
        for (int c = 0; c < cols; c++) {
            for (int r = 0; r < rows; r++) System.out.print(m[r][c] + " ");
            System.out.println();
        }
    }
}`,
        python: `m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
rows, cols = len(m), len(m[0])
print(str(rows) + "x" + str(cols))

for r in range(rows):
    row_sum = 0
    for c in range(cols):
        print(m[r][c], end=" ")
        row_sum += m[r][c]
    print("| rowSum=" + str(row_sum))

diag = sum(m[i][i] for i in range(min(rows, cols)))
print("diagonal sum=" + str(diag))      # 15

target = 5
found = any(target in row for row in m)
print(str(target) + " found=" + str(found))

jagged = [[1, 2], [3], [4, 5, 6]]       # jagged is natural in Python
for row in jagged:
    print(row)`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> m = {{1,2,3}, {4,5,6}, {7,8,9}};
    int rows = m.size(), cols = m[0].size();
    cout << rows << "x" << cols << endl;

    for (int r = 0; r < rows; r++) {
        int rowSum = 0;
        for (int c = 0; c < cols; c++) {
            cout << m[r][c] << " ";
            rowSum += m[r][c];
        }
        cout << "| rowSum=" << rowSum << endl;
    }

    int diag = 0;
    for (int i = 0; i < min(rows, cols); i++) diag += m[i][i];
    cout << "diagonal sum=" << diag << endl;    // 15

    int target = 5;
    bool found = false;
    for (auto& row : m)
        for (int x : row)
            if (x == target) found = true;
    cout << target << " found=" << found << endl;

    // Fixed-size C array alternative: int m[3][3] = {...};
    // vector is safer (knows its size, bounds-checked with .at()).
    return 0;
}`,
        output: "3x3\n1 2 3 | rowSum=6\n4 5 6 | rowSum=15\n7 8 9 | rowSum=24\ndiagonal sum=15\n5 found=true",
        points: [
            "Indexing order is [row][column]; swapping loops transposes traversal order (column-major) — same total work.",
            "Bounds: use each row's length (m[r].length / len(m[r]) / m[r].size()). Assuming all rows equal length breaks on jagged arrays.",
            "Labelled break (Java break outer;) exits nested loops cleanly. Python: flag variable or any(). C++: goto-free flag or lambda return.",
            "Passing 2D arrays to methods: Java int[][]; Python list-of-lists (mutable rows shared — copy carefully); C++ vector<vector<int>>& (avoid decaying to pointer-to-pointer surprises).",
            "Cost of full traversal is O(rows × cols) — say it in interviews before coding."
        ],
        mistakes: [
            "m[c][r] instead of m[r][c] when rows != cols.",
            "Using cols = m.length (row count) as the column bound.",
            "Python: [[0]*cols]*rows creates ALIASED rows (editing one cell edits the whole column) — use a comprehension [[0]*cols for _ in range(rows)].",
            "C++: int m[3][3] passed to a function decays; prefer vector or std::array with sizes."
        ],
        practice: "Print matrix transpose (swap rows/cols) for a non-square 2x3 matrix. Then find the maximum element and its (row, col) in one pass."
      }
    ]
  },
  {
    id: 3, title: "Strings", priority: "HIGH",
    topics: [
      {
        slug: "strings",
        title: "Strings — Immutability, Pool, == vs equals, StringBuilder",
        simple: "Java strings cannot be changed after creation - every edit makes a brand new string and leaves the old one untouched. Compare text with equals, never with == (which only checks if it is literally the same object). For building long text use StringBuilder, the editable notepad.",
        core: "Core idea: Java Strings are IMMUTABLE — every 'modifying' method returns a NEW String; the original never changes. Literals live in the string CONSTANT POOL, so two identical literals may share one object (== true), but new String(\"...\") forces a fresh object (== false while equals compares content — always use equals for text). Repeated concatenation in a loop is O(n^2) copying; StringBuilder (mutable buffer) makes it O(n). Python str is immutable too (same lesson); C++ std::string is mutable.",
        java: `public class Strings {
    public static void main(String[] args) {
        // --- Pool vs new: == (identity) vs equals (content) ---
        String a = "hello";                  // pool
        String b = "hello";                  // same pool object
        String c = new String("hello");      // NEW object, never pooled
        System.out.println(a == b);          // true  (same object)
        System.out.println(a == c);          // false (different objects)
        System.out.println(a.equals(c));     // true  (same text!) <- use this

        // --- Immutability: methods RETURN new strings ---
        String s = "  Java  ";
        String t = s.trim();                 // s unchanged!
        System.out.println("s len=" + s.length() + " t len=" + t.length()); // 8, 4
        System.out.println(s.toUpperCase()); // "  JAVA  " (s still "  Java  ")

        // --- Common methods (complete toolkit) ---
        String w = "Programming";
        System.out.println(w.length());            // 11
        System.out.println(w.charAt(0));           // 'P'
        System.out.println(w.substring(3, 7));     // "gram" (end EXCLUSIVE)
        System.out.println(w.indexOf('g'));        // 3 (first), lastIndexOf -> 10
        System.out.println(w.contains("gram"));    // true
        System.out.println(w.startsWith("Pro"));   // true
        System.out.println(w.replace('m', 'M'));   // "PrograMMing"
        for (String part : "a,b,c".split(",")) System.out.print(part + " ");
        System.out.println();

        // --- StringBuilder: mutable, O(n) building ---
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 1000; i++) sb.append(i).append(",");
        System.out.println("builder length=" + sb.length());  // no O(n^2) copying
        sb.reverse();
        System.out.println(sb.substring(0, 9));    // reversed prefix

        // --- Practice programs: palindrome + anagram (COMPLETE) ---
        System.out.println("palindrome(\"madam\")=" + isPalindrome("madam"));
        System.out.println("anagram(\"listen\",\"silent\")=" + isAnagram("listen", "silent"));
    }

    static boolean isPalindrome(String s) {
        StringBuilder rev = new StringBuilder(s).reverse();
        return s.equals(rev.toString());
    }
    static boolean isAnagram(String a, String b) {
        if (a.length() != b.length()) return false;
        char[] x = a.toCharArray(), y = b.toCharArray();
        java.util.Arrays.sort(x); java.util.Arrays.sort(y);
        return java.util.Arrays.equals(x, y);
    }
}`,
        python: `# Python str is ALSO immutable and interned similarly.
a = "hello"
b = "hello"
c = "".join(["hel", "lo"])     # runtime-built string
print(a == b)                  # True  (Python == compares CONTENT)
print(a is b)                  # may be True (interning) - never rely on 'is' for text

s = "  Java  "
t = s.strip()                  # s unchanged (immutability)
print(len(s), len(t))          # 8 4
print(s.upper())
w = "Programming"
print(len(w), w[0], w[3:7])    # slicing: end exclusive, like Java substring
print(w.index('g'), w.rindex('g'))
print("gram" in w, w.startswith("Pro"), w.replace('m', 'M'))
print("a,b,c".split(","))

# Building: += in a loop is fine-ish in CPython (optimisation) but
# join() is the taught O(n) idiom:
parts = [str(i) for i in range(1, 1001)]
big = ",".join(parts)
print("joined length =", len(big))

def is_palindrome(s):
    return s == s[::-1]

def is_anagram(a, b):
    return sorted(a) == sorted(b)

print("palindrome madam =", is_palindrome("madam"))
print("anagram listen/silent =", is_anagram("listen", "silent"))`,
        cpp: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

bool isPalindrome(const string& s) {
    string r = s;
    reverse(r.begin(), r.end());
    return s == r;
}
bool isAnagram(string a, string b) {
    if (a.size() != b.size()) return false;
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    return a == b;
}

int main() {
    string a = "hello", b = "hello";
    // C++ std::string is MUTABLE and == compares CONTENT (unlike Java!). 
    cout << (a == b) << endl;                  // 1 (true)
    a[0] = 'H';                                 // in-place edit allowed
    cout << a << endl;                          // Hello

    string s = "  Java  ";
    string t = s;
    // trim: find first/last non-space (C++ has no .trim - write it or use views)
    size_t first = s.find_first_not_of(" \\t\\n");
    size_t last = s.find_last_not_of(" \\t\\n");
    t = s.substr(first, last - first + 1);
    cout << s.size() << " " << t.size() << endl;   // 8 4 (original kept, we copied)

    string w = "Programming";
    cout << w.size() << " " << w[0] << " " << w.substr(3, 4) << endl; // substr(pos,len)!
    cout << w.find('g') << " " << w.rfind('g') << endl;
    cout << (w.find("gram") != string::npos) << endl;
    w.replace(w.find("gram"), 4, "GRAMM");
    cout << w << endl;

    // Building efficiently: reserve + append (or ostringstream)
    string big;
    big.reserve(4000);
    for (int i = 1; i <= 1000; i++) { big += to_string(i); big += ","; }
    cout << "built length=" << big.size() << endl;

    cout << "palindrome madam = " << isPalindrome("madam") << endl;
    cout << "anagram listen/silent = " << isAnagram("listen", "silent") << endl;
    return 0;
}`,
        output: "Java: true / false / true; s len=8 t len=4; gram; palindrome=true anagram=true\nPython: True; 8 4; palindrome/anagram True\nC++: 1; Hello; palindrome/anagram 1",
        points: [
            "== on Java Strings = object identity; equals() = content. Strings are immutable in Java AND Python; C++ std::string is mutable and == compares content.",
            "substring/substr bounds: Java substring(begin, end) end-exclusive; C++ substr(pos, LENGTH) — different second argument! Python slice w[3:7] is begin:end like Java.",
            "Build long strings with StringBuilder (Java), join() (Python), reserve+append/ostringstream (C++). Loop concatenation copies the whole string each round = O(n^2).",
            "Char access: Java charAt(i) / Python s[i] / C++ s[i]. Java char is 16-bit UTF-16 (surrogate pairs for emoji); Python str is Unicode code points; C++ char is a byte (UTF-8 aware handling needed for symbols).",
            "String pool (Java) / interning (Python) explains why literal == can be true sometimes — never depend on it; compare content."
        ],
        mistakes: [
            "if (input == \"yes\") in Java — use \"yes\".equals(input) (also NPE-safe with null input).",
            "s.trim() without using the return value (original unchanged!).",
            "String concatenation in a big loop without StringBuilder.",
            "C++: w.substr(3, 7) expecting chars 3..7 — second arg is length, gives 7 chars from index 3."
        ],
        practice: "Write Java/Python/C++ versions: count vowels, reverse words in a sentence, and check anagram ignoring case/spaces. Time the StringBuilder vs += version on 100k appends."
      }
    ]
  },
  {
    id: 4, title: "Object-Oriented Programming", priority: "HIGH",
    topics: [
      {
        slug: "classes-constructors",
        title: "Classes, Objects, Constructors, this & super",
        simple: "A class is a blueprint (like a cookie cutter) and an object is one cookie made from it. The constructor is the setup steps that run when a cookie is made. this means this exact cookie, super means the parent blueprint part.",
        core: "Core idea: a class bundles state (fields) + behaviour (methods). An object is a heap instance of a class. Constructors initialize objects (same name as class, no return type); overload them for different creation paths and chain with this(...). this = current object (disambiguates fields from parameters); super = parent part (call parent constructor, reach hidden parent members). static members belong to the class (one copy); instance members are per-object.",
        java: `class Student {
    // Instance fields (per object)
    String name;
    int roll;
    // Static field (ONE copy, shared by all objects)
    static String college = "ABC Institute";
    static int count = 0;

    // Overloaded constructors + chaining
    Student() { this("Unknown", 0); }
    Student(String name) { this(name, 0); }
    Student(String name, int roll) {
        this.name = name;          // this. = field, bare name = parameter
        this.roll = roll;
        count++;                   // static counter tracks creations
    }

    void display() {
        System.out.println(name + " (" + roll + ") @ " + college);
    }
    @Override public String toString() { return name + "#" + roll; }
}

class GradStudent extends Student {
    String thesis;
    GradStudent(String name, int roll, String thesis) {
        super(name, roll);         // MUST be first line: parent constructor
        this.thesis = thesis;
    }
    @Override void display() {
        super.display();           // reuse parent behaviour
        System.out.println("  thesis: " + thesis);
    }
}

public class OopBasics {
    public static void main(String[] args) {
        Student s1 = new Student();                       // no-arg ctor
        Student s2 = new Student("Asha");                 // 1-arg ctor
        Student s3 = new Student("Rahul", 42);            // 2-arg ctor
        s1.display(); s2.display(); s3.display();
        System.out.println("Students created: " + Student.count); // 3 (shared!)

        Student.college = "XYZ Institute";                // static edit hits ALL
        s2.display();                                     // shows XYZ now

        GradStudent g = new GradStudent("Meera", 7, "Graph Coloring");
        g.display();                                      // overridden + super call
        System.out.println(g);                            // toString used implicitly
    }
}`,
        python: `# Python: __init__ is the constructor; self = this (explicit first param)
class Student:
    college = "ABC Institute"     # class attribute (static-like, shared)
    count = 0

    def __init__(self, name="Unknown", roll=0):
        self.name = name          # instance attribute (self. = this.)
        self.roll = roll
        Student.count += 1

    def display(self):
        print(self.name + " (" + str(self.roll) + ") @ " + Student.college)

    def __str__(self):            # like toString()
        return self.name + "#" + str(self.roll)


class GradStudent(Student):       # inheritance
    def __init__(self, name, roll, thesis):
        super().__init__(name, roll)   # parent constructor
        self.thesis = thesis

    def display(self):            # override
        super().display()         # reuse parent behaviour
        print("  thesis: " + self.thesis)


s1 = Student()
s2 = Student("Asha")
s3 = Student("Rahul", 42)
s1.display(); s2.display(); s3.display()
print("Students created:", Student.count)

Student.college = "XYZ Institute"   # class attr edit hits all (via class)
s2.display()

g = GradStudent("Meera", 7, "Graph Coloring")
g.display()
print(g)`,
        cpp: `#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;
    int roll;
    static string college;        // declaration (definition below)
    static int count;

    Student() : Student("Unknown", 0) {}                 // delegating ctor
    Student(string n) : Student(n, 0) {}
    Student(string n, int r) : name(n), roll(r) { count++; }

    void display() {
        cout << name << " (" << roll << ") @ " << college << endl;
    }
    string toString() { return name + "#" + to_string(roll); }
};
string Student::college = "ABC Institute";   // static definition (one copy)
int Student::count = 0;

// NOTE: C++ has no super keyword for constructors - base class is named:
class GradStudent : public Student {
public:
    string thesis;
    GradStudent(string n, int r, string t) : Student(n, r), thesis(t) {}
    void display() {
        Student::display();       // parent version (scope resolution)
        cout << "  thesis: " << thesis << endl;
    }
};

int main() {
    Student s1, s2("Asha"), s3("Rahul", 42);
    s1.display(); s2.display(); s3.display();
    cout << "Students created: " << Student::count << endl;

    Student::college = "XYZ Institute";     // static edit hits ALL
    s2.display();

    GradStudent g("Meera", 7, "Graph Coloring");
    g.display();
    cout << g.toString() << endl;
    return 0;
}`,
        output: "Unknown (0) @ ABC Institute\nAsha (0) @ ABC Institute\nRahul (42) @ ABC Institute\nStudents created: 3\nAsha (0) @ XYZ Institute\nMeera (7) @ Graph Coloring\n  thesis: Graph Coloring",
        points: [
            "Constructor: no return type, name = class name (Java/C++), __init__ (Python). Overload for multiple creation paths; chain to one master constructor.",
            "this(...) must be the first statement (Java/C++ delegating ctor); super(...) likewise must be first — parent is initialized before child body runs.",
            "static = one shared copy per class (Java/C++/Python class attr). Editing it changes what every object sees.",
            "Access defaults differ: Java package-private, Python all-public by convention (_name = private-ish), C++ class members default PRIVATE (struct defaults public!).",
            "Objects live on the heap (Java/Python always; C++ stack OR heap — your choice, RAII frees stack objects automatically)."
        ],
        mistakes: [
            "Forgetting super(...) first line in child constructor (Java compile error if parent has no no-arg ctor).",
            "Thinking static field is per-object (each object has its own copy) — it doesn't.",
            "Constructor with a return type declared (void Student(...)) — becomes a regular method, silently not a constructor!",
            "Python: forgetting self parameter, or using mutable class attributes shared across instances unintentionally."
        ],
        practice: "Add a copy constructor (Java/C++) / __copy__-style classmethod (Python) and a static factory method. Verify the original is unaffected after editing the copy."
      },
      {
        slug: "encapsulation-inheritance",
        title: "Encapsulation & Inheritance (incl. Overriding)",
        simple: "Encapsulation means hiding your data inside the class and allowing only checked entry points (getters/setters), so invalid values like negative money can never sneak in. Inheritance means a child class reuses the parent and adds special behaviour - and can override (replace) parent methods for itself.",
        core: "Core idea: encapsulation = hide state (private fields), expose controlled behaviour (getters/setters with validation) — invariants can never be broken from outside. Inheritance = subclass reuses and SPECIALIZES a parent (is-a). Overriding (same signature, child version) dispatches at RUNTIME by actual object type — the backbone of polymorphism. Composition (has-a) is often better than inheritance (is-a) when it's reuse, not identity.",
        java: `class Account {
    // Encapsulation: private state + validated accessors
    private String owner;
    private double balance;

    Account(String owner, double balance) {
        setOwner(owner);
        setBalance(balance);
    }
    String getOwner() { return owner; }
    void setOwner(String owner) {
        if (owner == null || owner.isBlank())
            throw new IllegalArgumentException("owner required");
        this.owner = owner;
    }
    double getBalance() { return balance; }
    void setBalance(double balance) {
        if (balance < 0) throw new IllegalArgumentException("no negative balance");
        this.balance = balance;
    }
    void deposit(double amt) {
        if (amt <= 0) throw new IllegalArgumentException("amount must be > 0");
        balance += amt;
    }
    boolean withdraw(double amt) {
        if (amt <= 0 || amt > balance) return false;
        balance -= amt;
        return true;
    }
}

class SavingsAccount extends Account {   // inheritance: is-a Account
    private double rate = 0.04;
    SavingsAccount(String owner, double balance) { super(owner, balance); }

    @Override                                      // overriding (runtime dispatch)
    boolean withdraw(double amt) {
        // rule: keep at least 100 reserve
        if (amt <= 0 || getBalance() - amt < 100) return false;
        return super.withdraw(amt);
    }
    void applyInterest() { deposit(getBalance() * rate); }
}

public class BankDemo {
    public static void main(String[] args) {
        Account a = new SavingsAccount("Asha", 5000);  // upcast: ref=Account, object=Savings
        // a.withdraw(4950) uses SAVINGS rule even though type says Account!
        System.out.println("withdraw 4950 -> " + a.withdraw(4950)); // false (reserve rule)
        System.out.println("withdraw 4000 -> " + a.withdraw(4000)); // true
        System.out.println(a.getOwner() + " balance=" + a.getBalance()); // 1000

        try {
            a.setBalance(-10);                          // validation blocks it
        } catch (IllegalArgumentException e) {
            System.out.println("Blocked: " + e.getMessage());
        }
        // a.balance = -999;  // COMPILE ERROR: private field is encapsulated
    }
}`,
        python: `class Account:
    # Encapsulation by convention: _balance is "private-ish";
    # properties enforce validation like Java setters.
    def __init__(self, owner, balance):
        self.owner = owner
        self._balance = balance

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("no negative balance")
        self._balance = value

    def deposit(self, amt):
        if amt <= 0:
            raise ValueError("amount must be > 0")
        self._balance += amt

    def withdraw(self, amt):
        if amt <= 0 or amt > self._balance:
            return False
        self._balance -= amt
        return True


class SavingsAccount(Account):      # inheritance: is-a
    def __init__(self, owner, balance):
        super().__init__(owner, balance)
        self.rate = 0.04

    def withdraw(self, amt):        # override (runtime dispatch)
        if amt <= 0 or self._balance - amt < 100:
            return False
        return super().withdraw(amt)

    def apply_interest(self):
        self.deposit(self._balance * self.rate)


a = SavingsAccount("Asha", 5000)    # is-a Account; override applies
print("withdraw 4950 ->", a.withdraw(4950))   # False (reserve rule)
print("withdraw 4000 ->", a.withdraw(4000))   # True
print(a.owner, "balance =", a.balance)        # 1000 (property getter)

try:
    a.balance = -10                  # property setter validates
except ValueError as e:
    print("Blocked:", e)`,
        cpp: `#include <iostream>
#include <string>
#include <stdexcept>
using namespace std;

class Account {
private:                       // encapsulation: state hidden
    string owner;
    double balance;
public:
    Account(string o, double b) : owner(o), balance(b) {
        if (b < 0) throw invalid_argument("no negative balance");
    }
    string getOwner() const { return owner; }
    double getBalance() const { return balance; }
    void setBalance(double b) {
        if (b < 0) throw invalid_argument("no negative balance");
        balance = b;
    }
    void deposit(double amt) {
        if (amt <= 0) throw invalid_argument("amount must be > 0");
        balance += amt;
    }
    virtual bool withdraw(double amt) {   // virtual => runtime dispatch
        if (amt <= 0 || amt > balance) return false;
        balance -= amt;
        return true;
    }
    virtual ~Account() = default;         // safe polymorphic deletion
};

class SavingsAccount : public Account {   // inheritance: is-a
    double rate = 0.04;
public:
    SavingsAccount(string o, double b) : Account(o, b) {}

    bool withdraw(double amt) override {  // override the virtual
        if (amt <= 0 || getBalance() - amt < 100) return false;
        return Account::withdraw(amt);
    }
    void applyInterest() { deposit(getBalance() * rate); }
};

int main() {
    Account* a = new SavingsAccount("Asha", 5000);  // base pointer, derived object
    cout << "withdraw 4950 -> " << a->withdraw(4950) << endl;  // false (override!)
    cout << "withdraw 4000 -> " << a->withdraw(4000) << endl;  // true
    cout << a->getOwner() << " balance=" << a->getBalance() << endl;  // 1000
    try { a->setBalance(-10); }
    catch (const invalid_argument& e) { cout << "Blocked: " << e.what() << endl; }
    delete a;   // virtual destructor makes this correct
    return 0;
}`,
        output: "withdraw 4950 -> false\nwithdraw 4000 -> true\nAsha balance=1000.0\nBlocked: no negative balance",
        points: [
            "Encapsulation protects INVARIANTS: balance can never go negative because every write path validates. Public fields break this instantly.",
            "Overriding = runtime polymorphism (decided by OBJECT type). Overloading = compile-time (decided by argument types). Never confuse them in interviews.",
            "C++: overriding needs virtual in base (else static dispatch — the #1 C++ OOP bug) + virtual destructor. Java/Python dispatch is always dynamic for methods.",
            "final (Java) / const&freeze (C++) / immutability by design (Python tuples/frozen dataclass): final FIELD = set once; final METHOD can't be overridden; final CLASS (String) can't be extended.",
            "Prefer composition (has-a Engine inside Car) unless true is-a with substitution (Liskov): a SavingsAccount must behave wherever Account is promised — the reserve rule still honours withdraw's contract (false on invalid).",
            "super.withdraw(...) / super().withdraw() / Account::withdraw() call the PARENT version (reuse), bypassing the override."
        ],
        mistakes: [
            "Public mutable fields (encapsulation lost) — balance = -999 compiles and corrupts state.",
            "Calling an overridden method from a constructor (child fields not yet initialized -> null/0 surprises).",
            "C++ forgetting virtual -> base version runs even for derived objects.",
            "Deep inheritance ladders for mere code reuse — use composition instead.",
            "equals/hashCode not overridden when comparing objects by value (see Collections unit)."
        ],
        practice: "Add a CurrentAccount (overdraft allowed to -1000) overriding withdraw. Test through an Account reference. Then refactor: replace inheritance with composition for 'Account has a Logger' — which fits better and why?"
      },
      {
        slug: "abstraction-polymorphism",
        title: "Abstraction, Interfaces & Polymorphism",
        simple: "Abstraction means using a remote control without knowing the TV wiring inside. Polymorphism means pressing the same button does different actions on different devices - you hold one Shape reference, but each real object behaves its own way.",
        core: "Core idea: abstraction exposes WHAT (contract) while hiding HOW. An abstract class is a partial template (shared state + abstract methods subclasses must implement); an interface is a pure contract (Java 8+: default methods allowed). Choose interface for capabilities many classes share, abstract class for shared code + state + enforced steps. Polymorphism = one reference type, many behaviours: the RUNTIME object decides which method runs. Upcasting (child -> parent ref) enables it; downcasting needs instanceof checks.",
        java: `// Interface: pure contract (capability)
interface Drawable {
    void draw();                                   // implicitly abstract
    default String kind() { return "drawable"; }   // Java 8 default method
}

// Abstract class: shared state + enforced template
abstract class Shape {
    protected String name;                         // shared state (encapsulated-ish)
    Shape(String name) { this.name = name; }
    abstract double area();                        // MUST implement in subclass
    void describe() {                              // concrete shared behaviour
        System.out.println(name + " area=" + area());
    }
}

class Circle extends Shape implements Drawable {
    private double r;
    Circle(double r) { super("Circle"); this.r = r; }
    @Override public double area() { return Math.PI * r * r; }
    @Override public void draw() {
        System.out.println("Drawing circle r=" + r);
    }
}

class Rectangle extends Shape {
    private double w, h;
    Rectangle(double w, double h) { super("Rectangle"); this.w = w; this.h = h; }
    @Override double area() { return w * h; }
}

public class Polymorphism {
    static void printAll(Shape[] shapes) {   // ONE method, many behaviours
        for (Shape s : shapes) s.describe(); // runtime dispatch on area()
    }
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(3), new Rectangle(4, 5) };
        printAll(shapes);                    // Circle area=28.27.., Rectangle area=20.0

        Shape s = new Circle(2);             // upcast: ref=Shape, obj=Circle
        System.out.println(s.area());        // Circle.area runs -> 12.566..
        // s.draw();                         // COMPILE ERROR: Shape has no draw()
        if (s instanceof Circle c) {         // pattern instanceof (Java 16+)
            c.draw();                        // safe downcast after check
            System.out.println("kind=" + c.kind());
        }
        // new Shape("x");                   // COMPILE ERROR: abstract class
    }
}`,
        python: `from abc import ABC, abstractmethod

class Shape(ABC):                    # abstract base class
    def __init__(self, name):
        self.name = name
    @abstractmethod
    def area(self):
        pass
    def describe(self):              # concrete shared behaviour
        print(self.name + " area=" + str(self.area()))

class Drawable(ABC):                 # interface-like (ABC with abstract methods)
    @abstractmethod
    def draw(self):
        pass
    def kind(self):
        return "drawable"            # concrete default

class Circle(Shape, Drawable):
    def __init__(self, r):
        super().__init__("Circle")
        self.r = r
    def area(self):
        return 3.14159 * self.r * self.r
    def draw(self):
        print("Drawing circle r=" + str(self.r))

class Rectangle(Shape):
    def __init__(self, w, h):
        super().__init__("Rectangle")
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

def print_all(shapes):               # duck typing: any object with describe()
    for s in shapes:
        s.describe()

print_all([Circle(3), Rectangle(4, 5)])

s = Circle(2)                        # Python: no upcast typing needed
print(s.area())                      # Circle.area runs
# isinstance check before using subclass-only ability:
if isinstance(s, Circle):
    s.draw()
    print("kind=" + s.kind())
# Shape("x")  # TypeError: abstract class (cannot instantiate)`,
        cpp: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Drawable {                     // interface: pure virtuals only
public:
    virtual void draw() = 0;
    virtual string kind() { return "drawable"; }
    virtual ~Drawable() = default;
};

class Shape {                        // abstract class: shared state + pure virtual
protected:
    string name;
public:
    Shape(string n) : name(n) {}
    virtual double area() = 0;       // pure virtual => abstract
    void describe() { cout << name << " area=" << area() << endl; }
    virtual ~Shape() = default;
};

class Circle : public Shape, public Drawable {   // multiple inheritance (interfaces)
    double r;
public:
    Circle(double r_) : Shape("Circle"), r(r_) {}
    double area() override { return 3.14159 * r * r; }
    void draw() override { cout << "Drawing circle r=" << r << endl; }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double w_, double h_) : Shape("Rectangle"), w(w_), h(h_) {}
    double area() override { return w * h; }
};

void printAll(const vector<Shape*>& shapes) {   // pointers to base (polymorphism)
    for (Shape* s : shapes) s->describe();      // virtual dispatch
}

int main() {
    vector<Shape*> shapes = { new Circle(3), new Rectangle(4, 5) };
    printAll(shapes);

    Shape* s = new Circle(2);                 // upcast
    cout << s->area() << endl;                // Circle::area
    if (Circle* c = dynamic_cast<Circle*>(s)) {   // safe downcast
        c->draw();
        cout << "kind=" << c->kind() << endl;
    }
    // Shape bad("x");                      // ERROR: abstract class
    for (Shape* p : shapes) delete p;         // virtual dtor: correct cleanup
    delete s;
    return 0;
}`,
        output: "Circle area=28.274...\nRectangle area=20.0\n12.566...\nDrawing circle r=2.0\nkind=drawable",
        points: [
            "Interface vs abstract class: interface = capability contract (a class can implement many); abstract class = shared code/state + partial contract (single inheritance in Java). Rule of thumb: 'is it described by a verb it can do?' -> interface; 'is it a kind of X with shared guts?' -> abstract class.",
            "You cannot instantiate abstract classes/interfaces (Java/Python ABC/C++ pure virtual) — guaranteed incomplete parts.",
            "Polymorphism needs: inheritance + overriding + base reference. Dispatch happens on the OBJECT, never the declared type.",
            "Downcast only after instanceof (Java pattern matching) / isinstance (Python) / dynamic_cast (C++). Blind downcast = ClassCastException / crash.",
            "Java 8 default methods let interfaces carry shared behaviour without breaking implementers. Python ABCs + duck typing achieve similar flexibility more loosely.",
            "final class/method (Java), sealed classes (Java 17): restrict extension when the design must be closed (e.g. String is final for security)."
        ],
        mistakes: [
            "Trying to call draw() through a Shape reference (declared type has no such method) — keep capabilities on the interface type.",
            "Abstract class with no abstract methods is legal (you just can't instantiate it) — sometimes useful to force factory creation.",
            "C++ slicing: storing Shape by value in a vector copies the base part only and kills polymorphism — always store pointers/references to polymorphic types.",
            "Python: forgetting @abstractmethod (or inheriting ABC) lets incomplete classes instantiate silently."
        ],
        practice: "Add Triangle (Shape) and a Square that is both Shape and Drawable. Write a totalArea(Shape[]) using only the interface. Explain why printAll works unchanged for new shapes (Open/Closed)."
      },
      {
        slug: "library-system",
        title: "Capstone: Small Library System (Complete Program)",
        simple: "This capstone puts everything together: Book objects with private state, a Library that keeps them in a list plus who borrowed what, and simple rules (cannot borrow an issued book, cannot return a book nobody borrowed). Real programs are exactly this - small classes with clear responsibilities.",
        core: "Core idea: real programs COMPOSE these pieces — classes with encapsulated state, a collection managing objects, validation, and search. This capstone (syllabus practice for OOP) is one complete runnable system: add books/members, borrow/return with rules, search by title/author. Study how each earlier lesson appears: constructors, private fields + getters, List storage, boolean-returning operations with failure cases handled instead of crashing.",
        java: `import java.util.*;

class Book {
    private String isbn, title, author;
    private boolean available = true;
    Book(String isbn, String title, String author) {
        this.isbn = isbn; this.title = title; this.author = author;
    }
    String getTitle() { return title; }
    String getAuthor() { return author; }
    String getIsbn() { return isbn; }
    boolean isAvailable() { return available; }
    void setAvailable(boolean a) { available = a; }
    @Override public String toString() {
        return "[" + isbn + "] " + title + " by " + author
             + (available ? " (available)" : " (issued)");
    }
}

class Library {
    private List<Book> books = new ArrayList<>();
    private Map<String, String> issuedTo = new HashMap<>(); // isbn -> member

    void addBook(Book b) {
        if (b == null) throw new IllegalArgumentException("book required");
        books.add(b);
    }
    boolean borrow(String isbn, String member) {
        for (Book b : books) if (b.getIsbn().equals(isbn)) {
            if (!b.isAvailable()) return false;
            b.setAvailable(false);
            issuedTo.put(isbn, member);
            return true;
        }
        return false;   // not found
    }
    boolean returnBook(String isbn) {
        for (Book b : books) if (b.getIsbn().equals(isbn) && !b.isAvailable()) {
            b.setAvailable(true);
            issuedTo.remove(isbn);
            return true;
        }
        return false;
    }
    List<Book> searchByAuthor(String author) {
        List<Book> out = new ArrayList<>();
        for (Book b : books)
            if (b.getAuthor().equalsIgnoreCase(author)) out.add(b);
        return out;
    }
    void listAll() { for (Book b : books) System.out.println(b); }
}

public class LibrarySystem {
    public static void main(String[] args) {
        Library lib = new Library();
        lib.addBook(new Book("978-1", "Algorithms", "CLRS"));
        lib.addBook(new Book("978-2", "Clean Code", "Martin"));
        lib.addBook(new Book("978-3", "Effective Java", "Bloch"));

        System.out.println("borrow 978-2 by Asha: " + lib.borrow("978-2", "Asha"));
        System.out.println("borrow again (issued): " + lib.borrow("978-2", "Rahul"));
        System.out.println("search CLRS: " + lib.searchByAuthor("CLRS"));
        lib.listAll();
        System.out.println("return 978-2: " + lib.returnBook("978-2"));
        lib.listAll();
    }
}`,
        python: `class Book:
    def __init__(self, isbn, title, author):
        self.isbn = isbn
        self.title = title
        self.author = author
        self.available = True

    def __str__(self):
        state = "available" if self.available else "issued"
        return ("[" + self.isbn + "] " + self.title + " by "
                + self.author + " (" + state + ")")


class Library:
    def __init__(self):
        self.books = []
        self.issued_to = {}      # isbn -> member

    def add_book(self, book):
        if book is None:
            raise ValueError("book required")
        self.books.append(book)

    def borrow(self, isbn, member):
        for b in self.books:
            if b.isbn == isbn:
                if not b.available:
                    return False
                b.available = False
                self.issued_to[isbn] = member
                return True
        return False

    def return_book(self, isbn):
        for b in self.books:
            if b.isbn == isbn and not b.available:
                b.available = True
                self.issued_to.pop(isbn, None)
                return True
        return False

    def search_by_author(self, author):
        return [b for b in self.books if b.author.lower() == author.lower()]

    def list_all(self):
        for b in self.books:
            print(b)


lib = Library()
lib.add_book(Book("978-1", "Algorithms", "CLRS"))
lib.add_book(Book("978-2", "Clean Code", "Martin"))
lib.add_book(Book("978-3", "Effective Java", "Bloch"))

print("borrow 978-2 by Asha:", lib.borrow("978-2", "Asha"))
print("borrow again (issued):", lib.borrow("978-2", "Rahul"))
print("search CLRS:", [str(b) for b in lib.search_by_author("CLRS")])
lib.list_all()
print("return 978-2:", lib.return_book("978-2"))
lib.list_all()`,
        cpp: `#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;

struct Book {
    string isbn, title, author;
    bool available = true;
    Book(string i, string t, string a) : isbn(i), title(t), author(a) {}
    string str() const {
        return "[" + isbn + "] " + title + " by " + author
             + (available ? " (available)" : " (issued)");
    }
};

class Library {
    vector<Book> books;
    unordered_map<string, string> issuedTo;   // isbn -> member
public:
    void addBook(const Book& b) { books.push_back(b); }

    bool borrow(const string& isbn, const string& member) {
        for (auto& b : books) if (b.isbn == isbn) {
            if (!b.available) return false;
            b.available = false;
            issuedTo[isbn] = member;
            return true;
        }
        return false;
    }
    bool returnBook(const string& isbn) {
        for (auto& b : books)
            if (b.isbn == isbn && !b.available) {
                b.available = true;
                issuedTo.erase(isbn);
                return true;
            }
        return false;
    }
    vector<Book> searchByAuthor(const string& author) {
        vector<Book> out;
        for (auto& b : books)
            if (b.author == author) out.push_back(b);
        return out;
    }
    void listAll() const {
        for (auto& b : books) cout << b.str() << endl;
    }
};

int main() {
    Library lib;
    lib.addBook({"978-1", "Algorithms", "CLRS"});
    lib.addBook({"978-2", "Clean Code", "Martin"});
    lib.addBook({"978-3", "Effective Java", "Bloch"});

    cout << "borrow 978-2 by Asha: " << lib.borrow("978-2", "Asha") << endl;
    cout << "borrow again (issued): " << lib.borrow("978-2", "Rahul") << endl;
    cout << "search CLRS: ";
    for (auto& b : lib.searchByAuthor("CLRS")) cout << b.str();
    cout << endl;
    lib.listAll();
    cout << "return 978-2: " << lib.returnBook("978-2") << endl;
    lib.listAll();
    return 0;
}`,
        output: "borrow 978-2 by Asha: true\nborrow again (issued): false\nsearch CLRS: [[978-1] Algorithms by CLRS (available)]\n[978-1] Algorithms by CLRS (available)\n[978-2] Clean Code by Martin (issued)\n[978-3] Effective Java by Bloch (available)\nreturn 978-2: true\n... 978-2 back to (available)",
        points: [
            "State ownership: Book owns its availability flag; Library owns the collection + issue-records map — separation keeps rules in one place.",
            "Operations return success booleans for EXPECTED failures (already issued / not found) and throw only for programmer errors (null book) — a key design judgement.",
            "Search is a linear scan O(n) — fine for a small library; a Map by author would make it O(1)-ish at extra memory (the Collections unit trade-off).",
            "C++ copies Book objects into the vector (safe here: no pointers inside). Java/Python store references — the same object is shared, updates visible everywhere.",
            "Next steps this design enables: due dates + fines (add fields), member limits (count issuedTo values), persistence (file I/O lesson), sorting (Comparator lesson)."
        ],
        mistakes: [
            "Storing availability only in the map (split state) — one source of truth per fact.",
            "Crashing on borrow of unknown ISBN instead of returning false.",
            "Comparing ISBN strings with == in Java (use equals) — works by pool accident, fails for runtime input.",
            "In C++, returning references/iterators to vector elements that later reallocate (dangling) — copy or reserve/index carefully."
        ],
        practice: "Add due-date + fine calculation on late return, and a max-3-books-per-member rule using issuedTo. Test: borrow 4th book must fail; return after due date prints fine."
      }
    ]
  }
  ,
  {
    id: 5, title: "Collections", priority: "HIGH",
    topics: [
      {
        slug: "collections-overview",
        title: "Collections Map — List, Set, Map, Queue, Deque (Choosing)",
        simple: "Collections are ready-made containers with promises: a list keeps order, a set rejects duplicates, a map links keys to values, a queue serves people in turn. Choosing the right container is choosing the right promise for your job.",
        core: "Core idea: collections are ready-made containers with GUARANTEED complexity — pick by the operations you need, not by habit. List = ordered, duplicates allowed, index access. Set = no duplicates, membership tests. Map = key->value lookups. Queue = FIFO processing. Deque = double-ended (stack AND queue). The interview skill is CHOOSING: frequency counting -> HashMap; unique elements -> HashSet; sorted order -> Tree* or sort; heap -> PriorityQueue; LIFO/queue both ends -> ArrayDeque.",
        java: `import java.util.*;

public class CollectionsMap {
    static void show(Collection<String> c, String name) {
        System.out.println(name + " " + c.getClass().getSimpleName() + " -> " + c);
    }
    public static void main(String[] args) {
        // LIST family (ordered, duplicates OK)
        List<String> list = new ArrayList<>();
        list.add("one"); list.add("two"); list.add("one");   // dup allowed
        System.out.println("List: " + list + " get(1)=" + list.get(1));

        // SET family (NO duplicates)
        Set<String> set = new HashSet<>();
        set.add("one"); set.add("two"); set.add("one");      // dup ignored
        System.out.println("Set: " + set + " contains two=" + set.contains("two"));

        // MAP family (key -> value)
        Map<String, Integer> freq = new HashMap<>();
        freq.put("a", 1); freq.put("b", 2);
        freq.put("a", freq.getOrDefault("a", 0) + 1);        // update existing key
        System.out.println("Map: " + freq + " a=" + freq.get("a"));

        // QUEUE / DEQUE family
        Queue<String> q = new ArrayDeque<>();
        q.offer("first"); q.offer("second");
        System.out.println("Queue poll -> " + q.poll());     // FIFO: first

        Deque<String> dq = new ArrayDeque<>();
        dq.push("bottom"); dq.push("top");                   // stack-end ops
        System.out.println("Deque peek(pop-end) -> " + dq.peek());
        System.out.println("Deque pop -> " + dq.pop());

        // SORTED variants (order guaranteed, slightly slower)
        Set<String> sorted = new TreeSet<>();
        sorted.add("banana"); sorted.add("apple"); sorted.add("cherry");
        System.out.println("TreeSet(sorted): " + sorted);

        // CHOOSING (the actual interview answer):
        //  freq counting -> HashMap      unique/elem test -> HashSet
        //  order + index -> ArrayList    order + sorted  -> TreeSet/TreeMap
        //  BFS/queue     -> ArrayDeque   min/max         -> PriorityQueue
        //  LIFO stack    -> ArrayDeque (preferred over legacy Stack)
    }
}`,
        python: `# Python collections: list, dict (Map), set (Set), deque (Queue/Deque)
lst = ["one", "two", "one"]          # list: ordered, dup allowed
print("List:", lst, "lst[1] =", lst[1])

s = {"one", "two", "one"}            # set: dup ignored
print("Set:", s, "contains two =", "two" in s)

freq = {}                            # dict = HashMap
freq["a"] = freq.get("a", 0) + 1
freq["a"] = freq.get("a", 0) + 1
freq["b"] = 1
print("Map:", freq)

from collections import deque
q = deque()                          # queue/deque in one
q.append("first"); q.append("second")
print("Queue popleft ->", q.popleft())       # FIFO: first

dq = deque()
dq.append("bottom"); dq.append("top")        # stack-end ops
print("Deque peek right ->", dq[-1])
print("Deque pop ->", dq.pop())

sorted_set = sorted({"banana", "apple", "cherry"})  # no TreeSet: sort on demand
print("sorted:", sorted_set)

# heapq is Python's PriorityQueue (min-heap on a list)
import heapq
h = [5, 2, 9, 1]
heapq.heapify(h)
print("heap min pop ->", heapq.heappop(h))    # 1`,
        cpp: `#include <iostream>
#include <vector>
#include <set>
#include <unordered_set>
#include <map>
#include <unordered_map>
#include <queue>
#include <deque>
#include <algorithm>
using namespace std;

int main() {
    // LIST: vector (ordered, duplicates OK, O(1) index)
    vector<string> list = {"one", "two", "one"};
    cout << "List size=" << list.size() << " [1]=" << list[1] << endl;

    // SET: unordered_set (no duplicates, O(1) avg lookup)
    unordered_set<string> set = {"one", "two", "one"};
    cout << "Set size=" << set.size()
         << " contains two=" << set.count("two") << endl;

    // MAP: unordered_map (key -> value, "HashMap")
    unordered_map<string, int> freq;
    freq["a"]++;
    freq["a"]++;
    freq["b"] = 1;
    cout << "Map a=" << freq["a"] << " b=" << freq["b"] << endl;

    // QUEUE: std::queue on deque (FIFO)
    queue<string> q;
    q.push("first"); q.push("second");
    cout << "Queue front->pop: " << q.front() << endl;
    q.pop();

    // DEQUE: both-ends access (stack + queue)
    deque<string> dq;
    dq.push_front("bottom"); dq.push_back("top");
    cout << "Deque back=" << dq.back() << endl;
    dq.pop_back();

    // SORTED set: std::set keeps elements ordered
    set<string> sorted = {"banana", "apple", "cherry"};
    cout << "std::set(sorted):";
    for (auto& x : sorted) cout << " " << x;
    cout << endl;

    // PRIORITY QUEUE: max-heap by default (min with greater<>)
    priority_queue<int> pq;
    pq.push(5); pq.push(2); pq.push(9);
    cout << "PQ top=" << pq.top() << endl;   // 9 (max first!)
    return 0;
}`,
        output: "List: [one, two, one]\nSet: [one, two] (order unspecified for HashSet)\nMap: {a=2, b=1}\nQueue poll/front -> first\nTreeSet/std::set: apple banana cherry",
        points: [
            "Choose by operations + complexity guarantee, then by ordering needs. Interviewers probe: 'why HashMap here and not TreeMap?' (speed vs sorted order).",
            "Hash-based (HashMap/HashSet/unordered_*): O(1) average ops, NO iteration order guarantee. Tree-based: O(log n) ops, sorted order guaranteed.",
            "ArrayList: O(1) get, O(n) insert/delete in middle (shifting). LinkedList: O(n) get, O(1) insert/delete at ends — rarely the best choice in practice.",
            "ArrayDeque beats legacy java.util.Stack/Queue impls (resizable, faster, no synchronized overhead). Python deque/list+index; C++ deque/vector/stack adapters.",
            "Duplicates: List allows, Set forbids (extra add() return tells you if it was new — exploit for 'first duplicate' problems)."
        ],
        mistakes: [
            "HashSet/HashMap iteration order relied upon for output — it's unspecified; sort explicitly if order matters.",
            "Using LinkedList for random access (get(i) walks node by node O(n)).",
            "Forgetting that HashMap allows ONE null key (and many null values); TreeMap forbids null keys.",
            "C++: std::set is a tree (sorted, O(log n)); unordered_set is the hash one — names mislead beginners."
        ],
        practice: "For each job pick the structure + justify in one line: (a) count word frequencies novel-wide, (b) maintain the 10 largest heaps-stream numbers, (c) undo button history, (d) autocompleted sorted prefix search."
      },
      {
        slug: "list-iteration",
        title: "ArrayList, LinkedList & Safe Iteration",
        simple: "An ArrayList is a resizable row of boxes - fast to peek at any box, slower to insert in the middle because boxes must shift. The golden rule of loops: never remove items while simply walking through them. Use an iterator, go backwards, or build a filtered new list.",
        core: "Core idea: ArrayList = resizable array (fast index, costly middle inserts due to shifting). LinkedList = doubly-linked nodes (fast end ops, slow index). The professional skill is ITERATION: for-each (can't remove safely mid-loop — ConcurrentModificationException), explicit Iterator (remove() is legal), backwards index loop (safe removal on ArrayList), ListIterator (bidirectional + set()). Amortized growth of ArrayList (1.5x) makes appends O(1) average.",
        java: `import java.util.*;

public class ListIteration {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>(List.of("Asha", "Rahul", "Meera", "Vikram"));
        names.add("Zara");                       // append (amortized O(1))
        names.add(1, "Inserted");                // middle insert: shifts right O(n)
        System.out.println(names);
        System.out.println("get(2)=" + names.get(2) + " size=" + names.size()
            + " contains=" + names.contains("Meera")
            + " indexOf=" + names.indexOf("Meera"));

        // 1) Enhanced for-each: READ-ONLY traversal (no structural change!)
        for (String n : names) System.out.print(n + " ");
        System.out.println();

        // 2) Iterator: the SAFE way to remove while traversing
        Iterator<String> it = names.iterator();
        while (it.hasNext()) {
            if (it.next().equals("Inserted")) it.remove();   // legal!
        }
        System.out.println("after iterator remove: " + names);

        // 3) Index loop: safe removal going BACKWARDS (indices don't shift under you)
        List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));
        for (int i = nums.size() - 1; i >= 0; i--)
            if (nums.get(i) % 2 == 0) nums.remove(i);
        System.out.println("odds kept: " + nums);            // [1, 3, 5]

        // This would CRASH (don't uncomment):
        // for (String n : names) names.remove(n);
        // -> ConcurrentModificationException (fail-fast iterator)

        // 4) ListIterator: forward + backward + set()
        ListIterator<String> li = names.listIterator();
        while (li.hasNext()) {
            String n = li.next();
            if (n.equals("Asha")) li.set("Asha K.");        // replace in place
        }
        System.out.println(names);

        // 5) LinkedList: fast ends, slow middle random access
        LinkedList<String> ll = new LinkedList<>();
        ll.addFirst("head"); ll.addLast("tail"); ll.add(1, "mid");
        System.out.println("LinkedList: " + ll + " get(1)=" + ll.get(1) + " (O(n) walk!)");
    }
}`,
        python: `names = ["Asha", "Rahul", "Meera", "Vikram"]
names.append("Zara")                 # amortized O(1)
names.insert(1, "Inserted")          # shifts right O(n)
print(names)
print("get(2) =", names[2], "len =", len(names),
      "contains =", "Meera" in names, "index =", names.index("Meera"))

for n in names:                      # for-each: read-only idiom
    print(n, end=" ")
print()

# Safe removal idiom 1: rebuild filtered list (preferred in Python)
names2 = [n for n in names if n != "Inserted"]
print("filtered:", names2)

# Safe removal idiom 2: iterate BACKWARDS by index
nums = [1, 2, 3, 4, 5, 6]
for i in range(len(nums) - 1, -1, -1):
    if nums[i] % 2 == 0:
        del nums[i]
print("odds kept:", nums)

# Mutating while iterating FORWARD skips elements - classic bug:
# for n in names: names.remove(n)   # skips every other element!
names3 = ["Asha K.", "Rahul", "Meera", "Vikram", "Zara"]
for i in range(len(names3) - 1, -1, -1):     # rename Asha safely
    if names3[i] == "Asha":
        names3[i] = "Asha K."
print(names3)

# LinkedList equivalent: collections.deque (fast ends) / list scenarios
from collections import deque
dq = deque(["head", "tail"])
dq.appendleft("new-head")            # O(1) at both ends
dq.append("new-tail")
print("deque:", dq, "middle access is O(n):", dq[1])`,
        cpp: `#include <iostream>
#include <vector>
#include <list>
#include <algorithm>
using namespace std;

template <typename T>
void printVec(const vector<T>& v) {
    for (auto& x : v) cout << x << " ";
    cout << endl;
}

int main() {
    vector<string> names = {"Asha", "Rahul", "Meera", "Vikram"};
    names.push_back("Zara");                       // amortized O(1)
    names.insert(names.begin() + 1, "Inserted");   // shifts right O(n)
    printVec(names);
    cout << "names[2]=" << names[2] << " size=" << names.size()
         << " find=" << (find(names.begin(), names.end(), "Meera") - names.begin()) << endl;

    for (auto& n : names) cout << n << " ";        // range-for (read-mostly)
    cout << endl;

    // Safe removal 1: erase-remove idiom (THE canonical C++ way)
    names.erase(remove(names.begin(), names.end(), string("Inserted")), names.end());
    printVec(names);

    // Safe removal 2: backwards index loop
    vector<int> nums = {1, 2, 3, 4, 5, 6};
    for (int i = (int)nums.size() - 1; i >= 0; i--)
        if (nums[i] % 2 == 0) nums.erase(nums.begin() + i);
    printVec(nums);                                // 1 3 5

    // Iterator invalidation RULE: erase returns iterator AFTER removed elem
    auto it = find(names.begin(), names.end(), "Asha");
    if (it != names.end()) *it = "Asha K.";        // rename via iterator
    printVec(names);

    // std::list (linked): O(1) splice/erase anywhere, O(n) positional walk
    list<string> ll = {"head", "tail"};
    ll.push_front("new-head");
    ll.push_back("new-tail");
    ll.insert(next(ll.begin()), "mid");            // iterator arithmetic only!
    cout << "list: ";
    for (auto& x : ll) cout << x << " ";
    cout << endl;
    return 0;
}`,
        output: "Java: [Asha, Inserted, Rahul, Meera, Vikram, Zara] -> after remove: [Asha, Rahul, Meera, Vikram, Zara]; odds [1, 3, 5]; Asha K.\nPython/C++: same shapes (filtered/backwards idioms shown)",
        points: [
            "Removing during enhanced for-each (Java) throws ConcurrentModificationException — use Iterator.remove(), backwards index loop, or rebuild a filtered copy.",
            "Python mutating a list during forward iteration SKIPS elements silently (no exception) — worse bug. Filter-rebuild or backwards loop.",
            "C++ iterators invalidate on erase/insert (vector) — use it = erase(...) return value; never touch a dangling iterator.",
            "ArrayList/vector growth is geometric (x1.5-2) so appends amortize to O(1); worst-case single insert still O(n) shift — capacity() vs size() (Java) / reserve() (C++).",
            "LinkedList/list: no random access; positional ops need iterator walking O(n). deque is the better both-ends structure in Python/C++."
        ],
        mistakes: [
            "for-each + list.remove inside (Java crash / Python silent skip).",
            "C++: it = v.erase(it) ignored, then using stale it (undefined behaviour).",
            "Using LinkedList.get(i) in a loop -> O(n^2) total.",
            "Modifying a list while another iterator over it is active (fail-fast vs silent corruption)."
        ],
        practice: "Remove all names starting with 'A' three ways (iterator / backwards / filter-rebuild) in your language. Which is O(n)? Which allocates a new list?"
      },
      {
        slug: "hashmap-frequency",
        title: "HashMap & HashSet — Frequency Counting, equals/hashCode",
        simple: "A hash map is a superhero register book: give it a key and it jumps almost straight to that key answer instead of checking every page. It works by turning the key into a bucket number - and equal keys must always get the same bucket number, otherwise answers get lost.",
        core: "Core idea: a hash structure buckets keys by HASH CODE into an array of buckets; lookup jumps to one bucket and compares keys with equals — average O(1). The contract: equal objects MUST have equal hashCodes, and hashCode must stay stable while the object is a key. Break it and entries 'disappear' (looked up in the wrong bucket). Sorting variant (TreeMap) trades speed O(log n) for ordered keys. Frequency counting is the canonical HashMap program: getOrDefault(x,0)+1 per element.",
        java: `import java.util.*;

public class HashDemo {
    // Custom key class: equals + hashCode MUST be overridden TOGETHER
    static class Point {
        final int x, y;
        Point(int x, int y) { this.x = x; this.y = y; }
        @Override public boolean equals(Object o) {
            if (this == o) return true;
            if (!(o instanceof Point p)) return false;
            return x == p.x && y == p.y;
        }
        @Override public int hashCode() { return Objects.hash(x, y); }
    }

    public static void main(String[] args) {
        // --- Frequency counting (THE canonical HashMap program) ---
        int[] arr = {1, 2, 2, 3, 3, 3, 2};
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : arr) freq.put(x, freq.getOrDefault(x, 0) + 1);
        System.out.println("freq=" + freq);                    // {1=1, 2=3, 3=3}
        System.out.println("count of 2 = " + freq.get(2));     // 3
        System.out.println("contains 9? " + freq.containsKey(9)); // false

        // --- getOrDefault vs get (null trap) ---
        System.out.println("get(9)=" + freq.get(9));           // null!
        System.out.println("getOrDefault(9,-1)=" + freq.getOrDefault(9, -1)); // -1

        // --- Iteration styles ---
        for (Map.Entry<Integer, Integer> e : freq.entrySet())
            System.out.println(e.getKey() + " -> " + e.getValue());
        freq.forEach((k, v) -> System.out.print(k + ":" + v + " ")); // lambda
        System.out.println();

        // --- HashSet: duplicates vanish ---
        Set<String> seen = new HashSet<>();
        System.out.println(seen.add("a") + " " + seen.add("a") + " " + seen.add("b")); // true false true

        // --- Why equals/hashCode matter for custom keys ---
        Set<Point> points = new HashSet<>();
        points.add(new Point(1, 2));
        points.add(new Point(1, 2));    // duplicate by VALUE if contract honoured
        System.out.println("unique points=" + points.size());  // 1 - contract works!

        // --- TreeMap: sorted keys (O(log n) ops) ---
        Map<String, Integer> sorted = new TreeMap<>();
        sorted.put("banana", 3); sorted.put("apple", 1); sorted.put("cherry", 2);
        System.out.println("TreeMap sorted: " + sorted);       // apple, banana, cherry

        // --- Choosing (interview soundbite) ---
        // "Frequency counting -> HashMap (O(1) avg lookups = O(n) total).
        //  Need keys sorted -> TreeMap (O(n log n), ordered iteration)."
    }
}`,
        python: `from collections import Counter

arr = [1, 2, 2, 3, 3, 3, 2]
freq = {}
for x in arr:
    freq[x] = freq.get(x, 0) + 1          # getOrDefault idiom
print("freq =", freq)                     # {1: 1, 2: 3, 3: 3}
print("count of 2 =", freq[2])
print("contains 9?", 9 in freq)
print("getOrDefault:", freq.get(9, -1))   # dict.get(key, default) - no null trap

for k, v in freq.items():
    print(k, "->", v)

seen = set()
print(seen.add("a"), seen.add("b"))       # set.add returns None in Python!
print(len({"a", "a", "b"}))               # 2 (dup ignored)

# Most-frequent shortcut: Counter (freq built in)
print(Counter(arr).most_common(1))        # [(2, 3)]

# Custom keys: Python uses __hash__ + __eq__ (same contract!)
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __hash__(self):
        return hash((self.x, self.y))
    def __eq__(self, other):
        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)

points = {Point(1, 2), Point(1, 2)}
print("unique points =", len(points))     # 1 if contract honoured

# Sorted: dict(sorted(freq.items())) - Python dicts keep insertion order
print("sorted =", dict(sorted(freq.items())))`,
        cpp: `#include <iostream>
#include <unordered_map>
#include <unordered_set>
#include <map>
#include <string>
using namespace std;

struct Point {
    int x, y;
    bool operator==(const Point& o) const { return x == o.x && y == o.y; }
};
// Custom hash for unordered_set/map keys:
struct PointHash {
    size_t operator()(const Point& p) const {
        return hash<int>{}(p.x * 31 + p.y);
    }
};

int main() {
    // --- Frequency counting ---
    vector<int> arr = {1, 2, 2, 3, 3, 3, 2};
    unordered_map<int, int> freq;
    for (int x : arr) freq[x]++;                 // operator[] default-inserts 0!
    cout << "freq: ";
    for (auto& [k, v] : freq) cout << k << "=" << v << " ";
    cout << "\\ncount of 2 = " << freq[2] << endl;
    cout << "contains 9? " << freq.count(9) << endl;      // 0 (count = 0/1!)

    // operator[] TRAP: freq[9] INSERTS a 9->0 entry. Use find() to probe:
    auto it = freq.find(9);
    cout << "find(9) safe? " << (it == freq.end() ? "not found" : "found") << endl;

    // --- unordered_set: duplicates vanish ---
    unordered_set<string> seen;
    cout << seen.insert("a").second << " "      // .second = was newly inserted?
         << seen.insert("a").second << " "
         << seen.insert("b").second << endl;    // 1 0 1

    // --- Custom keys need operator== AND a hash ---
    unordered_set<Point, PointHash> points;
    points.insert({1, 2});
    points.insert({1, 2});
    cout << "unique points=" << points.size() << endl;   // 1

    // --- std::map: sorted (tree) variant ---
    map<string, int> sorted;
    sorted["banana"] = 3; sorted["apple"] = 1; sorted["cherry"] = 2;
    cout << "std::map sorted:";
    for (auto& [k, v] : sorted) cout << " " << k;
    cout << endl;
    return 0;
}`,
        output: "freq={1=1, 2=3, 3=3}  count of 2 = 3\nunique points=1 (equals/hashCode honoured)\nTreeMap/std::map sorted: apple banana cherry",
        points: [
            "THE contract: a.equals(b) == true  =>  a.hashCode() == b.hashCode(). Violate it and HashMap 'loses' keys that are actually present.",
            "Never mutate a field used by hashCode while the object sits in a HashSet/HashMap key — it becomes unreachable in the wrong bucket.",
            "freq[x]++ in C++ silently INSERTS missing keys (side-effect trap when probing with []); Java get() returns null (NPE trap on unboxing); Python dict.get(k, default) is the safe idiom.",
            "HashMap average O(1) ops, worst-case O(n) under hash collisions (Java treeifies long buckets to O(log n)). TreeMap always O(log n) with sorted order.",
            "Choose: HashMap = speed, TreeMap = order. Frequency counting with HashMap = O(n) total — say this in interviews."
        ],
        mistakes: [
            "Overriding equals without hashCode (or vice versa) for map/set keys.",
            "Using a mutable object's field in hashCode then changing it after insertion.",
            "freq.get(9) null then unboxing to int -> NullPointerException (Java).",
            "C++: probing with operator[] and accidentally inserting junk keys."
        ],
        practice: "Write frequency count that also prints values sorted by count descending (then key). Then make a HashSet of strings and find the first duplicate in an array using set.add's return value."
      },
      {
        slug: "queue-deque-pq",
        title: "Queue, Deque & PriorityQueue — Comparable vs Comparator",
        simple: "A queue is a line of people: first come, first served. A deque is a line you can join or leave from both ends. A priority queue always serves the most important person first, like an emergency ward serving the most serious patient first.",
        core: "Core idea: Queue = FIFO (offer/poll/peek). Deque = both ends: it is the modern Java stack AND queue (ArrayDeque push/pop/peek + offer/poll). PriorityQueue = heap-ordered: smallest (or largest, with reverse comparator) comes out first — the engine of Dijkstra, scheduling and 'k largest' problems. Ordering custom objects needs Comparable (natural order, inside the class) or Comparator (external rule) — know both.",
        java: `import java.util.*;

// Comparable: natural ordering defined INSIDE the class (by marks)
class Student implements Comparable<Student> {
    String name; int marks;
    Student(String n, int m) { name = n; marks = m; }
    @Override public int compareTo(Student o) {
        return Integer.compare(this.marks, o.marks);  // ascending marks
    }
    @Override public String toString() { return name + "(" + marks + ")"; }
}

public class QueueDemo {
    public static void main(String[] args) {
        // --- Queue (FIFO) via ArrayDeque ---
        Queue<String> q = new ArrayDeque<>();
        q.offer("Asha"); q.offer("Rahul"); q.offer("Meera");
        System.out.println("peek=" + q.peek());      // Asha (front, no remove)
        System.out.println("poll=" + q.poll());      // Asha (removed)
        System.out.println("poll=" + q.poll());      // Rahul
        System.out.println("remaining=" + q);        // [Meera]

        // --- Deque as STACK (LIFO) via ArrayDeque ---
        Deque<String> stack = new ArrayDeque<>();
        stack.push("plate1"); stack.push("plate2"); stack.push("plate3");
        System.out.println("stack peek=" + stack.peek());  // plate3 (top)
        System.out.println("stack pop=" + stack.pop());    // plate3
        System.out.println("stack now=" + stack);          // [plate2, plate1]

        // --- PriorityQueue: natural order = MIN-heap ---
        PriorityQueue<Integer> minPq = new PriorityQueue<>();
        minPq.offer(5); minPq.offer(2); minPq.offer(9); minPq.offer(1);
        System.out.print("min-heap order: ");
        while (!minPq.isEmpty()) System.out.print(minPq.poll() + " ");
        System.out.println();                                  // 1 2 5 9

        // MAX-heap via reverse comparator
        PriorityQueue<Integer> maxPq = new PriorityQueue<>(Comparator.reverseOrder());
        maxPq.offer(5); maxPq.offer(2); maxPq.offer(9);
        System.out.println("max first=" + maxPq.peek());        // 9

        // --- Comparable (natural) vs Comparator (custom rule) ---
        List<Student> students = new ArrayList<>(List.of(
            new Student("Asha", 85), new Student("Rahul", 92), new Student("Meera", 85)));
        Collections.sort(students);                               // natural (marks asc)
        System.out.println("by marks: " + students);
        students.sort(Comparator.comparingInt((Student s) -> s.marks)
                    .thenComparing(s -> s.name));                 // marks, then name
        System.out.println("by marks,name: " + students);
        students.sort((a, b) -> b.marks - a.marks);               // lambda = descending marks
        System.out.println("desc marks: " + students);
        // NOTE b.marks - a.marks overflows for extremes; Integer.compare is safer.
    }
}`,
        python: `from collections import deque
import heapq

# Queue (FIFO) via deque
q = deque(["Asha", "Rahul", "Meera"])
print("peek (left) =", q[0])                # Asha
print("popleft =", q.popleft())             # Asha removed
print("popleft =", q.popleft())             # Rahul
print("remaining =", list(q))               # ['Meera']

# Deque as STACK at the right end
dq = deque(["plate1", "plate2", "plate3"])
print("stack peek right =", dq[-1])         # plate3
print("stack pop =", dq.pop())              # plate3
print("stack now =", list(dq))

# PriorityQueue: heapq is a MIN-heap; negate for max-heap
h = []
for x in [5, 2, 9, 1]:
    heapq.heappush(h, x)
out = []
while h:
    out.append(heapq.heappop(h))
print("min-heap order:", out)               # [1, 2, 5, 9]

maxh = [-x for x in [5, 2, 9]]              # negate trick for max-heap
heapq.heapify(maxh)
print("max first =", -heapq.heappop(maxh))  # 9

# Sorting custom objects: key= function (like Comparator)
students = [("Asha", 85), ("Rahul", 92), ("Meera", 85)]
print("by marks:", sorted(students, key=lambda s: s[1]))
print("by marks,name:", sorted(students, key=lambda s: (s[1], s[0])))
print("desc marks:", sorted(students, key=lambda s: -s[1]))

# Objects: sort with key to a method/attr; functools.cmp_to_key for compare fns
from functools import cmp_to_key
def by_name_desc(a, b):
    return -1 if a[0] > b[0] else (1 if a[0] < b[0] else 0)
print("by name desc:", sorted(students, key=cmp_to_key(by_name_desc)))`,
        cpp: `#include <iostream>
#include <queue>
#include <deque>
#include <vector>
#include <algorithm>
#include <functional>
using namespace std;

struct Student {
    string name;
    int marks;
    // Comparable-like: define < for natural order (marks ascending)
    bool operator<(const Student& o) const { return marks < o.marks; }
};

int main() {
    // --- Queue (FIFO) ---
    queue<string> q;
    q.push("Asha"); q.push("Rahul"); q.push("Meera");
    cout << "peek=" << q.front() << endl;        // Asha
    cout << "pop -> " << q.front() << endl;
    q.pop();                                      // Asha gone
    cout << "next front=" << q.front() << endl;   // Rahul

    // --- Deque as STACK ---
    deque<string> st;
    st.push_back("plate1"); st.push_back("plate2"); st.push_back("plate3");
    cout << "stack back=" << st.back() << endl;   // plate3
    st.pop_back();
    cout << "stack after pop:";                  // plate2, plate1
    for (auto& x : st) cout << " " << x;
    cout << endl;

    // --- PriorityQueue: MAX-heap by default ---
    priority_queue<int> maxPq;
    maxPq.push(5); maxPq.push(2); maxPq.push(9); maxPq.push(1);
    cout << "max-heap order:";
    while (!maxPq.empty()) { cout << " " << maxPq.top(); maxPq.pop(); }
    cout << endl;                                 // 9 5 2 1

    // MIN-heap via greater<>
    priority_queue<int, vector<int>, greater<int>> minPq;
    minPq.push(5); minPq.push(2); minPq.push(9); minPq.push(1);
    cout << "min-heap order:";
    while (!minPq.empty()) { cout << " " << minPq.top(); minPq.pop(); }
    cout << endl;                                 // 1 2 5 9

    // --- Sorting with custom comparators ---
    vector<Student> students = {{"Asha",85},{"Rahul",92},{"Meera",85}};
    sort(students.begin(), students.end());       // uses operator< (marks asc)
    cout << "by marks:";
    for (auto& s : students) cout << " " << s.name << "(" << s.marks << ")";
    cout << endl;

    sort(students.begin(), students.end(), [](const Student& a, const Student& b){
        if (a.marks != b.marks) return a.marks > b.marks;   // desc marks
        return a.name > b.name;                              // then name desc
    });
    cout << "lambda comparator:";
    for (auto& s : students) cout << " " << s.name << "(" << s.marks << ")";
    cout << endl;
    return 0;
}`,
        output: "peek=Asha poll=Asha poll=Rahul remaining=[Meera]\nmin-heap order: 1 2 5 9 (Java/Python) — max-heap 9 first with reverse/greater idiom (C++ default)\nStudents sorted by marks then name",
        points: [
            "offer/poll/peek (Java Queue) return null/false on empty instead of throwing (vs add/remove/element) — prefer the safe trio in production code.",
            "ArrayDeque is THE Java deque (no null elements allowed!); legacy Stack class is synchronized/slow — new code uses ArrayDeque.push/pop.",
            "PriorityQueue peek/poll are O(log n) (peek O(1)); it does NOT guarantee full sorted order on iteration — only poll sequence is sorted.",
            "Comparable (one natural order, in-class) vs Comparator (many external rules, composable via thenComparing/chaining, lambdas). Python: key= functions. C++: operator< or lambda comparator (must be strict weak ordering!).",
            "Comparator subtraction (b.marks - a.marks) overflows — use Integer.compare or Long.compare."
        ],
        mistakes: [
            "Iterating a PriorityQueue expecting sorted output (only repeated poll is sorted).",
            "ArrayDeque.add(null) -> NullPointerException (by design).",
            "C++ comparator returning a<=b instead of a<b (undefined behaviour in sort!).",
            "Queue.remove() on empty (throws) when poll() (null) was intended."
        ],
        practice: "Implement 'k largest elements' streaming: keep a min-heap of size k. Then sort Students by (marks desc, name asc) in all three languages."
      },
      {
        slug: "stack-complete",
        title: "Stack — Complete Implementation (push / pop / peek / size / errors)",
        simple: "A stack is a pile of plates: push puts a plate on top, pop takes the top plate away, peek just looks at the top plate without taking it. Last in, first out. A complete stack also answers is it empty, how many plates, and says a clear error on popping an empty pile (underflow) or overfilling (overflow).",
        core: "Core idea (your notes fix): a Stack is LIFO — last in, first out. Complete means FIVE operations plus failure behaviour: push (add top), pop (remove+return top), peek (view top, no remove), isEmpty, size — plus defined UNDERFLOW (pop/peek on empty) and OVERFLOW (push on full, fixed arrays) handling. Peek is NOT optional; neither is testing empty BEFORE pop. This lesson builds it three ways: fixed array (learn the mechanics), growable array (production shape), and library stack (ArrayDeque in Java, list/deque idiom in Python, std::stack in C++).",
        java: `// ============ 1) Fixed-array stack (learn the mechanics) ============
class ArrayStack {
    private final int[] data;
    private int top = -1;                    // index of top element; -1 = empty

    ArrayStack(int capacity) {
        if (capacity <= 0) throw new IllegalArgumentException("capacity > 0 required");
        data = new int[capacity];
    }
    void push(int x) {
        if (isFull()) throw new IllegalStateException("OVERFLOW: stack is full");
        data[++top] = x;
    }
    int pop() {
        if (isEmpty()) throw new IllegalStateException("UNDERFLOW: stack is empty");
        return data[top--];
    }
    int peek() {
        if (isEmpty()) throw new IllegalStateException("UNDERFLOW: stack is empty");
        return data[top];
    }
    boolean isEmpty() { return top < 0; }
    boolean isFull()  { return top == data.length - 1; }
    int size()        { return top + 1; }
    @Override public String toString() {
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i <= top; i++) sb.append(i == 0 ? "" : ", ").append(data[i]);
        return sb.append("] <- top").toString();
    }
}

// ============ 2) Growable stack (ArrayList-backed, generic) ============
class DynStack<T> {
    private final java.util.List<T> items = new java.util.ArrayList<>();
    void push(T x) { items.add(x); }                          // never overflows
    T pop() {
        if (isEmpty()) throw new IllegalStateException("UNDERFLOW: stack is empty");
        return items.remove(items.size() - 1);
    }
    T peek() {
        if (isEmpty()) throw new IllegalStateException("UNDERFLOW: stack is empty");
        return items.get(items.size() - 1);
    }
    boolean isEmpty() { return items.isEmpty(); }
    int size()        { return items.size(); }
}

public class StackComplete {
    public static void main(String[] args) {
        ArrayStack st = new ArrayStack(3);
        System.out.println("empty? " + st.isEmpty() + " size=" + st.size());
        st.push(10); st.push(20); st.push(30);
        System.out.println(st);                       // [10, 20, 30] <- top
        System.out.println("peek (no remove) = " + st.peek() + " size=" + st.size());
        System.out.println("pop = " + st.pop());      // 30 (LIFO)
        System.out.println("peek now = " + st.peek());// 20

        try { st.push(40); st.push(50); }             // OVERFLOW demo (capacity 3)
        catch (IllegalStateException e) { System.out.println(e.getMessage()); }

        st.pop(); st.pop();
        try { st.pop(); }                              // UNDERFLOW demo
        catch (IllegalStateException e) { System.out.println(e.getMessage()); }
        try { st.peek(); }                             // peek on empty: also guarded
        catch (IllegalStateException e) { System.out.println(e.getMessage()); }

        // ============ 3) Library stack: ArrayDeque (preferred in Java) ============
        java.util.Deque<String> lib = new java.util.ArrayDeque<>();
        lib.push("A"); lib.push("B"); lib.push("C");   // push = addFirst
        System.out.println("lib peek=" + lib.peek() + " pop=" + lib.pop()
            + " peek=" + lib.peek() + " empty=" + lib.isEmpty() + " size=" + lib.size());
        // Legacy java.util.Stack exists but is synchronized/slow - avoid in new code.
    }
}`,
        python: `class ArrayStack:
    """List-backed stack with explicit capacity + error handling."""
    def __init__(self, capacity):
        if capacity <= 0:
            raise ValueError("capacity must be > 0")
        self.capacity = capacity
        self.items = []

    def push(self, x):
        if self.is_full():
            raise OverflowError("OVERFLOW: stack is full")
        self.items.append(x)

    def pop(self):
        if self.is_empty():
            raise IndexError("UNDERFLOW: stack is empty")
        return self.items.pop()          # removes & returns last

    def peek(self):
        if self.is_empty():
            raise IndexError("UNDERFLOW: stack is empty")
        return self.items[-1]            # view top WITHOUT removing

    def is_empty(self):
        return len(self.items) == 0

    def is_full(self):
        return len(self.items) == self.capacity

    def size(self):
        return len(self.items)

    def __str__(self):
        return str(self.items) + " <- top"


class DynStack:
    """Growable stack (no capacity limit) - the everyday Python shape."""
    def __init__(self):
        self.items = []
    def push(self, x):
        self.items.append(x)
    def pop(self):
        if self.is_empty():
            raise IndexError("UNDERFLOW: stack is empty")
        return self.items.pop()
    def peek(self):
        if self.is_empty():
            raise IndexError("UNDERFLOW: stack is empty")
        return self.items[-1]
    def is_empty(self):
        return not self.items
    def size(self):
        return len(self.items)


st = ArrayStack(3)
print("empty?", st.is_empty(), "size=", st.size())
st.push(10); st.push(20); st.push(30)
print(st)                                   # [10, 20, 30] <- top
print("peek (no remove) =", st.peek(), "size =", st.size())
print("pop =", st.pop())                    # 30 (LIFO)
print("peek now =", st.peek())              # 20

try:
    st.push(40); st.push(50)                # OVERFLOW (capacity 3)
except OverflowError as e:
    print(e)

st.pop(); st.pop()
try:
    st.pop()                                # UNDERFLOW
except IndexError as e:
    print(e)
try:
    st.peek()                               # peek on empty guarded too
except IndexError as e:
    print(e)

# Library idiom: plain list used as stack (append/pop from END is O(1))
lib = []
lib.append("A"); lib.append("B"); lib.append("C")
print("lib peek =", lib[-1], "pop =", lib.pop(), "peek =", lib[-1],
      "empty =", not lib, "size =", len(lib))`,
        cpp: `#include <iostream>
#include <vector>
#include <stack>
#include <stdexcept>
using namespace std;

// ============ 1) Fixed-array stack (learn the mechanics) ============
class ArrayStack {
    vector<int> data;
    int top = -1;                 // index of top; -1 = empty
public:
    explicit ArrayStack(int capacity) {
        if (capacity <= 0) throw invalid_argument("capacity > 0 required");
        data.resize(capacity);
    }
    void push(int x) {
        if (isFull()) throw overflow_error("OVERFLOW: stack is full");
        data[++top] = x;
    }
    int pop() {
        if (isEmpty()) throw underflow_error("UNDERFLOW: stack is empty");
        return data[top--];
    }
    int peek() const {
        if (isEmpty()) throw underflow_error("UNDERFLOW: stack is empty");
        return data[top];
    }
    bool isEmpty() const { return top < 0; }
    bool isFull() const { return top == (int)data.size() - 1; }
    int size() const { return top + 1; }
};

// ============ 2) Growable stack (vector-backed, template) ============
template <typename T>
class DynStack {
    vector<T> items;
public:
    void push(const T& x) { items.push_back(x); }     // never overflows
    T pop() {
        if (isEmpty()) throw underflow_error("UNDERFLOW: stack is empty");
        T v = items.back(); items.pop_back(); return v;
    }
    T peek() const {
        if (isEmpty()) throw underflow_error("UNDERFLOW: stack is empty");
        return items.back();
    }
    bool isEmpty() const { return items.empty(); }
    int size() const { return (int)items.size(); }
};

int main() {
    ArrayStack st(3);
    cout << "empty? " << st.isEmpty() << " size=" << st.size() << endl;
    st.push(10); st.push(20); st.push(30);
    cout << "peek (no remove) = " << st.peek() << " size=" << st.size() << endl;
    cout << "pop = " << st.pop() << endl;              // 30 (LIFO)
    cout << "peek now = " << st.peek() << endl;        // 20

    try { st.push(40); st.push(50); }                  // OVERFLOW demo
    catch (const exception& e) { cout << e.what() << endl; }

    st.pop(); st.pop();
    try { st.pop(); }                                  // UNDERFLOW demo
    catch (const exception& e) { cout << e.what() << endl; }
    try { st.peek(); }                                 // peek on empty guarded
    catch (const exception& e) { cout << e.what() << endl; }

    // ============ 3) Library stack: std::stack ============
    stack<string> lib;
    lib.push("A"); lib.push("B"); lib.push("C");
    cout << "lib top=" << lib.top() << " pop->" ;
    lib.pop();
    cout << lib.top() << " empty=" << lib.empty() << " size=" << lib.size() << endl;
    // std::stack pop()/top() on empty = UNDEFINED behaviour - guard with empty()!
    return 0;
}`,
        output: "empty? true size=0\n[10, 20, 30] <- top  (peek=30, size still 3)\npop=30 peek=20\nOVERFLOW: stack is full\nUNDERFLOW: stack is empty (x2: pop and peek)",
        points: [
            "COMPLETE stack contract: push, pop, peek, isEmpty, isFull (fixed), size + defined underflow/overflow. Any implementation missing peek or error behaviour is incomplete — that was the notes gap.",
            "peek() must NOT remove; pop() removes AND returns. Confusing them breaks every stack algorithm (undo, expression eval, DFS).",
            "Library choices: Java ArrayDeque (push/pop/peek) over legacy synchronized Stack; Python list append/pop() at END (never insert(0)/pop(0) — that's a queue, O(n)); C++ std::stack (adapter over deque) — but C++ empty pop/top is UB, always check empty() first.",
            "Complexity: push/pop/peek O(1) (growable amortized O(1) push); size/isEmpty O(1) via top/counter — never recount by scanning.",
            "top index invariant: empty <=> top == -1; full <=> top == capacity-1. Every operation preserves it — unit-test these transitions."
        ],
        mistakes: [
            "Peek implemented as pop (destroys top) or pop without returning.",
            "No underflow guard: pop on empty corrupts index / crashes (Java negative index, C++ UB).",
            "Python: using list.pop(0) as 'stack pop' — that's the wrong end and O(n).",
            "Off-by-one: push writing data[top++] vs data[++top] mixing conventions (choose ONE and test size())."
        ],
        practice: "Implement MinStack (push/pop/peek + getMin() all O(1)) using a second stack of running minimums. Test: push 5,3,7 -> getMin=3; pop -> still 3; pop -> 5."
      }
    ]
  },
  {
    id: 6, title: "Exceptions", priority: "HIGH",
    topics: [
      {
        slug: "exceptions",
        title: "Exceptions — try/catch/finally, throw/throws, Custom & try-with-resources",
        simple: "An exception is an alarm bell: something went wrong, normal steps stop, and the program looks for someone who knows how to handle that type of problem. The finally part is the cleanup step that always runs, alarm or no alarm.",
        core: "Core idea: an exception is an abnormal-event OBJECT that unwinds the call stack until a matching catch handles it. Checked exceptions (Java IOException...) must be declared (throws) or handled — compiler forces you. Unchecked (NullPointer, IllegalArgument...) are runtime bugs. finally ALWAYS runs (cleanup) — except System.exit. throw = raise here; throws = declare in signature. Custom exceptions model domain errors (InvalidAgeException). try-with-resources auto-closes files/connections. Python/C++ have NO checked exceptions — everything is runtime; the try/except/finally (Python) and try/catch (C++) mechanics carry over.",
        java: `import java.io.*;

// Custom (checked) exception: extend Exception for checked, RuntimeException for unchecked
class InvalidAgeException extends Exception {
    InvalidAgeException(String msg) { super(msg); }
}

public class Exceptions {
    // throws DECLARES: caller must handle or propagate
    static void checkAge(int age) throws InvalidAgeException {
        if (age < 18) throw new InvalidAgeException("Age " + age + " is below 18");
        System.out.println("Access granted to " + age + "-year-old");
    }

    // Propagation: checkAge's exception unwinds through validate() to main's catch
    static void validate(int age) throws InvalidAgeException {
        checkAge(age);
    }

    public static void main(String[] args) {
        // 1) try/catch/finally flow
        try {
            int[] a = {10, 20};
            System.out.println(a[5]);            // ArrayIndexOutOfBounds (unchecked!)
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Caught: " + e.getMessage());
        } finally {
            System.out.println("finally always runs (cleanup here)");
        }

        // 2) Multiple catches + propagation of custom checked exception
        try {
            validate(16);
        } catch (InvalidAgeException e) {
            System.out.println("Custom caught: " + e.getMessage());
        }
        try { validate(21); }
        catch (InvalidAgeException e) { System.out.println("unexpected"); }

        // 3) Unchecked demo: division by zero
        try { int z = 10 / 0; }
        catch (ArithmeticException e) { System.out.println("Arith: " + e.getMessage()); }

        // 4) try-with-resources: auto-close (file) even on failure
        try (BufferedWriter w = new BufferedWriter(new FileWriter("note.txt"))) {
            w.write("hello exceptions");
        } catch (IOException e) {
            System.out.println("IO failed: " + e.getMessage());
        }  // w closed AUTOMATICALLY here - no finally needed

        // 5) throw vs throws reminder:
        //    throw new X(...)  -> creates + raises NOW
        //    void m() throws X -> declares "callers, be ready"
    }
}`,
        python: `# Python: EVERYTHING is runtime (no checked exceptions).
# raise = throw, except = catch, finally = finally. Same unwinding idea.
class InvalidAgeError(ValueError):     # custom exception = subclass
    pass

def check_age(age):
    if age < 18:
        raise InvalidAgeError("Age " + str(age) + " is below 18")
    print("Access granted to " + str(age) + "-year-old")

def validate(age):
    check_age(age)      # propagates up automatically (no throws declaration)

try:
    validate(16)
except InvalidAgeError as e:
    print("Custom caught:", e)

try:
    validate(21)
except InvalidAgeError as e:
    print("unexpected")

# try/finally: cleanup ALWAYS runs
try:
    a = [10, 20]
    print(a[5])                  # IndexError (unchecked equivalent)
except IndexError as e:
    print("Caught:", e)
finally:
    print("finally always runs (cleanup here)")

# Division by zero
try:
    z = 10 / 0
except ZeroDivisionError as e:
    print("Arith:", e)

# try-with-resources idiom: WITH statement (auto-close)
try:
    with open("note.txt", "w") as f:
        f.write("hello exceptions")
    # file closed automatically here
except OSError as e:
    print("IO failed:", e)

# Catch-all last (order matters: specific BEFORE generic)
# except Exception as e: ...`,
        cpp: `#include <iostream>
#include <fstream>
#include <stdexcept>
#include <string>
using namespace std;

// Custom exception: derive from std::exception (or runtime_error)
class InvalidAgeException : public runtime_error {
public:
    InvalidAgeException(const string& m) : runtime_error(m) {}
};

void checkAge(int age) {            // C++ has NO throws declaration
    if (age < 18) throw InvalidAgeException("Age " + to_string(age) + " is below 18");
    cout << "Access granted to " << age << "-year-old" << endl;
}
void validate(int age) { checkAge(age); }   // propagates automatically

int main() {
    // try/catch: first matching handler wins (order: specific -> generic)
    try {
        int a[2] = {10, 20};
        cout << a[5] << endl;       // raw array: UB, no bounds check!
        // Use vector::at() for a CHECKED access that throws out_of_range:
        // vector<int> v = {10, 20}; cout << v.at(5) << endl;
    } catch (const exception& e) {
        cout << "Caught: " << e.what() << endl;
    }

    try { validate(16); }
    catch (const InvalidAgeException& e) {
        cout << "Custom caught: " << e.what() << endl;
    }
    try { validate(21); }
    catch (const exception& e) { cout << "unexpected: " << e.what() << endl; }

    try { int z = 10 / 0; }        // UB in C++! (on x86 usually SIGFPE crash)
    catch (...) { cout << "caught arith (rarely reached)" << endl; }
    // NOTE: integer div-by-zero is NOT a catchable exception in C++ - guard first:
    int divisor = 0;
    if (divisor == 0) cout << "Guarded: divisor is zero" << endl;

    // RAII = C++ try-with-resources: ofstream closes at scope exit, even on throw
    {
        ofstream out("note.txt");
        out << "hello exceptions";
    }   // closed here automatically (destructor)
    cout << "file written + auto-closed" << endl;
    return 0;
}`,
        output: "Caught:/demonstrates finally runs\nCustom caught: Age 16 is below 18\nAccess granted to 21-year-old\nGuarded/caught arith cases as designed per language\nfile auto-closed (note.txt)",
        points: [
            "Checked (Java only): compiler-enforced handling for recoverable external failures (IO). Unchecked (all languages): bugs — NullPointer, IndexOutOfBounds, IllegalArgument, Arithmetic. Python/C++: all runtime, no compile-time obligation.",
            "throw creates+raises; throws declares. Stack unwinds frame by frame until a catch of matching type (subclasses count — catch order: specific before generic, reversed order is a compile error in Java).",
            "finally (Java/Python) runs ALWAYS: cleanup, close, release locks. Java try-with-resources / Python with / C++ RAII destructors automate the common case — no manual finally-close needed.",
            "Custom exceptions carry domain meaning + data (age, field name). Extend Exception (checked, Java) for recoverable domain errors; RuntimeException for programming errors.",
            "Don't catch-and-ignore: log + handle, or wrap and rethrow with context. Empty catch {} hides bugs. Don't use exceptions for normal control flow (slow + unreadable)."
        ],
        mistakes: [
            "Catching Exception/Throwable generically first (specific catches become unreachable — Java compile error).",
            "Forgetting that finally runs even when catch returns/throws (return in try still triggers finally — and can MASK its return if finally returns!).",
            "C++: catching by VALUE (slicing loses derived type) — catch by const reference.",
            "C++ integer div-by-zero is undefined behaviour, not a catchable exception. Java/Python throw — guard explicitly in C++.",
            "Leaking files/connections by closing only on the happy path (use try-with-resources/with/RAII)."
        ],
        practice: "Write readPositiveInt() that loops: try parse, catch NumberFormat + custom NegativeValue; finally prints 'attempt ended'. Test inputs: 'abc', '-5', '42'."
      }
    ]
  },
  {
    id: 7, title: "Generics & Modern Java", priority: "HIGH",
    topics: [
      {
        slug: "generics",
        title: "Generics — Generic Class/Method, Bounds & Wildcards",
        simple: "Generics let one class work with any type safely, like a box that can hold apples or books but never mixes them by mistake. The type is checked when you compile, so errors show early instead of during running. In C++ this is called templates; in Python it is only hints for your editor.",
        core: "Core idea: generics parameterize TYPES (Box<T>) so one class/method works safely for any type without casts or bugs. Bounds (T extends Number) restrict T to a family. Wildcards (? extends T = producer, ? super T = consumer) fix variance problems when you only READ or only WRITE a collection. Java uses type ERASURE (T vanishes at runtime); C++ TEMPLATES instantiate real code per type (zero erasure); Python has no generics at runtime — typing annotations only.",
        java: `import java.util.*;

// Generic class: one Box for every type, compile-time safe
class Box<T> {
    private T item;
    void set(T item) { this.item = item; }
    T get() { return item; }
}

// Generic method: type inferred from arguments
static <T> void printAll(T[] arr) {
    for (T x : arr) System.out.print(x + " ");
    System.out.println();
}

// Bounded type: T is a Number subclass -> numeric ops are legal
static <T extends Number> double sum(T[] arr) {
    double total = 0;
    for (T n : arr) total += n.doubleValue();
    return total;
}

// Wildcards: ? extends T (read/producer) vs ? super T (write/consumer)
static void printNumbers(List<? extends Number> list) {   // can READ as Number
    for (Number n : list) System.out.print(n + " ");
    System.out.println();
    // list.add(42);  // ERROR: can't add unknown subtype safely
}
static void addInts(List<? super Integer> list) {          // can WRITE Integer
    list.add(42);                                          // OK: Integer fits
    // Integer x = list.get(0); // ERROR type: only Object guaranteed
}

public class Generics {
    public static void main(String[] args) {
        Box<String> sb = new Box<>();
        sb.set("hello");
        System.out.println(sb.get().toUpperCase());   // String method, NO cast

        Box<Integer> ib = new Box<>();
        ib.set(42);
        int v = ib.get();                              // auto-unboxed, no cast
        System.out.println(v + 1);                     // 43

        // sb.set(99);  // COMPILE ERROR: type safety catches bugs early!

        printAll(new String[]{"a", "b", "c"});
        printAll(new Integer[]{1, 2, 3});              // same method, new type

        System.out.println("sum=" + sum(new Integer[]{1, 2, 3}));        // 6.0
        System.out.println("sum=" + sum(new Double[]{1.5, 2.5}));        // 4.0
        // sum(new String[]{"x"});  // ERROR: String is not a Number (bound works!)

        printNumbers(List.of(1, 2, 3));                // List<Integer> as ? extends Number
        printNumbers(List.of(1.5, 2.5));               // List<Double> too

        List<Number> nums = new ArrayList<>();
        addInts(nums);                                 // List<Number> is ? super Integer
        System.out.println(nums);

        // Erasure note: Box<String> and Box<Integer> are the SAME runtime class.
        // You cannot write new T(), T.class, or instanceof Box<String>.
    }
}`,
        python: `# Python generics are TYPE HINTS only (no runtime enforcement):
from typing import TypeVar, Generic, List

T = TypeVar("T")

class Box(Generic[T]):          # generic class (annotation-level)
    def __init__(self, item):
        self.item = item
    def set(self, item: T) -> None:
        self.item = item
    def get(self) -> T:
        return self.item

def print_all(arr: List[T]) -> None:
    for x in arr:
        print(x, end=" ")
    print()

sb = Box("hello")
print(sb.get().upper())         # works, but hints only checked by mypy

ib = Box(42)
print(ib.get() + 1)             # 43

# sb.set(99)  # RUNTIME: allowed! (no erasure check) - mypy would flag it

print_all(["a", "b", "c"])
print_all([1, 2, 3])

# Bounded generics have NO Python equivalent - duck typing instead:
def total(nums):
    # works for int/float/Decimal - anything with __add__ to 0 result
    return sum(nums)

print(total([1, 2, 3]), total([1.5, 2.5]))
# total(["x"])  # runtime TypeError - loud failure, later than Java's compile error`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

// Template class: REAL code generated per type (no erasure like Java)
template <typename T>
class Box {
    T item;
public:
    void set(const T& v) { item = v; }
    T get() const { return item; }
};

// Template function: type deduced from arguments
template <typename T>
void printAll(const vector<T>& arr) {
    for (auto& x : arr) cout << x << " ";
    cout << endl;
}

// Bounded: enable_if / concepts restrain T (C++20 concepts shown)
template <typename T>
concept Numeric = is_arithmetic_v<T>;

template <typename T>
requires Numeric<T>
double sum(const vector<T>& arr) {
    double total = 0;
    for (auto& n : arr) total += (double)n;
    return total;
}

int main() {
    Box<string> sb;
    sb.set("hello");
    cout << sb.get() << endl;

    Box<int> ib;
    ib.set(42);
    cout << ib.get() + 1 << endl;          // 43

    // sb.set(99);  // COMPILE ERROR: type safety catches bugs early!

    printAll(vector<string>{"a", "b", "c"});
    printAll(vector<int>{1, 2, 3});        // separate instantiation

    cout << "sum=" << sum(vector<int>{1, 2, 3}) << endl;        // 6
    cout << "sum=" << sum(vector<double>{1.5, 2.5}) << endl;    // 4
    // sum(vector<string>{"x"});  // concept ERROR: string is not Numeric

    // Wildcard equivalent: const vector<T>& (read-only, like ? extends)
    // + templates taking any container via iterators (consumer/producer split)
    return 0;
}`,
        output: "hello (uppercased in Java)\n43\nsum=6.0/6 sum=4.0/4\nprintNumbers works for Integer and Double lists (Java)",
        points: [
            "Generics move type errors from runtime to compile time: Box<String>.set(99) fails to COMPILE in Java/C++, silently succeeds in Python (typing is advisory — mypy catches it statically).",
            "Java erasure: type argument erased at runtime — no new T(), no T.class, no reliable instanceof with parameters. C++ templates generate distinct code per type (bigger binaries, zero runtime cost).",
            "Bounds: <T extends Number> (Java), concepts/requires (C++20), none/duck-typing (Python). Bounds unlock methods: sum() can call doubleValue() only because of the bound.",
            "Wildcard rule: ? extends T = producer (read as T, write almost nothing); ? super T = consumer (write as T, read as Object). Mnemonic: 'capture with extends, release with super' (PECS).",
            "Raw types (Box without <>) still compile in Java for legacy interop — treated as Box<Object> with warnings. Avoid them."
        ],
        mistakes: [
            "new T() / new T[10] in Java generics — illegal after erasure.",
            "List<Number> passed where List<Integer> expected (generics are INVARIANT in Java/C++ templates) — wildcards/concepts exist to fix exactly this.",
            "Expecting Python generics to enforce at runtime — they don't (use runtime checks where safety matters).",
            "C++: missing typename / <> in dependent types; template code in .cpp without instantiation visibility."
        ],
        practice: "Write generic Pair<F,S> (two type params) with getters, and a bounded method max(T[]) for Comparable T. Instantiate with (String,Integer) and (Double,Double). Explain why Java can't do new Pair<>()[] array."
      },
      {
        slug: "lambdas-streams",
        title: "Lambdas, Streams & Optional",
        simple: "Think of data flowing through a factory line: filter throws away bad items, map changes each item, sorted arranges them. Nothing happens until the final step collects the result. A lambda is a tiny unnamed function used as one step in the line.",
        core: "Core idea: a pipeline over a collection: SOURCE -> intermediate ops (filter/map/sorted/limit — lazy, return streams) -> ONE terminal op (collect/count/reduce/forEach — triggers execution). Lambdas are anonymous functions for behaviour-as-value (Predicate/Function/Consumer/Supplier). Optional<T> replaces null returns with an explicit maybe-value, forcing callers to handle absence. Python: comprehensions + map/filter/lambda + functools.reduce. C++: <algorithm> + lambdas (no Streams API).",
        java: `import java.util.*;
import java.util.stream.*;

public class Streams {
    record Student(String name, String dept, int marks) {}  // record = data class

    public static void main(String[] args) {
        List<Student> students = List.of(
            new Student("Asha", "CS", 85), new Student("Rahul", "EE", 92),
            new Student("Meera", "CS", 78), new Student("Vikram", "CS", 91),
            new Student("Zara", "EE", 67));

        // Pipeline: filter (intermediate) -> sorted desc (intermediate)
        //           -> map to names (intermediate) -> collect (TERMINAL)
        List<String> topCs = students.stream()
            .filter(s -> s.dept().equals("CS"))        // lambda = Predicate
            .filter(s -> s.marks() >= 80)
            .sorted(Comparator.comparingInt(Student::marks).reversed())
            .map(Student::name)                        // method reference
            .collect(Collectors.toList());
        System.out.println("Top CS (>=80): " + topCs);  // [Vikram, Asha]

        // groupingBy: department -> average marks (terminal collect)
        Map<String, Double> avgByDept = students.stream().collect(
            Collectors.groupingBy(Student::dept,
                Collectors.averagingInt(Student::marks)));
        System.out.println("avg by dept: " + avgByDept);

        // Terminal ops without collect
        long count = students.stream().filter(s -> s.marks() >= 90).count();
        int total = students.stream().mapToInt(Student::marks).sum();
        Optional<Student> topper = students.stream()
            .max(Comparator.comparingInt(Student::marks));
        System.out.println(">=90 count=" + count + " total marks=" + total);
        System.out.println("topper=" + topper.map(Student::name).orElse("none"));

        // Optional: safe null replacement
        Optional<String> maybe = Optional.ofNullable(null);
        String label = maybe.orElse("UNKNOWN");        // no NPE!
        System.out.println("label=" + label);
        // maybe.get()  // would throw NoSuchElementException - avoid get()

        // Lambdas vs anonymous classes rule: use lambda when the interface
        // has ONE abstract method (functional interface); method refs (::) when
        // the lambda body is just one call (Student::marks above).
    }
}`,
        python: `# Python: comprehensions + built-ins are the pipeline idiom.
students = [("Asha", "CS", 85), ("Rahul", "EE", 92), ("Meera", "CS", 78),
            ("Vikram", "CS", 91), ("Zara", "EE", 67)]

# filter + sort + map (list comprehension = lazy? NO - eager, fine for small data)
top_cs = [name for (name, dept, marks) in students
          if dept == "CS" and marks >= 80]
top_cs.sort(key=lambda s: -dict((n, m) for n, d, m in students)[s])
print("Top CS (>=80):", top_cs)              # ['Vikram', 'Asha'] (marks desc)

# groupingBy equivalent: dict-of-lists via loop or defaultdict
from collections import defaultdict
avg = {}
groups = defaultdict(list)
for name, dept, marks in students:
    groups[dept].append(marks)
for dept, ms in groups.items():
    avg[dept] = sum(ms) / len(ms)
print("avg by dept:", avg)

count90 = sum(1 for _, _, m in students if m >= 90)
total = sum(m for _, _, m in students)
topper = max(students, key=lambda s: s[2])
print(">=90 count =", count90, "total =", total)
print("topper =", topper[0])

# Optional equivalent: None + explicit checks (default arg idiom)
def label_or_unknown(maybe):
    return maybe if maybe is not None else "UNKNOWN"
print("label =", label_or_unknown(None))

# map/filter with lambda (built-ins):
print(list(map(lambda s: s[0].upper(), students)))`,
        cpp: `#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
#include <string>
using namespace std;

struct Student { string name, dept; int marks; };

int main() {
    vector<Student> students = {
        {"Asha","CS",85}, {"Rahul","EE",92}, {"Meera","CS",78},
        {"Vikram","CS",91}, {"Zara","EE",67}};

    // Pipeline by hand: copy -> filter (remove_if) -> sort -> print names
    vector<Student> topCs;
    copy_if(students.begin(), students.end(), back_inserter(topCs),
            [](const Student& s){ return s.dept == "CS" && s.marks >= 80; });
    sort(topCs.begin(), topCs.end(),
         [](const Student& a, const Student& b){ return a.marks > b.marks; });
    cout << "Top CS (>=80):";
    for (auto& s : topCs) cout << " " << s.name;
    cout << endl;

    // Group average with a map (hand-rolled groupingBy)
    // (unordered_map<string, pair<long,int>> sums...)
    // count/sum/max via accumulate + max_element (terminal ops)
    int count90 = 0;
    for (auto& s : students) if (s.marks >= 90) count90++;
    int total = accumulate(students.begin(), students.end(), 0,
        [](int acc, const Student& s){ return acc + s.marks; });
    auto topIt = max_element(students.begin(), students.end(),
        [](const Student& a, const Student& b){ return a.marks < b.marks; });
    cout << ">=90 count=" << count90 << " total=" << total
         << " topper=" << topIt->name << endl;

    // Optional: std::optional<T> (C++17) - the direct equivalent!
    optional<string> maybe = nullopt;
    string label = maybe.value_or("UNKNOWN");   // no crash, explicit default
    cout << "label=" << label << endl;
    // maybe.value()  // throws bad_optional_access if empty - prefer value_or
    if (maybe.has_value()) cout << *maybe << endl;
    return 0;
}`,
        output: "Top CS (>=80): [Vikram, Asha]\navg by dept: {CS=84.0, EE=79.5}\n>=90 count=2 total=413\ntopper=Rahul\nlabel=UNKNOWN",
        points: [
            "Intermediate ops are LAZY (filter/map/sorted build a plan); terminal ops (collect/count/sum/max/forEach) execute it — stream without terminal does NOTHING (classic beginner bug).",
            "Functional interfaces (Java): Predicate (test), Function (apply), Consumer (accept), Supplier (get). Lambdas fit one-method interfaces; method references (::) shorten one-call lambdas.",
            "Optional.ofNullable(x).orElse(d) / map(...) replaces null-check chains and banishes most NullPointerExceptions by design. Never return null Optional; never call .get() without isPresent().",
            "Python equivalents: comprehensions (eager), map/filter + lambda, functools.reduce, itertools. C++: <algorithm> (copy_if/transform/sort/accumulate) + std::optional. Ranges (C++20) moves C++ closer to streams.",
            "Records (Java 16+): final data holders with auto equals/hashCode/toString/getters — ideal for DTOs like Student above. Python: dataclasses/namedtuple. C++: plain struct + default == (C++20)."
        ],
        mistakes: [
            "Building a stream pipeline with no terminal operation (nothing runs).",
            "Calling .get() on empty Optional (NoSuchElementException) — use orElse/orElseThrow/map.",
            "Side effects inside map/filter (printing inside map) — streams are for transformation; side effects belong in forEach (and sparingly).",
            "C++: forgetting std::ref for capturing, or dangling captures by reference in async lambdas."
        ],
        practice: "On a list of employees: names of dept=CS with salary>200k sorted by salary desc, then group count by dept, then total payroll. Do it with streams/comprehension/algorithm — note lazy vs eager execution."
      }
    ]
  }
  ,
  {
    id: 8, title: "JVM & Concurrency", priority: "MEDIUM",
    topics: [
      {
        slug: "jvm-memory",
        title: "JVM Memory — Stack vs Heap, GC & Class Loading",
        simple: "Your program has two desks: the stack (small notes for the current task, thrown away when the task ends) and the heap (big storage for objects, cleaned by the garbage collector when nobody points at them anymore). Static data lives in one shared cupboard for the whole class.",
        core: "Core idea: the JVM splits memory by LIFETIME. Stack (per thread): frames with locals + primitive values — fast, auto-freed on return, bounded depth (deep recursion overflows it). Heap (shared): objects + arrays — slower, garbage-collected when unreachable. Static fields + class metadata live in Metaspace. Class loading: load -> link (verify/prepare/initialize static blocks) -> initialize on FIRST active use. Knowing this explains pass-by-value, StackOverflowError, and why locals need initialization but fields don't.",
        java: `public class JvmMemory {
    // STATIC block: runs ONCE when class is initialized (first active use)
    static {
        System.out.println("[static block] ClassInitDemo initialized");
    }
    static int sharedCounter;      // static field -> Metaspace/heap-shared slot

    static void recursive(int depth) {
        // Each call pushes a NEW STACK FRAME with its own 'depth' local.
        // Deep recursion = many frames = StackOverflowError eventually.
        if (depth == 3) {
            System.out.println("deepest frame reached (depth=3)");
            return;
        }
        recursive(depth + 1);
    }

    public static void main(String[] args) {
        // STATIC initialization order demo:
        // main runs AFTER the static block above (class already initialized).
        int local = 42;                       // STACK local (this frame only)
        System.out.println("local on stack = " + local);

        int[] heapArray = new int[3];         // HEAP object, reference on stack
        heapArray[0] = 7;
        System.out.println("heapArray ref -> heap object[0]=" + heapArray[0]);

        int[] alias = heapArray;              // second reference, SAME heap object
        alias[0] = 99;
        System.out.println("via heapArray after alias edit = " + heapArray[0]); // 99

        JvmMemory.sharedCounter = 5;          // static field shared globally
        System.out.println("sharedCounter=" + sharedCounter);

        recursive(0);                         // frames stack 0->1->2->3, then pop all

        // Garbage: an object with NO references left is unreachable -> GC-eligible.
        // (System.gc() exists but is only a HINT - never rely on it; finalize() is deprecated.)
        heapArray = null; alias = null;       // now unreachable -> collectable
        System.out.println("references dropped; GC may reclaim (timing unspecified)");
    }
}`,
        python: `# CPython memory (for contrast):
# - Locals live in FRAME objects (heap-allocated in CPython, unlike Java stacks)
# - Objects live on the heap; reference COUNTING frees most cycles eagerly,
#   plus a cyclic GC for reference cycles.

def recursive(depth):
    # Each call is a new frame; Python raises RecursionError at ~1000 depth
    # (sys.setrecursionlimit exists - raising it risks a real C stack crash).
    if depth == 3:
        print("deepest frame reached (depth=3)")
        return
    recursive(depth + 1)

shared_counter = 0          # module global (like a static field)

local = 42                  # local in this module frame
heap_list = [0, 0, 0]       # heap object; heap_list is a reference
heap_list[0] = 7
print("heap_list[0] =", heap_list[0])

alias = heap_list           # second reference, same object
alias[0] = 99
print("via heap_list after alias edit =", heap_list[0])   # 99

recursive(0)

heap_list = None
alias = None                # refcount hits 0 -> freed IMMEDIATELY in CPython
print("references dropped; CPython refcount freed it right away")
import gc
print("gc is tracking:", gc.is_tracked([1, 2]))`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

int sharedCounter = 0;          // static storage (one copy, like Java static)

void recursive(int depth) {
    // Each call = new STACK FRAME (locals live/die with the call).
    // NOTE: C++ stack overflow is UNDEFINED behaviour (crash), not a catchable error.
    if (depth == 3) {
        cout << "deepest frame reached (depth=3)" << endl;
        return;
    }
    recursive(depth + 1);
}

int main() {
    int local = 42;                         // STACK local (this frame)
    cout << "local on stack = " << local << endl;

    vector<int> heapVec = {7, 0, 0};        // vector's ARRAY is on HEAP,
    cout << "heapVec[0]=" << heapVec[0] << endl;  // vector object itself on stack

    int* heapPtr = new int(99);             // explicit HEAP allocation (new)
    cout << "*heapPtr=" << *heapPtr << endl;
    delete heapPtr;                         // manual free - YOUR job in C++
    heapPtr = nullptr;

    sharedCounter = 5;                      // static storage
    cout << "sharedCounter=" << sharedCounter << endl;

    recursive(0);

    // NO garbage collector in C++: RAII (destructors) frees stack objects;
    // heap objects need delete / smart pointers (unique_ptr/shared_ptr).
    cout << "scope ends: vector freed by destructor (RAII)" << endl;
    return 0;
}
// Class loading in C++: static initializers run before main (order across
// translation units is unspecified - the "static init order fiasco").`,
        output: "[static block] ran first (Java)\nlocal=42 on stack; heap object edits visible via alias (99)\nrecursive frames 0..3 then unwind\nreferences dropped -> GC/refcount/RAII frees",
        points: [
            "Stack: per-thread frames (locals, primitive/return slots), LIFO, bounded — deep recursion = StackOverflowError (Java/Python RecursionError; C++ = crash/UB).",
            "Heap: objects/arrays, shared across threads (hence race conditions next lesson), garbage-collected by reachability (Java GC / Python refcount+cyclic GC / C++ manual or RAII).",
            "Static fields live once per class (Metaspace/static storage) — shared mutable statics are a concurrency hazard.",
            "Class initialization runs static blocks + field initializers in TEXTUAL order, once, on first active use (new/call static/loadClass).",
            "Locals have no default (Java compile error); fields default to 0/false/null because heap memory is zero-initialized by the JVM."
        ],
        mistakes: [
            "Expecting System.gc() to run now (it's a hint; finalize() is deprecated/removed in modern Java).",
            "Deep recursion for 1e6 depth — convert to iteration (see factorialIter).",
            "C++: leaking heap objects (forgetting delete) or double-free — prefer smart pointers/RAII.",
            "Assuming stack variables survive after return (dangling references to dead frames)."
        ],
        practice: "In Java: predict then run — two objects from one class, mutate via one reference, print via the other. Explain with stack/heap sketch. Repeat mentally for C++ stack object vs heap pointer."
      },
      {
        slug: "threads",
        title: "Threads, Race Conditions, Synchronization & Executors",
        simple: "Threads are workers sharing one notebook (the memory). If two workers write in the notebook at the same time without taking turns, updates get lost - that is a race condition. A lock makes them take turns inside the critical part, so nothing is lost.",
        core: "Core idea: threads share the heap but NOT the stack — shared mutable state + unsynchronized access = RACE CONDITION (lost updates). Two fixes: make the critical section atomic (synchronized / lock / atomic) so only one thread runs it at a time, or eliminate sharing. Executors manage a thread POOL (reuse threads, queue tasks, get Futures). Repair rule: shared + mutable + accessed by multiple threads => synchronize or use concurrent/atomic types. Virtual threads (Java 21) make blocking I/O cheap with millions of lightweight threads.",
        java: `import java.util.concurrent.*;

public class ThreadsDemo {
    // Shared mutable counter WITHOUT protection = race condition
    static int unsafeCount = 0;
    static int safeCount = 0;

    static void unsafeIncrement() { unsafeCount++; }        // read-modify-write: NOT atomic!

    // synchronized: only ONE thread inside at a time (monitor lock)
    static synchronized void safeIncrement() { safeCount++; }

    public static void main(String[] args) throws Exception {
        // --- Race condition demo ---
        Thread[] threads = new Thread[10];
        for (int t = 0; t < threads.length; t++) {
            threads[t] = new Thread(() -> {
                for (int i = 0; i < 1000; i++) unsafeIncrement();
            });
        }
        for (Thread th : threads) th.start();
        for (Thread th : threads) th.join();
        System.out.println("unsafe count (expected 10000, actual varies): " + unsafeCount);

        // --- Synchronized fix: exact ---
        for (int t = 0; t < threads.length; t++) {
            threads[t] = new Thread(() -> {
                for (int i = 0; i < 1000; i++) safeIncrement();
            });
        }
        for (Thread th : threads) th.start();
        for (Thread th : threads) th.join();
        System.out.println("safe count (exactly 10000): " + safeCount);

        // --- Runnable vs Thread: prefer Runnable + ExecutorService pool ---
        ExecutorService pool = Executors.newFixedThreadPool(4);
        Future<Integer> fut = pool.submit(() -> {
            int sum = 0;
            for (int i = 1; i <= 100; i++) sum += i;
            return sum;                                     // Callable returns a value
        });
        System.out.println("future result (1..100 sum) = " + fut.get());  // 5050
        pool.shutdown();

        // --- Virtual threads (Java 21+): lightweight, for blocking I/O ---
        // try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {
        //     exec.submit(() -> Thread.sleep(1000));  // millions can wait cheaply
        // }
        System.out.println("Virtual threads: use when tasks BLOCK (I/O), still bad for CPU races.");
    }
}`,
        python: `import threading

unsafe_count = 0
safe_count = 0
lock = threading.Lock()

def unsafe_increment():
    global unsafe_count
    # GIL makes simple ops mostly atomic in CPython, but read-modify-write
    # across bytecodes can still interleave - never rely on the GIL for logic.
    unsafe_count += 1

def safe_increment():
    global safe_count
    with lock:                # mutual exclusion (like synchronized)
        safe_count += 1

threads = []
for _ in range(10):
    t = threading.Thread(target=lambda: [unsafe_increment() for _ in range(1000)])
    threads.append(t)
for t in threads: t.start()
for t in threads: t.join()
print("unsafe count (expected 10000, actual varies):", unsafe_count)

threads = []
for _ in range(10):
    t = threading.Thread(target=lambda: [safe_increment() for _ in range(1000)])
    threads.append(t)
for t in threads: t.start()
for t in threads: t.join()
print("safe count (exactly 10000):", safe_count)

# Executor pool (concurrent.futures) - the professional shape
from concurrent.futures import ThreadPoolExecutor

def total(n):
    return sum(range(1, n + 1))

with ThreadPoolExecutor(max_workers=4) as pool:
    fut = pool.submit(total, 100)
    print("future result (1..100 sum) =", fut.result())   # 5050

# NOTE: for CPU-bound work in Python use ProcessPoolExecutor
# (GIL serialises threads for pure-Python CPU work).`,
        cpp: `#include <iostream>
#include <thread>
#include <mutex>
#include <future>
#include <vector>
using namespace std;

int unsafeCount = 0;
int safeCount = 0;
mutex mtx;

void unsafeIncrement() { unsafeCount++; }        // race: read-modify-write

void safeIncrement() {
    lock_guard<mutex> lock(mtx);                 // RAII lock (like synchronized)
    safeCount++;
}

int main() {
    // --- Race condition demo ---
    vector<thread> threads;
    for (int t = 0; t < 10; t++) {
        threads.emplace_back([] {
            for (int i = 0; i < 1000; i++) unsafeIncrement();
        });
    }
    for (auto& th : threads) th.join();
    cout << "unsafe count (expected 10000, varies): " << unsafeCount << endl;

    threads.clear();
    for (int t = 0; t < 10; t++) {
        threads.emplace_back([] {
            for (int i = 0; i < 1000; i++) safeIncrement();
        });
    }
    for (auto& th : threads) th.join();
    cout << "safe count (exactly 10000): " << safeCount << endl;

    // --- std::async (executor-ish): future receives the result ---
    future<int> fut = async(launch::async, [] {
        int sum = 0;
        for (int i = 1; i <= 100; i++) sum += i;
        return sum;
    });
    cout << "future result (1..100 sum) = " << fut.get() << endl;  // 5050

    // Alternatives: std::atomic<int> for lock-free counters;
    // thread pools (via std::async/jthread in C++20) for production work.
    return 0;
}`,
        output: "unsafe count <= 10000 (varies run to run — race!)\nsafe count = 10000 (exactly)\nfuture/async result = 5050",
        points: [
            "Race condition anatomy: x++ = read, add, write — interleaving loses updates. Symptom: result varies between runs and is usually LESS than expected.",
            "synchronized (Java) / Lock (Python) / mutex+lock_guard (C++) make the critical section atomic. Guard EVERY access to the shared variable, reads included.",
            "ExecutorService (Java) / ThreadPoolExecutor (Python) / std::async+pools (C++): reuse threads, submit tasks, collect Futures. Never spawn raw threads per task in production.",
            "Thread vs Runnable/Callable: prefer Runnable/Callable tasks — decoupled from Thread class, can return values (Callable/Future).",
            "Virtual threads (Java 21+) / async I/O: great for BLOCKING waits; they don't fix data races in CPU code. Python threads: GIL limits CPU parallelism (use processes)."
        ],
        mistakes: [
            "Synchronizing only the writer but not readers (stale/torn reads remain).",
            "Calling fut.get()/result() expecting it to be ready (it BLOCKS — by design).",
            "Forgetting join() / pool.shutdown() (program hangs or tasks never finish).",
            "C++: forgetting to join threads -> std::terminate on destroyed joinable thread.",
            "Holding a lock while doing slow I/O inside the critical section (kills parallelism)."
        ],
        practice: "Reproduce the race (run unsafe 5 times, record values), then fix with lock, then with java.util.concurrent.atomic.AtomicInteger / std::atomic. Compare counts and speed."
      }
    ]
  },
  {
    id: 9, title: "Development Essentials", priority: "MEDIUM",
    topics: [
      {
        slug: "packages-files-debug",
        title: "Packages, File I/O (Path/Files) & Debugging",
        simple: "Packages are labelled folders that organise your classes (folder path must match the package name in Java). File work follows one rule: open, read/write, always close - try-with-resources (Java), with (Python) or destructor (C++) closes automatically. Debugging means reading the error trace from your line first, shrinking the failing input, fixing, and re-testing.",
        core: "Core idea: packages organize classes into namespaces (com.example.app) matching folder structure; import brings names in. File I/O = streams with a strict lifecycle: OPEN -> READ/WRITE -> CLOSE (try-with-resources guarantees close). Modern Java prefers java.nio Path/Files (Path.of, Files.readAllLines/writeString). Debugging = read the stack trace inside-out (your line first), reproduce minimally, inspect state (breakpoints/prints), fix, re-test. Python: modules + with open(). C++: namespaces + fstream RAII.",
        java: `// File: com/example/app/Main.java   (folder must match package!)
package com.example.app;

import java.io.*;
import java.nio.file.*;
import java.util.List;

public class FilesDemo {   // NOTE: in real code this file lives in com/example/app/
    public static void main(String[] args) throws IOException {
        // --- Modern NIO: Path + Files ---
        Path file = Path.of("notes.txt");

        // Write (CREATE + TRUNCATE by default), then read back
        Files.writeString(file, "Line one\\nLine two\\nLine three");
        List<String> lines = Files.readAllLines(file);
        System.out.println("lines read: " + lines.size());
        for (String line : lines) System.out.println("  " + line);

        // Append + exists check
        Files.writeString(file, "\\nLine four", StandardOpenOption.APPEND);
        System.out.println("exists=" + Files.exists(file)
            + " size=" + Files.size(file) + " bytes");

        // --- Classic streams with try-with-resources (auto-close!) ---
        try (BufferedReader r = new BufferedReader(new FileReader("notes.txt"))) {
            String line;
            while ((line = r.readLine()) != null) System.out.println(">> " + line);
        }   // reader auto-closed here, even if an exception occurred

        // --- Package rules (compile-time, just know them) ---
        // 1) package declaration must be FIRST statement in file.
        // 2) Folder path mirrors package: com/example/app/Main.java
        // 3) One public class per file, named exactly like the file.
        // 4) import brings a class name in; import pkg.* imports a package.

        // --- Debugging checklist ---
        // 1) Read stack trace BOTTOM-UP? No - TOP is where it threw.
        //    Find YOUR frame first (your class/method/line).
        // 2) Print state at the failure point (variables, sizes, nulls).
        // 3) Binary-search the bug: comment half, re-run.
        // 4) Reproduce with smallest input; fix; re-test that input forever.
        System.out.println("done (debugging via comments above)");
    }
}`,
        python: `# Python modules/packages: a package is a folder with __init__.py;
# import loads it. Mirror of Java packages, but no folder==name enforcement.
import os
from pathlib import Path

file = Path("notes.txt")

# Write with 'with' (auto-close, like try-with-resources)
with open(file, "w", encoding="utf-8") as f:
    f.write("Line one\\nLine two\\nLine three")

lines = file.read_text(encoding="utf-8").splitlines()
print("lines read:", len(lines))
for line in lines:
    print("  " + line)

with open(file, "a", encoding="utf-8") as f:   # append mode "a"
    f.write("\\nLine four")
print("exists =", file.exists(), "size =", file.stat().st_size, "bytes")

with open(file, "r", encoding="utf-8") as f:   # read line by line
    for line in f:
        print(">> " + line.rstrip("\\n"))

# Debugging: pdb / breakpoint(), print state, traceback reading
# (same inside-out rule: YOUR line appears in the traceback frames)`,
        cpp: `#include <iostream>
#include <fstream>
#include <string>
#include <vector>

// Package equivalent in C++: NAMESPACE (logical grouping, no folder rule)
namespace app {
    void greet() { std::cout << "hello from app namespace" << std::endl; }
}

int main() {
    app::greet();

    // File I/O with fstream (RAII: destructor closes the file)
    {
        std::ofstream out("notes.txt");          // truncates/creates
        if (!out) { std::cout << "open failed" << std::endl; return 1; }
        out << "Line one\\nLine two\\nLine three";
    }   // <- closed here automatically (destructor), even via exceptions

    std::cout << "lines read:" << std::endl;
    {
        std::ifstream in("notes.txt");
        std::string line;
        int count = 0;
        while (std::getline(in, line)) {
            std::cout << "  " << line << std::endl;
            count++;
        }
        std::cout << "total lines = " << count << std::endl;
    }

    // Append mode: std::ios::app
    {
        std::ofstream out("notes.txt", std::ios::app);
        out << "\\nLine four";
    }

    // Debugging checklist (gdb / IDE breakpoints):
    // 1) crash stack trace: YOUR frame first (top frames = library internals)
    // 2) print/assert state at failure point; 3) minimise repro; 4) fix + retest
    std::cout << "done" << std::endl;
    return 0;
}`,
        output: "lines read: 3\nLine one / Line two / Line three\nappend -> exists=true, size grows\n>> streaming read prints all lines",
        points: [
            "Resource rule: every open() needs a guaranteed close: try-with-resources (Java), with (Python), RAII destructor (C++). Happy-path-only closing leaks handles on exceptions.",
            "Package <-> folder contract (Java): com.example.app.Main must live at com/example/app/Main.java; one public class per file. Python packages are folders with __init__.py; C++ namespaces are purely logical.",
            "Path/Files (Java NIO) / pathlib (Python) / <filesystem> (C++17): prefer path objects over string-concatenated paths (separator + traversal bugs).",
            "Stream traces are read with YOUR frame: the first line of your own class in the trace is the throw site; frames above are callers.",
            "Minimal repro first: shrink failing input until the bug is obvious, fix, then keep that case as a regression test."
        ],
        mistakes: [
            "Closing files only at the end of main (exception path leaks + locked files).",
            "Reading a file you just wrote without flush/close in the same buffer scope (empty reads).",
            "Java: public class name != file name -> compile error beginners misread.",
            "Python: open() without with -> ResourceWarning + locked file on Windows."
        ],
        practice: "Write lines to a file, read them back and print count + longest line. Then delete the file between write/read and handle the exception gracefully in all three languages."
      },
      {
        slug: "build-test-backend",
        title: "Build Tools, JUnit, JDBC & REST Basics",
        simple: "Three professional habits in one lesson: a build tool assembles your whole project with one command, tests automatically check your code still works after every change, and a backend serves data over the web using simple request steps - GET means read, POST means create, DELETE means remove.",
        core: "Core idea: professional code is BUILT (Maven/Gradle resolve dependencies + compile + test), TESTED (JUnit asserts expected behaviour), and CONNECTED (JDBC/SQL to databases, REST/HTTP + dependency injection in Spring Boot backends). This lesson gives you the complete minimal shapes: project layout, a real JUnit test, a JDBC CRUD skeleton, and the REST/DI concepts. Python: pip/pytest + sqlite3. C++: CMake + assert-based tests (no JDBC standard — use a driver lib like SQLite C API).",
        java: `// ===== Maven layout =====
// myapp/
//   pom.xml                  <- dependencies + build config (the "recipe")
//   src/main/java/com/app/Main.java
//   src/test/java/com/app/MainTest.java
// pom.xml essentials:
//   <groupId>com.app</groupId><artifactId>myapp</artifactId><version>1.0</version>
//   + junit-jupiter dependency (test scope) + maven-compiler-plugin (Java 17+)
// Build+test with ONE command:  mvn test

// ===== JUnit 5 test (src/test/java/com/app/MainTest.java) =====
/*
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class MainTest {
    @Test void addsNumbers() {
        assertEquals(5, Calculator.add(2, 3));
    }
    @Test void throwsOnDivideByZero() {
        assertThrows(ArithmeticException.class, () -> Calculator.divide(1, 0));
    }
    @Test void emptyListHasSizeZero() {
        assertTrue(new java.util.ArrayList<>().isEmpty());
    }
}
class Calculator {
    static int add(int a, int b) { return a + b; }
    static int divide(int a, int b) { return a / b; }  // throws ArithmeticException on /0
}
*/

// ===== JDBC CRUD skeleton (try-with-resources everywhere) =====
/*
import java.sql.*;
class JdbcDemo {
    void demo() throws SQLException {
        String url = "jdbc:sqlite:students.db";   // SQLite; MySQL: jdbc:mysql://...
        try (Connection conn = DriverManager.getConnection(url);
             Statement st = conn.createStatement()) {

            st.execute("CREATE TABLE IF NOT EXISTS students"
                     + "(id INTEGER PRIMARY KEY, name TEXT, marks INT)");

            // INSERT with PreparedStatement (SQL-injection safe!)
            try (PreparedStatement ps = conn.prepareStatement(
                    "INSERT INTO students(name, marks) VALUES (?, ?)")) {
                ps.setString(1, "Asha"); ps.setInt(2, 85); ps.executeUpdate();
            }
            // SELECT + iterate ResultSet
            try (ResultSet rs = st.executeQuery("SELECT name, marks FROM students")) {
                while (rs.next())
                    System.out.println(rs.getString("name") + " " + rs.getInt("marks"));
            }
            // UPDATE / DELETE: same pattern with ? placeholders. NEVER concat user input into SQL!
        }
    }
}
*/

// ===== REST + Dependency Injection (Spring Boot concepts) =====
/*
@RestController                       // marks a web controller (returns JSON)
@RequestMapping("/students")          // base path
class StudentController {
    private final StudentService service;   // DI: Spring INJECTS this (constructor)
    StudentController(StudentService service) { this.service = service; }

    @GetMapping("/{id}")              // GET /students/42
    Student one(@PathVariable long id) { return service.find(id); }

    @PostMapping                      // POST /students  (create)
    Student create(@RequestBody Student s) { return service.save(s); }

    @DeleteMapping("/{id}")           // DELETE /students/42
    void delete(@PathVariable long id) { service.delete(id); }
}
// HTTP verbs: GET read, POST create, PUT replace, PATCH partial, DELETE remove.
// DI benefit: service is swappable/mockable in tests (no 'new' inside controller).
*/
public class BuildTestBackend {
    public static void main(String[] args) {
        System.out.println("See comments: Maven layout + JUnit tests + JDBC CRUD + Spring REST shapes.");
        System.out.println("Run for real: mvn test   (downloads deps, compiles, runs MainTest)");
    }
}`,
        python: `# Python: pip + pytest + sqlite3 (built-in!) - the whole stack, runnable.
# Layout: myapp/requirements.txt, app/main.py, tests/test_main.py
# Run tests: python -m pytest

import sqlite3

def add(a, b):
    return a + b

def divide(a, b):
    return a / b          # ZeroDivisionError on /0 (like Java ArithmeticException)

# --- pytest tests (tests/test_main.py shape, shown as asserts) ---
assert add(2, 3) == 5
try:
    divide(1, 0)
    raise AssertionError("should have raised")
except ZeroDivisionError:
    pass
print("inline tests passed")

# --- sqlite3 CRUD (parameterised = injection-safe, like PreparedStatement) ---
conn = sqlite3.connect("students.db")
cur = conn.cursor()
cur.execute("CREATE TABLE IF NOT EXISTS students "
            "(id INTEGER PRIMARY KEY, name TEXT, marks INT)")
cur.execute("INSERT INTO students(name, marks) VALUES (?, ?)", ("Asha", 85))
conn.commit()
for row in cur.execute("SELECT name, marks FROM students"):
    print(row[0], row[1])
conn.close()

# --- REST with Flask (tiny): the same controller shape as Spring ---
# from flask import Flask, jsonify, request
# app = Flask(__name__)
# @app.get("/students/<int:id>")          # GET read
# def one(id): return jsonify(service.find(id))
# @app.post("/students")                  # POST create
# def create(): return jsonify(service.save(request.get_json())), 201
# @app.delete("/students/<int:id>")       # DELETE remove
# print("Flask app.run() in real deployment")`,
        cpp: `// C++: CMake + assert tests. There is NO standard JDBC -
// you link a driver library (SQLite C API shown schematically).
// CMakeLists.txt essentials:
//   cmake_minimum_required(VERSION 3.16), project(myapp), C++17
//   add_executable(myapp main.cpp) + find/link SQLite3 package
// Build+test: cmake -B build && cmake --build build && ./build/myapp

#include <iostream>
#include <cassert>
#include <string>
using namespace std;

int add(int a, int b) { return a + b; }
int divide(int a, int b) {
    if (b == 0) throw runtime_error("divide by zero");  // C++: guard + throw
    return a / b;
}

int main() {
    // --- Assert-based tests (like JUnit assertions, zero framework) ---
    assert(add(2, 3) == 5);
    bool threw = false;
    try { divide(1, 0); }
    catch (const exception&) { threw = true; }
    assert(threw);
    cout << "assert tests passed" << endl;

    // --- SQLite C API CRUD shape (schematic, link sqlite3) ---
    // sqlite3* db; sqlite3_open("students.db", &db);
    // const char* sql = "INSERT INTO students(name,marks) VALUES (?,?)";
    // sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr);   // prepared = safe
    // sqlite3_bind_text(stmt, 1, "Asha", -1, SQLITE_TRANSIENT);
    // sqlite3_bind_int(stmt, 2, 85); sqlite3_step(stmt);
    // SELECT: prepare + step loop + column reads. Always finalize + close!
    cout << "SQLite: prepare/bind/step/finalize pattern (see comments)." << endl;

    // --- REST: no stdlib HTTP server - use a framework (e.g. Crow) ---
    // crow::SimpleApp app;
    // CROW_ROUTE(app, "/students/<int>")([](int id){ ... });  // GET
    // app.port(8080).run();
    cout << "REST in C++ needs a framework (Crow/httplib) - concept same as Spring/Flask." << endl;
    return 0;
}`,
        output: "Java: mvn test runs JUnit (3 tests pass in the commented sample)\nPython: inline tests passed; sqlite row prints Asha 85\nC++: assert tests passed\nREST shapes: GET/POST/DELETE controller per language (comments)",
        points: [
            "Build tools (Maven/Gradle/CMake/pip+pytest): declare dependencies once, one command compiles/tests/packages. Manual javac pipelines don't scale.",
            "Tests are executable SPEC: assertEquals/assertThrows (JUnit), assert/pytest raises, C++ assert. Test happy path + boundary (divide-by-zero) + empty cases.",
            "JDBC/SQLite rule: PreparedStatement / placeholders (?) ALWAYS for user data. String-concatenated SQL = injection vulnerability. Python sqlite3 '?' params, same rule.",
            "REST verbs map to CRUD: GET=read, POST=create, PUT=replace, PATCH=partial update, DELETE=remove. Controllers should stay thin: parse -> service -> respond JSON.",
            "Dependency injection: constructor-injected collaborators (service) are swappable in tests (mocks/fakes) — more testable than `new` inside the class. Equivalent: Python manual injection, C++ constructor refs."
        ],
        mistakes: [
            "SQL string concatenation with user input (injection) — always bind parameters.",
            "Tests that only check the happy path (no assertThrows/empty/boundary cases).",
            "Forgetting conn/statement/resultset close (try-with-resources / with / RAII).",
            "C++ tests with assert compiled out under -DNDEBUG (release) — use a real test framework for CI."
        ],
        practice: "Scaffold one project: Calculator + 3 JUnit/pytest/assert tests (add, divide, divide-by-zero). Add a students table: insert 3 rows, select by marks>80, delete one. Print proof each step."
      }
    ]
  }
];

export const PROGRAMMING_COMPLEXITY = {
  'how-java-runs': { time: 'O(1) copy per call', space: 'O(1) per frame' },
  'types-casting-scope': { time: 'O(1) per operation', space: 'O(1)' },
  'operators-conditions': { time: 'O(1) per check', space: 'O(1)' },
  'loops': { time: 'O(iterations)', space: 'O(1)' },
  'methods-recursion': { time: 'factorial O(n)', space: 'O(n) call stack' },
  'arrays-1d': { time: 'search/rotate O(n)', space: 'O(n) for copy-rotate' },
  'arrays-2d': { time: 'O(rows × cols)', space: 'O(1) extra' },
  'strings': { time: 'builder O(n) total', space: 'O(n) result' },
  'classes-constructors': { time: 'O(1) construct', space: 'O(object size)' },
  'encapsulation-inheritance': { time: 'O(1) per operation', space: 'O(1)' },
  'abstraction-polymorphism': { time: 'O(1) dispatch', space: 'O(1)' },
  'library-system': { time: 'borrow/search O(n)', space: 'O(books + issued)' },
  'collections-overview': { time: 'depends on structure', space: 'O(n) stored' },
  'list-iteration': { time: 'append O(1) amortized', space: 'O(n)' },
  'hashmap-frequency': { time: 'count O(n), lookup O(1) avg', space: 'O(u) distinct' },
  'queue-deque-pq': { time: 'deque O(1), PQ O(log n)', space: 'O(n)' },
  'stack-complete': { time: 'push/pop/peek O(1)', space: 'O(n) stored' },
  'exceptions': { time: 'O(1) throw path', space: 'O(depth) unwind' },
  'generics': { time: 'O(1) (compile-time)', space: 'O(0) runtime in Java' },
  'lambdas-streams': { time: 'O(n) per stage (lazy)', space: 'O(n) collected' },
  'jvm-memory': { time: '— (memory model)', space: 'stack O(depth), heap O(objects)' },
  'threads': { time: 'work split across threads', space: 'O(threads) stacks' },
  'packages-files-debug': { time: 'O(file size)', space: 'O(1) streaming' },
  'build-test-backend': { time: 'indexed queries ~O(log n)', space: 'O(result size)' },
};
