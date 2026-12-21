Day 24 - TypeScript Fundamentals and Study Notes
==================================================

Goal
----

Practice core TypeScript syntax, static types, interfaces, classes, inheritance, and compiling with `tsc` for the Wipro TalentNext lab.

Folder Layout
-------------

```text
Day-24-TypeScript/
├── src/
│   └── .gitkeep
├── screenshots/
│   └── .gitkeep
└── README.md
```

The `src/` and `screenshots/` folders are kept clean as placeholders until the TypeScript exercises are added.

What You Need
-------------

- Node.js and npm installed
- TypeScript (`npm install -g typescript` or `npx tsc`)

How to Compile Once Code Is Added
--------------------------------

Put your `.ts` files inside `Day-24-TypeScript/src/`, then run:

```powershell
cd Day-24-TypeScript\src
npx tsc --init
npx tsc
```

Use `npx tsc --watch` if you want it to recompile whenever you save a file.

Study Notes
-----------

What is TypeScript?

TypeScript (TS) is a typed superset of JavaScript made by Microsoft. Any valid JS code is valid TS, and TS adds compile-time type checking before the compiler (`tsc`) outputs plain JavaScript.

Why use it instead of plain JavaScript?
- Catches type bugs in the editor before running the app (like passing a string instead of a number).
- Gives reliable autocomplete and refactoring in VS Code.
- Interfaces make function inputs and API shapes clear without guessing.
- Angular is built on TypeScript.

Basic types, arrays, tuples, and unions:

```typescript
let studentName: string = "Aarav Sharma";
let marks: number = 92;
let isPassed: boolean = true;

let departments: string[] = ["CSE", "ECE", "IT"];
let scores: Array<number> = [85, 90, 95];

// Tuple with fixed length and types
let studentEntry: [number, string] = [1, "Aarav"];

// Union type
let studentId: number | string = 101;
studentId = "WTN-101";
```

`any` turns off type checking completely. `unknown` is safer because TypeScript forces a type check (such as `typeof`) before you use the value.

Typed functions with optional and default parameters:

```typescript
function calculateGrade(marks: number, bonus: number = 0): string {
  const total = marks + bonus;
  return total >= 50 ? "Pass" : "Fail";
}

function logStudent(name: string, email?: string): void {
  console.log(email ? `${name} (${email})` : name);
}
```

Interfaces and readonly fields:

```typescript
interface Student {
  readonly id: number;
  studentName: string;
  department: string;
  marks: number;
  email?: string;
}

const s1: Student = {
  id: 1,
  studentName: "Priya Nair",
  department: "ECE",
  marks: 88,
};
```

`readonly` prevents changing `s1.id` after the object is created.

Classes, access modifiers, and inheritance:

```typescript
class Person {
  constructor(public name: string, protected age: number) {}

  describe(): string {
    return `${this.name}, Age ${this.age}`;
  }
}

class StudentProfile extends Person {
  private marks: number;

  constructor(name: string, age: number, public department: string, marks: number) {
    super(name, age);
    this.marks = marks;
  }

  getMarks(): number {
    return this.marks;
  }
}

const student = new StudentProfile("Rohan Verma", 21, "IT", 76);
console.log(student.describe(), student.getMarks());
```

Access modifiers:
- `public` (default): accessible everywhere.
- `private`: accessible only inside that class.
- `protected`: accessible inside that class and subclasses that use `extends`.

Enums and generics:

```typescript
enum Role {
  ADMIN = "ADMIN",
  STUDENT = "STUDENT",
}

function wrapInArray<T>(item: T): T[] {
  return [item];
}

const numList = wrapInArray<number>(95);
const nameList = wrapInArray<string>("Sneha");
```

Viva and Interview Q&A
----------------------

1. Difference between JavaScript and TypeScript?
JavaScript checks types at runtime (dynamic typing). TypeScript checks types at compile time (static typing) and compiles down to plain JavaScript.

2. Can browsers run `.ts` files directly?
No. Browsers only run JavaScript, so `.ts` files must be compiled to `.js` with `tsc` or a bundler like Vite or Angular CLI.

3. Difference between `interface` and `type`?
Both describe shapes. `interface` is mainly for object structures and supports declaration merging and class `implements`. `type` can also define unions (`string | number`), primitives, and tuples.

4. Difference between `any` and `unknown`?
`any` skips type checking. `unknown` accepts any value too, but forces you to narrow or check its type before doing anything with it.

5. What does `void` mean?
It marks a function that does not return a value.

6. Why do we use Generics (`<T>`)?
Generics let you write reusable functions, classes, or interfaces that work with different data types while keeping type safety.

7. What is `tsconfig.json`?
The TypeScript compiler config file. It sets options like target JS version, `strict` checking, module format, and output folder (`outDir`).

8. What does `readonly` do?
It stops a property from being reassigned after initialization.

Screenshots
-----------

Pending implementation. Save screenshots inside `Day-24-TypeScript/screenshots/` once the exercises are added.
