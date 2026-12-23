/**
 * Learn-in-parts code ladders for Programming lessons.
 * Each lesson (Java tab first; Python/C++ for the OOP sequence) starts with
 * the simplest possible code, then adds ONE new idea per part — every new
 * keyword is explained in simple words in that part's `concept` line BEFORE
 * it appears in code — and finishes with the lesson's existing final code
 * (the "Final code" button, which the player traces). Parts are deliberately
 * tiny complete programs, not excerpts.
 * Structure: { [slug]: { java?: Part[], python?: Part[], cpp?: Part[] } }
 * Part = { title, concept, code }
 */

export const PROGRAMMING_CODE_PARTS = {

  "how-java-runs": { java: [
    { title: "1 · Simple: a method copies a number", concept: "New idea: a method gets a COPY of a number. Changing the copy inside the method does not change the caller's number. Try it — then press Play for the full pass-by-value vs pass-the-object story.", code:
`public class PassDemo {
    static void change(int x) {
        x = 99;                       // changes only the copy
        System.out.println("inside change(), x = " + x);
    }

    public static void main(String[] args) {
        int n = 10;
        change(n);                     // give the method a copy of n
        System.out.println("n after change() = " + n);  // still 10!
    }
}` },
    { title: "2 · Add: an object reference", concept: "For an object, the copy is its address (called a reference). Changing the object through that address changes the one real object — so the caller sees the change.", code:
`class Box {
    int v = 1;
}

public class PassDemo {
    static void changeBox(Box b) {
        b.v = 99;                      // same real object, seen by everyone
    }

    public static void main(String[] args) {
        Box box = new Box();
        changeBox(box);
        System.out.println("box.v after changeBox() = " + box.v);  // 99!
    }
}` },
  ] },

  "types-casting-scope": { java: [
    { title: "1 · Simple variables", concept: "A variable is a named box with a type: int for whole numbers, double for decimals, String for text. Create boxes, put values in, print them.", code:
`public class Variables {
    public static void main(String[] args) {
        int age = 19;
        double height = 5.7;
        String name = "Asha";

        System.out.println(name);
        System.out.println("age = " + age);
        System.out.println("height = " + height);
    }
}` },
    { title: "2 · Add casting (converting types)", concept: "Casting means converting a value to another type, written like (double) before the value. Without it, 7 / 2 in Java gives the whole-number answer 3 — with the cast it gives 3.5.", code:
`public class Variables {
    public static void main(String[] args) {
        int total = 7;
        int students = 2;

        double average = (double) total / students;  // cast forces decimal division
        int whole = (int) 3.9;                        // cast down drops the .9

        System.out.println("average = " + average);  // 3.5
        System.out.println("whole = " + whole);      // 3
    }
}` },
  ] },

  "operators-conditions": { java: [
    { title: "1 · Simple if-else", concept: "if checks a true/false question. If the answer is yes, run the block below it; else run the other block. That is all a condition is.", code:
`public class Marks {
    public static void main(String[] args) {
        int marks = 42;

        if (marks >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}` },
    { title: "2 · Add switch and &&", concept: "switch picks one branch from many values — cleaner than long if-else chains. && means AND: both questions must be true for the block to run.", code:
`public class Choice {
    public static void main(String[] args) {
        int day = 3;
        switch (day) {
            case 1: System.out.println("Mon"); break;
            case 2: System.out.println("Tue"); break;
            case 3: System.out.println("Wed"); break;
            default: System.out.println("Other day");
        }

        int age = 20;
        boolean hasId = true;
        if (age >= 18 && hasId) {
            System.out.println("Entry allowed");
        }
    }
}` },
  ] },

  "loops": { java: [
    { title: "1 · Simple for loop", concept: "A for loop repeats a block a counted number of times: start value, keep-going condition, then step. Here it prints 1 to 5.", code:
`public class Loops {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}` },
    { title: "2 · Add while, break and continue", concept: "while repeats until its condition becomes false — good when you do not know the count ahead. break stops the loop now. continue skips the rest of this round and goes to the next.", code:
`public class Loops {
    public static void main(String[] args) {
        int n = 3;
        while (n > 0) {
            System.out.print(n + " ");
            n--;
        }
        System.out.println();

        for (int i = 1; i <= 10; i++) {
            if (i == 3) continue;   // skip 3
            if (i == 6) break;      // stop at 6
            System.out.print(i + " ");
        }
        System.out.println();
    }
}` },
  ] },

  "methods-recursion": { java: [
    { title: "1 · Simple method", concept: "A method is a named block of code you can reuse. It takes inputs (parameters), does a job, and can return one answer with the return keyword.", code:
`public class Calculator {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int result = add(2, 3);
        System.out.println("2 + 3 = " + result);
    }
}` },
    { title: "2 · Add static (call without an object)", concept: "static means the method belongs to the class itself, not to one object. You call it with the class name — Calculator.square(4) — and no new Calculator() is needed.", code:
`public class Calculator {
    static int square(int x) {
        return x * x;
    }

    public static void main(String[] args) {
        System.out.println(Calculator.square(4));  // class name + method name
    }
}` },
    { title: "3 · Add recursion", concept: "Recursion means a method calls ITSELF with a smaller input, until a base case stops it. factorial(3) needs factorial(2), which needs factorial(1) — the base case that returns 1.", code:
`public class Factorial {
    static int factorial(int n) {
        if (n <= 1) return 1;              // base case: stop here
        return n * factorial(n - 1);       // call myself with a smaller n
    }

    public static void main(String[] args) {
        System.out.println(factorial(4));  // 4*3*2*1 = 24
    }
}` },
  ] },

  "arrays-1d": { java: [
    { title: "1 · Simple array + loop", concept: "An array is one variable holding many values, counted 0, 1, 2... A loop visits each position. This prints every mark and adds them up.", code:
`public class ArraysDemo {
    public static void main(String[] args) {
        int[] marks = {80, 75, 92, 60};

        int sum = 0;
        for (int i = 0; i < marks.length; i++) {
            System.out.println("marks[" + i + "] = " + marks[i]);
            sum = sum + marks[i];
        }
        System.out.println("total = " + sum);
    }
}` },
    { title: "2 · Add finding the maximum", concept: "Keep a champion variable: start with the first value, and whenever the loop finds a bigger one, the new value becomes the champion.", code:
`public class MaxDemo {
    public static void main(String[] args) {
        int[] marks = {80, 75, 92, 60};

        int best = marks[0];
        for (int i = 1; i < marks.length; i++) {
            if (marks[i] > best) best = marks[i];
        }
        System.out.println("highest = " + best);
    }
}` },
  ] },

  "arrays-2d": { java: [
    { title: "1 · Simple 2D grid", concept: "A 2D array is a table: rows and columns, like a marks sheet. grid[row][col] picks one cell. Two loops — one for rows, one inside it for columns — visit every cell.", code:
`public class GridDemo {
    public static void main(String[] args) {
        int[][] grid = {
            {80, 75, 92},
            {60, 88, 71}
        };

        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++) {
                System.out.print(grid[r][c] + " ");
            }
            System.out.println();
        }
    }
}` },
    { title: "2 · Add row sums", concept: "Add one inner loop job: while printing a row, also add up that row. Same grid, one extra running total per row.", code:
`public class RowSums {
    public static void main(String[] args) {
        int[][] grid = {
            {80, 75, 92},
            {60, 88, 71}
        };

        for (int r = 0; r < grid.length; r++) {
            int rowSum = 0;
            for (int c = 0; c < grid[r].length; c++) {
                rowSum = rowSum + grid[r][c];
            }
            System.out.println("row " + r + " total = " + rowSum);
        }
    }
}` },
  ] },

  "strings": { java: [
    { title: "1 · Simple String basics", concept: "A String is text. length() counts characters, charAt(i) gets the character at position i, and equals() compares text properly — == on text compares addresses, not words, so always use equals for Strings.", code:
`public class StringDemo {
    public static void main(String[] args) {
        String name = "Asha";

        System.out.println("length = " + name.length());
        System.out.println("first letter = " + name.charAt(0));
        System.out.println("same text? " + name.equals("Asha"));
    }
}` },
    { title: "2 · Add StringBuilder", concept: "Strings cannot be changed in place — every edit makes a new String. StringBuilder is the changeable version for building text step by step: append() adds, reverse() flips it.", code:
`public class BuilderDemo {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Hello");
        sb.append(", Asha");
        System.out.println(sb);

        sb.reverse();
        System.out.println(sb);
    }
}` },
  ] },

  "classes-constructors": {
    java: [
      { title: "1 · Simple class + object", concept: "A class is a blueprint (like a Student form). An object is one real thing made from the blueprint with new. Fields (name, roll) are the data each object carries. No constructor yet — we set fields directly.", code:
`class Student {
    String name;
    int roll;
}

public class OopBasics {
    public static void main(String[] args) {
        Student s = new Student();   // one object from the blueprint
        s.name = "Asha";
        s.roll = 42;
        System.out.println(s.name + " (" + s.roll + ")");
    }
}` },
      { title: "2 · Add constructor + this", concept: "New idea: constructor. A constructor has the same name as the class and runs automatically when we write new. It sets up the object with starting values. this means 'this object' — this.name is the field, name alone is the parameter they happen to share a name with.", code:
`class Student {
    String name;
    int roll;

    Student(String name, int roll) {   // constructor: same name as class, no return type
        this.name = name;              // this object’s name field = the parameter name
        this.roll = roll;
    }
}

public class OopBasics {
    public static void main(String[] args) {
        Student s = new Student("Asha", 42);  // constructor runs right away
        System.out.println(s.name + " (" + s.roll + ")");
    }
}` },
      { title: "3 · Add a method", concept: "A method inside a class is a job every object can do. s.display() runs display() for that one object, using its own field values.", code:
`class Student {
    String name;
    int roll;

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    void display() {
        System.out.println(name + " (" + roll + ")");
    }
}

public class OopBasics {
    public static void main(String[] args) {
        Student s1 = new Student("Asha", 42);
        Student s2 = new Student("Rahul", 7);
        s1.display();
        s2.display();
    }
}` },
      { title: "4 · Add static + two constructors", concept: "static means ONE shared copy for the whole class, not one per object — count is the same no matter which object you look through. Two constructors let us make an object with values (new Student(name, roll)) or with blanks filled later (new Student()).", code:
`class Student {
    static int count = 0;   // one shared counter for ALL students
    String name;
    int roll;

    Student() { this("Unknown", 0); }

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
        count++;
    }

    void display() {
        System.out.println(name + " (" + roll + ")");
    }
}

public class OopBasics {
    public static void main(String[] args) {
        Student a = new Student();
        Student b = new Student("Asha", 42);
        a.display();
        b.display();
        System.out.println("objects made = " + Student.count);
    }
}` },
    ],
    python: [
      { title: "1 · Simple class + object", concept: "In Python a class is a blueprint, and an object is one real thing made from it. Fields are not declared ahead — an object gets a field when you assign one, like s.name below. No constructor yet.", code:
`class Student:
    pass  # empty blueprint for now

s = Student()
s.name = "Asha"   # create fields by assigning them
s.roll = 42
print(s.name, "(", s.roll, ")")` },
      { title: "2 · Add constructor + self", concept: "New idea: __init__ is Python's constructor — it runs automatically when we write Student(...). self means 'this object' (Python's word for this) and must be the first parameter of every method.", code:
`class Student:
    def __init__(self, name, roll):
        self.name = name   # this object's field = the parameter
        self.roll = roll

s = Student("Asha", 42)    # __init__ runs right away
print(s.name, "(", s.roll, ")")` },
      { title: "3 · Add a method", concept: "A method inside a class is a job every object can do. s.display() runs display() for that one object, using its own field values through self.", code:
`class Student:
    def __init__(self, name, roll):
        self.name = name
        self.roll = roll

    def display(self):
        print(self.name, "(", self.roll, ")")

s1 = Student("Asha", 42)
s2 = Student("Rahul", 7)
s1.display()
s2.display()` },
      { title: "4 · Add a class variable", concept: "A class variable is ONE shared copy for the whole class, like static in Java. count lives on the class, so Student.count is the same no matter which object you look through.", code:
`class Student:
    count = 0   # shared by ALL objects

    def __init__(self, name="Unknown", roll=0):
        self.name = name
        self.roll = roll
        Student.count += 1

    def display(self):
        print(self.name, "(", self.roll, ")")

a = Student()
b = Student("Asha", 42)
a.display()
b.display()
print("objects made =", Student.count)` },
    ],
    cpp: [
      { title: "1 · Simple class + object", concept: "A class is a blueprint. An object is one real thing made from it. public: fields can be set from outside with dot (.). No constructor yet — we set fields directly.", code:
`#include <iostream>
using namespace std;

class Student {
public:
    string name;
    int roll;
};

int main() {
    Student s;
    s.name = "Asha";
    s.roll = 42;
    cout << s.name << " (" << s.roll << ")" << endl;
    return 0;
}` },
      { title: "2 · Add constructor + this->", concept: "New idea: constructor. It has the same name as the class and runs automatically when an object is created, to set starting values. this-> means 'this object's' — this->name is the field, name alone is the parameter.", code:
`#include <iostream>
using namespace std;

class Student {
public:
    string name;
    int roll;

    Student(string name, int roll) {
        this->name = name;   // this object's field = the parameter
        this->roll = roll;
    }
};

int main() {
    Student s("Asha", 42);
    cout << s.name << " (" << s.roll << ")" << endl;
    return 0;
}` },
      { title: "3 · Add a method", concept: "A method inside a class is a job every object can do. s.display() runs display() for that one object, using its own field values.", code:
`#include <iostream>
using namespace std;

class Student {
public:
    string name;
    int roll;

    Student(string name, int roll) {
        this->name = name;
        this->roll = roll;
    }

    void display() {
        cout << name << " (" << roll << ")" << endl;
    }
};

int main() {
    Student s1("Asha", 42);
    Student s2("Rahul", 7);
    s1.display();
    s2.display();
    return 0;
}` },
      { title: "4 · Add static + two constructors", concept: "static means ONE shared copy for the whole class. In C++ a static field is declared in the class but defined once outside it (Student::count). Two constructors let us make an object with values or with blanks.", code:
`#include <iostream>
using namespace std;

class Student {
public:
    string name;
    int roll;
    static int count;   // shared by all objects (defined below)

    Student() { count++; }
    Student(string n, int r) : name(n), roll(r) { count++; }

    void display() {
        cout << name << " (" << roll << ")" << endl;
    }
};

int Student::count = 0;   // the one shared copy lives here

int main() {
    Student a;
    Student b("Asha", 42);
    a.display();
    b.display();
    cout << "objects made = " << Student::count << endl;
    return 0;
}` },
    ],
  },

  "encapsulation-inheritance": {
    java: [
      { title: "1 · Recap: simple class + object", concept: "Quick recap from the last lesson: a class, an object, fields set directly. Anyone can change public fields from outside — the next parts will lock them safely, one idea at a time.", code:
`class Account {
    String owner;
    double balance;
}

public class BankDemo {
    public static void main(String[] args) {
        Account a = new Account();
        a.owner = "Asha";
        a.balance = 1000;
        a.balance = a.balance + 500;   // anyone can change it like this
        System.out.println(a.owner + " has " + a.balance);
    }
}` },
      { title: "2 · Add private + getter/setter", concept: "New idea: private locks a field inside its class — outside code cannot touch it directly. Instead the class offers small methods: a getter reads (getBalance) and a setter writes (setBalance). This is encapsulation: data hidden, access controlled.", code:
`class Account {
    private String owner;
    private double balance;

    String getOwner() { return owner; }
    void setOwner(String o) { owner = o; }

    double getBalance() { return balance; }
    void setBalance(double b) { balance = b; }

    void deposit(double amt) { balance = balance + amt; }
}

public class BankDemo {
    public static void main(String[] args) {
        Account a = new Account();
        a.setOwner("Asha");
        a.setBalance(1000);
        a.deposit(500);
        System.out.println(a.getOwner() + " has " + a.getBalance());
    }
}` },
      { title: "3 · Add extends + super(...)", concept: "New idea: extends. SavingsAccount extends Account means a savings account IS an account — it gets all of Account's fields and methods for free. super(owner, balance) calls the parent constructor to set up the inherited part; it must be the first line of the child constructor.", code:
`class Account {
    private String owner;
    private double balance;

    Account(String o, double b) { owner = o; balance = b; }

    String getOwner() { return owner; }
    double getBalance() { return balance; }
    void deposit(double amt) { balance = balance + amt; }
    void printInfo() { System.out.println(owner + " has " + balance); }
}

class SavingsAccount extends Account {
    double rate = 0.04;

    SavingsAccount(String o, double b) {
        super(o, b);   // run the parent constructor first
    }

    void applyInterest() {
        deposit(getBalance() * rate);
    }
}

public class BankDemo {
    public static void main(String[] args) {
        SavingsAccount s = new SavingsAccount("Asha", 1000);
        s.applyInterest();
        s.printInfo();
    }
}` },
      { title: "4 · Add overriding", concept: "New idea: overriding. If a child writes its own version of a method with the same name and parameters, calls use the CHILD's version. super.withdraw(amt) runs the parent version when the child wants to reuse it.", code:
`class Account {
    private String owner;
    private double balance;

    Account(String o, double b) { owner = o; balance = b; }
    double getBalance() { return balance; }

    boolean withdraw(double amt) {
        if (amt > balance) return false;
        balance = balance - amt;
        return true;
    }
}

class SavingsAccount extends Account {
    SavingsAccount(String o, double b) { super(o, b); }

    @Override
    boolean withdraw(double amt) {
        if (getBalance() - amt < 100) return false;  // keep a 100 reserve
        return super.withdraw(amt);                  // reuse parent logic
    }
}

public class BankDemo {
    public static void main(String[] args) {
        Account a = new SavingsAccount("Asha", 5000);
        System.out.println(a.withdraw(4950));  // false: reserve rule
        System.out.println(a.withdraw(1000));  // true: child rule lets it pass
        System.out.println("balance = " + a.getBalance());
    }
}` },
    ],
    python: [
      { title: "1 · Recap: simple class + object", concept: "Quick recap from the last lesson: a class, an object, fields assigned directly. Anyone can change them from outside — the next parts will hide them safely, one idea at a time.", code:
`class Account:
    pass

a = Account()
a.owner = "Asha"
a.balance = 1000
a.balance = a.balance + 500   # anyone can change it like this
print(a.owner, "has", a.balance)` },
      { title: "2 · Add _private + getter/setter", concept: "Python has no true private keyword. By convention a leading underscore (_balance) means 'private, please do not touch from outside'. The class then offers getter/setter methods to read and write safely — that is encapsulation in Python style.", code:
`class Account:
    def __init__(self, owner, balance):
        self._owner = owner      # underscore = private by convention
        self._balance = balance

    def get_owner(self):
        return self._owner

    def get_balance(self):
        return self._balance

    def deposit(self, amt):
        self._balance = self._balance + amt

a = Account("Asha", 1000)
a.deposit(500)
print(a.get_owner(), "has", a.get_balance())` },
      { title: "3 · Add inheritance + super()", concept: "In Python, inheritance is written with the parent in brackets: class SavingsAccount(Account). That means a savings account IS an account and gets its methods for free. super().__init__(...) calls the parent constructor to set up the inherited part.", code:
`class Account:
    def __init__(self, owner, balance):
        self._owner = owner
        self._balance = balance

    def get_balance(self):
        return self._balance

    def deposit(self, amt):
        self._balance = self._balance + amt

    def print_info(self):
        print(self._owner, "has", self._balance)

class SavingsAccount(Account):
    def __init__(self, owner, balance):
        super().__init__(owner, balance)   # run the parent constructor first
        self.rate = 0.04

    def apply_interest(self):
        self.deposit(self.get_balance() * self.rate)

s = SavingsAccount("Asha", 1000)
s.apply_interest()
s.print_info()` },
      { title: "4 · Add overriding", concept: "If the child defines a method with the same name, calls use the CHILD's version — that is overriding. super().withdraw(amt) runs the parent version when the child wants to reuse it.", code:
`class Account:
    def __init__(self, owner, balance):
        self._owner = owner
        self._balance = balance

    def get_balance(self):
        return self._balance

    def withdraw(self, amt):
        if amt > self._balance:
            return False
        self._balance = self._balance - amt
        return True

class SavingsAccount(Account):
    def withdraw(self, amt):
        if self.get_balance() - amt < 100:
            return False              # keep a 100 reserve
        return super().withdraw(amt)  # reuse parent logic

a = SavingsAccount("Asha", 5000)
print(a.withdraw(4950))  # False: reserve rule
print(a.withdraw(1000))  # True
print("balance =", a.get_balance())` },
    ],
    cpp: [
      { title: "1 · Recap: simple class + object", concept: "Quick recap from the last lesson: a class, an object, public fields set directly. Anyone can change them from outside — the next parts will lock them safely, one idea at a time.", code:
`#include <iostream>
using namespace std;

class Account {
public:
    string owner;
    double balance;
};

int main() {
    Account a;
    a.owner = "Asha";
    a.balance = 1000;
    a.balance = a.balance + 500;   // anyone can change it like this
    cout << a.owner << " has " << a.balance << endl;
    return 0;
}` },
      { title: "2 · Add private + getter/setter", concept: "private fields can only be touched by the class's own methods. Outside code uses a getter to read and a setter to write — that is encapsulation: data hidden, access controlled.", code:
`#include <iostream>
using namespace std;

class Account {
private:
    string owner;
    double balance;

public:
    void setOwner(string o) { owner = o; }
    string getOwner() { return owner; }
    void setBalance(double b) { balance = b; }
    double getBalance() { return balance; }
    void deposit(double amt) { balance = balance + amt; }
};

int main() {
    Account a;
    a.setOwner("Asha");
    a.setBalance(1000);
    a.deposit(500);
    cout << a.getOwner() << " has " << a.getBalance() << endl;
    return 0;
}` },
      { title: "3 · Add inheritance + super call", concept: "New idea: class SavingsAccount : public Account means a savings account IS an account and gets everything for free (extends in C++ clothing). Writing : Account(o, b) in the child constructor calls the parent constructor — that is C++'s super(...).", code:
`#include <iostream>
using namespace std;

class Account {
private:
    string owner;
    double balance;

public:
    Account(string o, double b) : owner(o), balance(b) {}
    string getOwner() { return owner; }
    double getBalance() { return balance; }
    void deposit(double amt) { balance = balance + amt; }
    void printInfo() { cout << owner << " has " << balance << endl; }
};

class SavingsAccount : public Account {
    double rate = 0.04;

public:
    SavingsAccount(string o, double b) : Account(o, b) {}  // call parent constructor

    void applyInterest() { deposit(getBalance() * rate); }
};

int main() {
    SavingsAccount s("Asha", 1000);
    s.applyInterest();
    s.printInfo();
    return 0;
}` },
      { title: "4 · Add virtual + overriding", concept: "For overriding to work through a parent pointer in C++, the parent method must be virtual — that word tells C++: always run the child's version. Account::withdraw(amt) calls the parent version, like super.withdraw in Java.", code:
`#include <iostream>
using namespace std;

class Account {
private:
    string owner;
    double balance;

public:
    Account(string o, double b) : owner(o), balance(b) {}
    double getBalance() { return balance; }

    virtual bool withdraw(double amt) {
        if (amt > balance) return false;
        balance = balance - amt;
        return true;
    }
};

class SavingsAccount : public Account {
public:
    SavingsAccount(string o, double b) : Account(o, b) {}

    bool withdraw(double amt) override {
        if (getBalance() - amt < 100) return false;  // keep a 100 reserve
        return Account::withdraw(amt);               // reuse parent logic
    }
};

int main() {
    Account* a = new SavingsAccount("Asha", 5000);
    cout << a->withdraw(4950) << endl;  // 0 (false): reserve rule
    cout << a->withdraw(1000) << endl;  // 1 (true)
    cout << "balance = " << a->getBalance() << endl;
    delete a;
    return 0;
}` },
    ],
  },

  "abstraction-polymorphism": { java: [
    { title: "1 · Recap: a normal class", concept: "Recap first: one plain class with a field, a constructor, and a method area() that just returns 0. In the next part, area() becomes abstract — a promise every child must fulfil differently.", code:
`class Shape {
    String name;

    Shape(String n) { name = n; }

    double area() { return 0; }

    void describe() {
        System.out.println(name + " area=" + area());
    }
}

public class ShapesDemo {
    public static void main(String[] args) {
        Shape s = new Shape("Blob");
        s.describe();
    }
}` },
    { title: "2 · Add abstract class + method", concept: "abstract class Shape cannot be used to make objects directly — it is only a template. abstract double area() has no body: it is a promise that every child class MUST write its own area(). Circle keeps the promise with its own formula.", code:
`abstract class Shape {
    String name;

    Shape(String n) { name = n; }

    abstract double area();   // no body: every child must write this

    void describe() {
        System.out.println(name + " area=" + area());
    }
}

class Circle extends Shape {
    double r;

    Circle(double r) {
        super("Circle");
        this.r = r;
    }

    @Override double area() { return Math.PI * r * r; }
}

public class ShapesDemo {
    public static void main(String[] args) {
        Circle c = new Circle(2);
        c.describe();
    }
}` },
    { title: "3 · Add polymorphism (many shapes, one loop)", concept: "Polymorphism means one parent type, many real behaviours. Every object in the array is a Shape reference, but describe() calls the area() of the REAL object — Circle or Rectangle. One loop, different answers.", code:
`abstract class Shape {
    String name;

    Shape(String n) { name = n; }

    abstract double area();

    void describe() {
        System.out.println(name + " area=" + area());
    }
}

class Circle extends Shape {
    double r;
    Circle(double r) { super("Circle"); this.r = r; }
    @Override double area() { return Math.PI * r * r; }
}

class Rectangle extends Shape {
    double w, h;
    Rectangle(double w, double h) { super("Rectangle"); this.w = w; this.h = h; }
    @Override double area() { return w * h; }
}

public class ShapesDemo {
    public static void main(String[] args) {
        Shape[] shapes = { new Circle(2), new Rectangle(4, 5) };
        for (Shape s : shapes) {
            s.describe();   // each object runs its OWN area()
        }
    }
}` },
  ] },

  "library-system": { java: [
    { title: "1 · Simple: a list of books", concept: "Start tiny: one Book class (just a title), and an ArrayList that holds book objects. Add two books and print them — that is the heart of the whole library system.", code:
`import java.util.ArrayList;

class Book {
    String title;
    Book(String t) { title = t; }
}

public class LibraryDemo {
    public static void main(String[] args) {
        ArrayList<Book> books = new ArrayList<>();
        books.add(new Book("Java Basics"));
        books.add(new Book("DSA Handbook"));

        for (Book b : books) {
            System.out.println(b.title);
        }
    }
}` },
    { title: "2 · Add a Library class (add + search)", concept: "Now wrap the list inside a Library class with jobs: addBook() stores a book, findBook() searches by title and returns the book or null. main() only talks to those jobs.", code:
`import java.util.ArrayList;

class Book {
    String title;
    Book(String t) { title = t; }
}

class Library {
    ArrayList<Book> books = new ArrayList<>();

    void addBook(Book b) { books.add(b); }

    Book findBook(String title) {
        for (Book b : books) {
            if (b.title.equals(title)) return b;
        }
        return null;
    }
}

public class LibraryDemo {
    public static void main(String[] args) {
        Library lib = new Library();
        lib.addBook(new Book("Java Basics"));
        lib.addBook(new Book("DSA Handbook"));

        Book found = lib.findBook("Java Basics");
        System.out.println("found: " + (found == null ? "none" : found.title));
    }
}` },
  ] },

  "collections-overview": { java: [
    { title: "1 · Simple: ArrayList", concept: "ArrayList is a resizable list with index numbers: add() appends, get(i) reads position i, remove(i) deletes. Best when order and position matter.", code:
`import java.util.ArrayList;

public class ListDemo {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("Asha");
        names.add("Rahul");
        names.add("Meera");
        names.remove(0);   // remove by position

        System.out.println(names);
        System.out.println("first now = " + names.get(0));
    }
}` },
    { title: "2 · Add HashSet and HashMap", concept: "HashSet stores unique values only — add() returns false if the value is already there. HashMap stores key → value pairs — put() saves, get() looks up by key. Choose the collection by the job, not by habit.", code:
`import java.util.HashSet;
import java.util.HashMap;

public class CollectionsDemo {
    public static void main(String[] args) {
        HashSet<String> seen = new HashSet<>();
        System.out.println(seen.add("Asha"));   // true
        System.out.println(seen.add("Asha"));   // false: already present
        System.out.println(seen.contains("Asha"));  // true

        HashMap<String, Integer> marks = new HashMap<>();
        marks.put("Asha", 80);
        System.out.println("Asha got " + marks.get("Asha"));
    }
}` },
  ] },

  "list-iteration": { java: [
    { title: "1 · Simple: for-each loop", concept: "A for-each loop visits every element without index numbers: for (int n : list) means 'for each n in list'. Best for just reading and printing.", code:
`import java.util.ArrayList;

public class IterateDemo {
    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<>();
        nums.add(3);
        nums.add(8);
        nums.add(5);

        int sum = 0;
        for (int n : nums) {
            sum = sum + n;
        }
        System.out.println("sum = " + sum);
    }
}` },
    { title: "2 · Add Iterator (safe removal)", concept: "Removing items from a list while a simple loop runs causes errors or skips elements. An Iterator is the safe remover: it.next() reads, it.remove() deletes the current one safely.", code:
`import java.util.ArrayList;
import java.util.Iterator;

public class IterateDemo {
    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<>();
        nums.add(3);
        nums.add(8);
        nums.add(5);
        nums.add(12);

        Iterator<Integer> it = nums.iterator();
        while (it.hasNext()) {
            int n = it.next();
            if (n % 2 == 0) it.remove();   // remove evens safely
        }
        System.out.println(nums);   // [3, 5]
    }
}` },
  ] },

  "hashmap-frequency": { java: [
    { title: "1 · Simple HashMap put/get", concept: "A HashMap stores key → value pairs. put(key, value) saves, get(key) reads back. Here the key is a name and the value is marks.", code:
`import java.util.HashMap;

public class MapDemo {
    public static void main(String[] args) {
        HashMap<String, Integer> marks = new HashMap<>();
        marks.put("Asha", 80);
        marks.put("Rahul", 75);

        System.out.println("Asha = " + marks.get("Asha"));
        System.out.println(marks);
    }
}` },
    { title: "2 · Add frequency counting", concept: "Counting words: for each word, get its current count (0 if missing, via getOrDefault) and put back count + 1. After the loop the map IS the frequency table.", code:
`import java.util.HashMap;

public class FrequencyDemo {
    public static void main(String[] args) {
        String[] words = {"eat", "tea", "eat", "tan", "eat"};

        HashMap<String, Integer> freq = new HashMap<>();
        for (String w : words) {
            int old = freq.getOrDefault(w, 0);
            freq.put(w, old + 1);
        }
        System.out.println(freq);   // {eat=3, tea=1, tan=1}
    }
}` },
  ] },

  "queue-deque-pq": { java: [
    { title: "1 · Simple Queue (first in, first out)", concept: "A queue works like a line at a counter: offer() joins at the back, poll() serves from the front — the first to join is the first to leave.", code:
`import java.util.Queue;
import java.util.ArrayDeque;

public class QueueDemo {
    public static void main(String[] args) {
        Queue<String> q = new ArrayDeque<>();
        q.offer("Asha");
        q.offer("Rahul");
        q.offer("Meera");

        System.out.println("front = " + q.peek());
        System.out.println("served = " + q.poll());
        System.out.println("now front = " + q.peek());
    }
}` },
    { title: "2 · Add PriorityQueue (smallest first)", concept: "A PriorityQueue always gives the SMALLEST value first, no matter the adding order. peek() looks at the smallest, poll() removes it. Java orders numbers smallest-first by default.", code:
`import java.util.PriorityQueue;

public class PQDemo {
    public static void main(String[] args) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.add(5);
        pq.add(2);
        pq.add(8);

        System.out.println("smallest = " + pq.peek());  // 2
        System.out.println(pq.poll());  // 2
        System.out.println(pq.poll());  // 5
    }
}` },
  ] },

  "stack-complete": { java: [
    { title: "1 · Simple Stack (last in, first out)", concept: "A stack is a pile of plates: push() puts on top, peek() looks at the top, pop() takes the top plate away. The last value pushed is the first one popped.", code:
`import java.util.Stack;

public class StackDemo {
    public static void main(String[] args) {
        Stack<Integer> s = new Stack<>();
        s.push(10);
        s.push(20);
        s.push(30);

        System.out.println("top = " + s.peek());  // 30
        System.out.println("popped = " + s.pop());  // 30
        System.out.println("top now = " + s.peek());  // 20
    }
}` },
    { title: "2 · Add: build your own stack", concept: "Now build the same idea yourself: an array to hold values and a top marker for the highest filled position. push moves top up, pop reads then moves top down. That is a stack from scratch.", code:
`class SimpleStack {
    int[] data = new int[5];
    int top = -1;   // index of the topmost value; -1 means empty

    void push(int x) {
        top = top + 1;
        data[top] = x;
    }

    int pop() {
        int v = data[top];
        top = top - 1;
        return v;
    }

    int peek() { return data[top]; }
}

public class StackDemo {
    public static void main(String[] args) {
        SimpleStack s = new SimpleStack();
        s.push(10);
        s.push(20);
        System.out.println(s.peek());  // 20
        System.out.println(s.pop());   // 20
        System.out.println(s.peek());  // 10
    }
}` },
  ] },

  "exceptions": { java: [
    { title: "1 · Simple try/catch", concept: "try marks code that might fail. If it fails, Java jumps straight to catch with the reason — the program prints the problem and keeps running instead of crashing.", code:
`public class TryDemo {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;   // this will fail!
            System.out.println(result);
        } catch (ArithmeticException e) {
            System.out.println("caught: cannot divide by zero");
        }
        System.out.println("program still running");
    }
}` },
    { title: "2 · Add finally and throw", concept: "finally runs ALWAYS — even when nothing fails — good for cleanup. throw deliberately creates an error with a message when input is unacceptable, like a negative age.", code:
`public class TryDemo {
    static void checkAge(int age) {
        if (age < 0) {
            throw new IllegalArgumentException("age cannot be negative");
        }
        System.out.println("age is " + age);
    }

    public static void main(String[] args) {
        try {
            checkAge(-1);
        } catch (IllegalArgumentException e) {
            System.out.println("caught: " + e.getMessage());
        } finally {
            System.out.println("finally always runs");
        }
    }
}` },
  ] },

  "generics": { java: [
    { title: "1 · Simple box problem (Object)", concept: "A plain Box class can hold one value using Object (the parent of everything). Setting an Integer in and reading it back needs a cast — and the wrong cast would crash. Generics fix exactly this.", code:
`class Box {
    Object value;

    void set(Object v) { value = v; }
    Object get() { return value; }
}

public class GenericsDemo {
    public static void main(String[] args) {
        Box box = new Box();
        box.set(42);
        int n = (Integer) box.get();   // cast needed to get an int back
        System.out.println(n);
    }
}` },
    { title: "2 · Add generics: Box<T>", concept: "New idea: <T> is a type placeholder. Box<Integer> promises 'only Integers inside', so get() returns an Integer directly — no cast, and wrong types are caught before the program even runs.", code:
`class Box<T> {
    T value;

    void set(T v) { value = v; }
    T get() { return value; }
}

public class GenericsDemo {
    public static void main(String[] args) {
        Box<Integer> numbers = new Box<>();
        numbers.set(42);
        int n = numbers.get();   // already an Integer, no cast!
        System.out.println(n);

        Box<String> words = new Box<>();
        words.set("hello");
        System.out.println(words.get());
    }
}` },
  ] },

  "lambdas-streams": { java: [
    { title: "1 · Simple loop first (baseline)", concept: "Start with what you know: a plain loop that checks each number and prints the even ones. The next part does the same job as a stream pipeline.", code:
`import java.util.ArrayList;

public class LoopDemo {
    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<>();
        nums.add(3);
        nums.add(8);
        nums.add(5);
        nums.add(12);

        for (int n : nums) {
            if (n % 2 == 0) {
                System.out.print(n + " ");
            }
        }
        System.out.println();
    }
}` },
    { title: "2 · Add stream + lambda", concept: "A lambda like n -> n % 2 == 0 is a tiny unnamed function written inline. A stream pipeline chains jobs left to right — filter (keep), map (change), collect (gather into a list) — replacing the manual loop.", code:
`import java.util.ArrayList;
import java.util.stream.Collectors;

public class StreamDemo {
    public static void main(String[] args) {
        ArrayList<Integer> nums = new ArrayList<>();
        nums.add(3);
        nums.add(8);
        nums.add(5);
        nums.add(12);

        var doubledEvens = nums.stream()
                .filter(n -> n % 2 == 0)    // keep evens: 8, 12
                .map(n -> n * 2)            // change each: 16, 24
                .collect(Collectors.toList());

        System.out.println(doubledEvens);
    }
}` },
  ] },

  "jvm-memory": { java: [
    { title: "1 · Simple: the call stack", concept: "Every method call gets its own stack frame holding that method's local variables. main calls greet(), greet() gets a fresh frame on top, prints, then its frame is removed on return.", code:
`public class StackDemo {
    static void greet() {
        String name = "Asha";   // lives only in greet's frame
        System.out.println("Hello, " + name);
    }

    public static void main(String[] args) {
        System.out.println("main starts");
        greet();
        System.out.println("main ends");
    }
}` },
    { title: "2 · Add: heap objects and references", concept: "Objects live on the heap. s1 and s2 below hold the SAME address, so there is only one object — changing it through s2 changes what s1 sees. References are addresses, not copies of the object.", code:
`class Student {
    String name;
}

public class HeapDemo {
    public static void main(String[] args) {
        Student s1 = new Student();   // one object on the heap
        s1.name = "Asha";

        Student s2 = s1;              // s2 gets the same address
        s2.name = "Rahul";            // changes the one real object

        System.out.println(s1.name);  // Rahul — same object!
    }
}` },
  ] },

  "threads": { java: [
    { title: "1 · Simple: run() called by you", concept: "A Runnable is a job packed into run(). Calling t.run() yourself is just an ordinary method call — it still runs on the SAME thread, in order. Nothing new starts yet.", code:
`class MyTask implements Runnable {
    public void run() {
        System.out.println("task running");
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        MyTask t = new MyTask();
        t.run();   // your own method call — same thread!
        System.out.println("main finished");
    }
}` },
    { title: "2 · Add start() (a real new thread)", concept: "thread.start() begins a NEW thread, and that thread calls run() itself. Now two threads run at the same time, so the print order can interleave — that is the whole point of threads.", code:
`class MyTask implements Runnable {
    public void run() {
        System.out.println("task running on " + Thread.currentThread().getName());
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        Thread thread = new Thread(new MyTask());
        thread.start();   // new thread runs run() by itself
        System.out.println("main finished");
    }
}` },
    { title: "3 · Add synchronized (one at a time)", concept: "Two threads updating one counter at the same moment can lose increments — a race. synchronized on a method means only ONE thread may run it at a time, so every increment is safe.", code:
`class Counter {
    int count = 0;

    synchronized void increment() {
        count++;
    }
}

public class ThreadDemo {
    public static void main(String[] args) throws Exception {
        Counter c = new Counter();

        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) c.increment();
        });
        Thread t2 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) c.increment();
        });

        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("count = " + c.count);   // always 2000
    }
}` },
  ] },

  "packages-files-debug": { java: [
    { title: "1 · Simple: write a file", concept: "import java.nio.file.* borrows ready-made classes for file work. Files.writeString writes text to a real file on disk — the program creates note.txt next to where it runs.", code:
`import java.nio.file.Files;
import java.nio.file.Path;

public class FileDemo {
    public static void main(String[] args) throws Exception {
        Path file = Path.of("note.txt");
        Files.writeString(file, "Hello, file!");
        System.out.println("written to " + file);
    }
}` },
    { title: "2 · Add reading the file back", concept: "Files.readAllLines reads the whole file into a List of lines. Loop over the list and print each line with its number — reading back what part 1 wrote.", code:
`import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class FileDemo {
    public static void main(String[] args) throws Exception {
        List<String> lines = Files.readAllLines(Path.of("note.txt"));

        int lineNo = 1;
        for (String line : lines) {
            System.out.println(lineNo + ": " + line);
            lineNo++;
        }
    }
}` },
  ] },

  "build-test-backend": { java: [
    { title: "1 · Simple: test your own method", concept: "A test is just code that checks your code: call add(2, 3), compare with the expected 5, and print PASS or FAIL. Frameworks like JUnit run hundreds of these checks for you — the idea is exactly this.", code:
`public class AddTest {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        int result = add(2, 3);
        if (result == 5) {
            System.out.println("PASS: add(2,3) = 5");
        } else {
            System.out.println("FAIL: expected 5, got " + result);
        }
    }
}` },
    { title: "2 · Add the backend idea (request → response)", concept: "A backend is a method that takes a request (here: a book id) and returns a response with a status, like '200 OK' or '404 Not Found'. Web frameworks only wire real HTTP requests into methods like this.", code:
`class BookService {
    String getBook(int id) {
        if (id == 1) return "200 OK: Java Basics";
        return "404 Not Found";
    }
}

public class BackendDemo {
    public static void main(String[] args) {
        BookService service = new BookService();
        System.out.println(service.getBook(1));
        System.out.println(service.getBook(9));
    }
}` },
  ] },
};
