import { Step } from '../types';

export const STEPS_PART_3: Step[] = [
  // ==========================================
  // MODULE 4 (PART B): Steps 41 - 50
  // ==========================================
  {
    id: 41,
    title: 'Step 41: [P] Menu System',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Build a switch-based menu system with a hardcoded choice selection.',
    content: `
### Interactive Console Menu System
Build a command dispatch menu using a \`switch\` statement.

#### Task Instructions
Given \`int choice = 2;\`:
- Choice 1: Print \`Action: Add Data\\n\`
- Choice 2: Print \`Action: Subtract Data\\n\`
- Choice 3: Print \`Action: Exit Program\\n\`
- Default: Print \`Action: Invalid Option\\n\`

Expected output for \`choice = 2\`: \`Action: Subtract Data\\n\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int choice = 2;\n    // TODO: Implement switch menu\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int choice = 2;\n    switch (choice) {\n        case 1:\n            printf("Action: Add Data\\n");\n            break;\n        case 2:\n            printf("Action: Subtract Data\\n");\n            break;\n        case 3:\n            printf("Action: Exit Program\\n");\n            break;\n        default:\n            printf("Action: Invalid Option\\n");\n            break;\n    }\n    return 0;\n}`,
    hints: ['Include break; after each case block.', 'Match choice = 2 to output Action: Subtract Data\\n.'],
    testCases: [
      { id: 't41', description: 'Prints Action: Subtract Data', expectedOutput: 'Action: Subtract Data\n' }
    ]
  },
  {
    id: 42,
    title: 'Step 42: [T] while Loop',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Condition-first looping structure in C.',
    content: `
### The while Loop
A \`while\` loop repeatedly executes a block of code as long as its condition evaluates to non-zero (true). The condition is evaluated **before** entering the loop body.

\`\`\`c
#include <stdio.h>

int main() {
    int count = 1;
    while (count <= 3) {
        printf("Loop count: %d\\n", count);
        count++; // Increment counter to prevent infinite loop!
    }
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int count = 1;\n    while (count <= 3) {\n        printf("Loop count: %d\\n", count);\n        count++;\n    }\n    return 0;\n}`,
    testCases: [
      { id: 't42', description: 'Outputs loop counts 1 to 3', expectedOutput: 'Loop count: 1\nLoop count: 2\nLoop count: 3\n' }
    ]
  },
  {
    id: 43,
    title: 'Step 43: [P] Countdown',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Print 5 down to 1 using a while loop.',
    content: `
### Write a Countdown Loop
Use a \`while\` loop to count down from 5 to 1, followed by \`Blastoff!\\n\`.

#### Expected Output
\`\`\`text
5
4
3
2
1
Blastoff!
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int num = 5;\n    // TODO: Write while loop counting down to 1\n    \n    // TODO: Print Blastoff!\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int num = 5;\n    while (num >= 1) {\n        printf("%d\\n", num);\n        num--;\n    }\n    printf("Blastoff!\\n");\n    return 0;\n}`,
    hints: ['Condition should be num >= 1.', 'Use num-- to decrement in each iteration.'],
    testCases: [
      { id: 't43', description: 'Prints countdown 5 to 1 and Blastoff!', expectedOutput: '5\n4\n3\n2\n1\nBlastoff!\n' }
    ]
  },
  {
    id: 44,
    title: 'Step 44: [T] do-while Loop',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Execute-then-check looping guarantee in C.',
    content: `
### Post-Condition Looping with do-while
Unlike \`while\` loops, a \`do-while\` loop executes its code block **at least once** before evaluating the exit condition at the bottom.

\`\`\`c
#include <stdio.h>

int main() {
    int i = 10;
    do {
        printf("Executes once even if i = %d\\n", i);
        i++;
    } while (i < 5); // Condition is false, loop terminates!
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int i = 10;\n    do {\n        printf("Executes once even if i = %d\\n", i);\n        i++;\n    } while (i < 5);\n    return 0;\n}`,
    testCases: [
      { id: 't44', description: 'Outputs guaranteed single execution', expectedOutput: 'Executes once even if i = 10\n' }
    ]
  },
  {
    id: 45,
    title: 'Step 45: [P] Do-While Demo',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Demonstrate do-while running once even when the initial condition is false.',
    content: `
### Verify do-while Execution Guarantee
Write a program demonstrating that \`do-while\` executes its body once before checking its exit condition.

#### Task Instructions
1. Declare \`int status = 0;\`.
2. Inside a \`do { ... } while (status != 0);\`:
   - Print \`Running initial pass\\n\`.
3. Verify that \`Running initial pass\\n\` prints exactly once!
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int status = 0;\n    // TODO: Write do-while loop printing Running initial pass\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int status = 0;\n    do {\n        printf("Running initial pass\\n");\n    } while (status != 0);\n    return 0;\n}`,
    hints: ['Format: do { printf(...); } while (status != 0);'],
    testCases: [
      { id: 't45', description: 'Prints Running initial pass', expectedOutput: 'Running initial pass\n' }
    ]
  },
  {
    id: 46,
    title: 'Step 46: [T] for Loop',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Init; condition; increment - the classic deterministic counting loop.',
    content: `
### The Classic for Loop Syntax
The \`for\` loop packs counter initialization, continuation condition, and counter increment into a single line header:

\`\`\`c
for (initialization; condition; increment) {
    // Loop body
}
\`\`\`

#### Execution Flow
1. **Initialization**: Executed once before loop starts (\`int i = 0\`).
2. **Condition**: Evaluated before each iteration (\`i < 5\`).
3. **Body**: Code executes if condition is true.
4. **Increment**: Executed after each iteration (\`i++\`).

\`\`\`c
#include <stdio.h>

int main() {
    for (int i = 1; i <= 4; i++) {
        printf("Iteration %d\\n", i);
    }
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 4; i++) {\n        printf("Iteration %d\\n", i);\n    }\n    return 0;\n}`,
    testCases: [
      { id: 't46', description: 'Outputs iterations 1 to 4', expectedOutput: 'Iteration 1\nIteration 2\nIteration 3\nIteration 4\n' }
    ]
  },
  {
    id: 47,
    title: 'Step 47: [P] Multiplication Table',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Print the times table for number 5 using a for loop.',
    content: `
### Build a Multiplication Table
Use a \`for\` loop to generate a 5x multiplication table from 1 to 4.

#### Expected Output
\`\`\`text
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int num = 5;\n    // TODO: Write for loop printing 5 x i = result\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int num = 5;\n    for (int i = 1; i <= 4; i++) {\n        printf("%d x %d = %d\\n", num, i, num * i);\n    }\n    return 0;\n}`,
    hints: ['Loop for (int i = 1; i <= 4; i++).', 'Print with printf("%d x %d = %d\\n", num, i, num * i);.'],
    testCases: [
      { id: 't47', description: 'Prints 5x multiplication table', expectedOutput: '5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n' }
    ]
  },
  {
    id: 48,
    title: 'Step 48: [T] break and continue',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Exiting loop prematurely (break) or skipping iteration (continue).',
    content: `
### Loop Control Flow Modifiers
- **\`break;\`**: Immediately terminates the innermost loop and jumps to code following the loop.
- **\`continue;\`**: Aborts the current loop iteration and jumps directly to the next condition/increment step.

\`\`\`c
#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue; // Skip 3
        if (i == 5) break;    // Stop at 5
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) continue;\n        if (i == 5) break;\n        printf("%d ", i);\n    }\n    printf("\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't48', description: 'Outputs 1 2 4', expectedOutput: '1 2 4 \n' }
    ]
  },
  {
    id: 49,
    title: 'Step 49: [P] Skip Evens',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Print odd numbers from 1 to 7 using continue to skip evens.',
    content: `
### Filter Numbers using continue
Use \`continue\` to skip even numbers in a loop.

#### Task Instructions
1. Loop \`i\` from 1 to 7.
2. If \`i % 2 == 0\`, execute \`continue;\`.
3. Print remaining odd numbers on separate lines.

Expected output: \`1\\n3\\n5\\n7\\n\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Loop 1..7, use continue for even numbers\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 7; i++) {\n        if (i % 2 == 0) continue;\n        printf("%d\\n", i);\n    }\n    return 0;\n}`,
    hints: ['Check if (i % 2 == 0) continue;', 'Print odd numbers.'],
    testCases: [
      { id: 't49', description: 'Prints odd numbers 1 3 5 7', expectedOutput: '1\n3\n5\n7\n' }
    ]
  },
  {
    id: 50,
    title: 'Step 50: [T] Nested Loops',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Loops inside loops, 2D grids, matrix iteration, and complexity.',
    content: `
### Loops Inside Loops
A nested loop places a loop inside another loop body. The inner loop completes all its iterations for **every single step** of the outer loop.

\`\`\`c
#include <stdio.h>

int main() {
    for (int row = 1; row <= 2; row++) {
        for (int col = 1; col <= 3; col++) {
            printf("[%d,%d] ", row, col);
        }
        printf("\\n");
    }
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    for (int row = 1; row <= 2; row++) {\n        for (int col = 1; col <= 3; col++) {\n            printf("[%d,%d] ", row, col);\n        }\n        printf("\\n");\n    }\n    return 0;\n}`,
    testCases: [
      { id: 't50', description: 'Outputs 2x3 coordinate grid', expectedOutput: '[1,1] [1,2] [1,3] \n[2,1] [2,2] [2,3] \n' }
    ]
  },

  // ==========================================
  // MODULE 5: FUNCTIONS (Steps 51 - 60)
  // ==========================================
  {
    id: 51,
    title: 'Step 51: [P] Pyramid Pattern',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Print a right-angled star (*) pyramid using nested loops.',
    content: `
### Build a Star Pyramid Pattern
Use nested loops to print a 3-row right-angled triangle star pattern.

#### Expected Output
\`\`\`text
*
**
***
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Use outer loop row 1..3 and inner loop col 1..row\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= i; j++) {\n            printf("*");\n        }\n        printf("\\n");\n    }\n    return 0;\n}`,
    hints: ['Outer loop: for (int i = 1; i <= 3; i++)', 'Inner loop: for (int j = 1; j <= i; j++) printf("*");'],
    testCases: [
      { id: 't51', description: 'Prints 3-row star triangle', expectedOutput: '*\n**\n***\n' }
    ]
  },
  {
    id: 52,
    title: 'Step 52: [T] Why Functions?',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Reusability, modular decomposition, and readability in C software engineering.',
    content: `
### Modular Code with Functions
A function is a self-contained block of code designed to perform a specific task.

#### Core Benefits
- **DRY (Don't Repeat Yourself)**: Write logic once, call it thousands of times.
- **Maintainability**: Bugs are isolated inside specific function units.
- **Abstraction**: Callers only need to know what a function returns, not internal implementation mechanics.

\`\`\`c
#include <stdio.h>

// Function definition
int doubleValue(int x) {
    return x * 2;
}

int main() {
    printf("Double of 5: %d\\n", doubleValue(5));
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint doubleValue(int x) {\n    return x * 2;\n}\n\nint main() {\n    printf("Double of 5: %d\\n", doubleValue(5));\n    return 0;\n}`,
    testCases: [
      { id: 't52', description: 'Outputs Double of 5: 10', expectedOutput: 'Double of 5: 10\n' }
    ]
  },
  {
    id: 53,
    title: 'Step 53: [P] First Function',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Write a square(int n) function and call it from main().',
    content: `
### Write a Custom Mathematical Function
Write a function \`square(int n)\` that calculates and returns \`n * n\`.

#### Task Instructions
1. Define \`int square(int n) { return n * n; }\`.
2. In \`main()\`, call \`square(6)\`.
3. Print \`Square of 6: 36\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Define int square(int n)\n\nint main() {\n    // TODO: Call square(6) and print Square of 6: 36\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint square(int n) {\n    return n * n;\n}\n\nint main() {\n    printf("Square of 6: %d\\n", square(6));\n    return 0;\n}`,
    hints: ['Function signature: int square(int n)', 'Return n * n.'],
    testCases: [
      { id: 't53', description: 'Prints Square of 6: 36', expectedOutput: 'Square of 6: 36\n' }
    ]
  },
  {
    id: 54,
    title: 'Step 54: [T] Function Declaration vs Definition',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Prototypes above main() vs definitions below main().',
    content: `
### Function Prototypes vs Definitions
The C compiler parses code sequentially top-to-bottom. If \`main()\` calls a function defined further down, compilation fails unless a **Function Prototype (Declaration)** exists at the top.

- **Prototype (Header)**: \`int add(int a, int b);\`. Informs compiler of return type and parameter types.
- **Definition (Body)**: Full function code block placed below \`main()\`.

\`\`\`c
#include <stdio.h>

// 1. Prototype Declaration
int multiply(int a, int b);

int main() {
    printf("3 x 4 = %d\\n", multiply(3, 4));
    return 0;
}

// 2. Function Definition
int multiply(int a, int b) {
    return a * b;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint multiply(int a, int b);\n\nint main() {\n    printf("3 x 4 = %d\\n", multiply(3, 4));\n    return 0;\n}\n\nint multiply(int a, int b) {\n    return a * b;\n}`,
    testCases: [
      { id: 't54', description: 'Outputs 3 x 4 = 12', expectedOutput: '3 x 4 = 12\n' }
    ]
  },
  {
    id: 55,
    title: 'Step 55: [P] Prototype Practice',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Split a program into declaration (top) and definition (bottom).',
    content: `
### Practice Function Declarations
Organize code using prototypes at the top and definitions at the bottom.

#### Task Instructions
1. Place prototype \`int cube(int x);\` above \`main()\`.
2. Call \`cube(3)\` in \`main()\`.
3. Place definition \`int cube(int x) { return x * x * x; }\` below \`main()\`.
4. Print \`Cube of 3: 27\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Prototype for int cube(int x);\n\nint main() {\n    // TODO: Call cube(3) and print Cube of 3: 27\n    return 0;\n}\n\n// TODO: Define int cube(int x)`,
    solutionCode: `#include <stdio.h>\n\nint cube(int x);\n\nint main() {\n    printf("Cube of 3: %d\\n", cube(3));\n    return 0;\n}\n\nint cube(int x) {\n    return x * x * x;\n}`,
    hints: ['Prototype ends with a semicolon ; above main().', 'Definition contains the body below main().'],
    testCases: [
      { id: 't55', description: 'Prints Cube of 3: 27', expectedOutput: 'Cube of 3: 27\n' }
    ]
  },
  {
    id: 56,
    title: 'Step 56: [T] Parameters & Return Values',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Pass-by-value semantics in C function arguments.',
    content: `
### Pass-by-Value Mechanics
By default, C passes parameters by **value**. The called function receives a fresh **copy** of argument variables pushed onto its stack frame. Any changes made to parameters inside the function do NOT alter the caller's original variables!

\`\`\`c
#include <stdio.h>

void tryModify(int x) {
    x = 999; // Modifies local copy only!
}

int main() {
    int val = 10;
    tryModify(val);
    printf("Original val remains: %d\\n", val);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nvoid tryModify(int x) {\n    x = 999;\n}\n\nint main() {\n    int val = 10;\n    tryModify(val);\n    printf("Original val remains: %d\\n", val);\n    return 0;\n}`,
    testCases: [
      { id: 't56', description: 'Outputs Original val remains: 10', expectedOutput: 'Original val remains: 10\n' }
    ]
  },
  {
    id: 57,
    title: 'Step 57: [P] Multi-Param Function',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Write add(int a, int b) returning the sum of two integers.',
    content: `
### Multi-Parameter Function
Write a function taking two integer arguments and returning their sum.

#### Task Instructions
1. Write \`int add(int a, int b) { return a + b; }\`.
2. Call \`add(15, 25)\` in \`main()\`.
3. Print \`Sum: 40\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Define int add(int a, int b)\n\nint main() {\n    // TODO: Print Sum: 40\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    printf("Sum: %d\\n", add(15, 25));\n    return 0;\n}`,
    hints: ['Function takes two ints: int add(int a, int b)', 'Return a + b.'],
    testCases: [
      { id: 't57', description: 'Prints Sum: 40', expectedOutput: 'Sum: 40\n' }
    ]
  },
  {
    id: 58,
    title: 'Step 58: [T] Void Functions',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Functions with void return types that perform side-effect actions.',
    content: `
### Void Functions
When a function performs an action (like printing to screen or writing to a file) without computing a return value, use \`void\` as the return type.

\`\`\`c
#include <stdio.h>

void printHeader() {
    printf("====================\\n");
    printf(" C ACCELERATOR RUN \\n");
    printf("====================\\n");
}

int main() {
    printHeader();
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nvoid printHeader() {\n    printf("====================\\n");\n    printf(" C ACCELERATOR RUN \\n");\n    printf("====================\\n");\n}\n\nint main() {\n    printHeader();\n    return 0;\n}`,
    testCases: [
      { id: 't58', description: 'Outputs header block', expectedOutput: '====================\n C ACCELERATOR RUN \n====================\n' }
    ]
  },
  {
    id: 59,
    title: 'Step 59: [P] Print Function',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Write a void greet(const char name[]) function that prints greeting text.',
    content: `
### Write a Greeting Helper Function
Create a \`void\` function that takes a string name and prints a formatted greeting.

#### Task Instructions
1. Define \`void greet(const char name[]) { printf("Hello, %s!\\n", name); }\`.
2. Call \`greet("Alice")\` in \`main()\`.
3. Output: \`Hello, Alice!\\n\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Define void greet(const char name[])\n\nint main() {\n    // TODO: Call greet("Alice")\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nvoid greet(const char name[]) {\n    printf("Hello, %s!\\n", name);\n}\n\nint main() {\n    greet("Alice");\n    return 0;\n}`,
    hints: ['Signature: void greet(const char name[])', 'Use printf("Hello, %s!\\n", name);.'],
    testCases: [
      { id: 't59', description: 'Prints Hello, Alice!', expectedOutput: 'Hello, Alice!\n' }
    ]
  },
  {
    id: 60,
    title: 'Step 60: [T] Variable Scope',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Local vs global variables, block scope {}, and shadowing.',
    content: `
### Variable Scope & Lifetime
- **Local Variables**: Declared inside a function or block \`{}\`. Created on stack frame, destroyed when block exits.
- **Global Variables**: Declared outside all functions. Accessible across entire file, persistent throughout execution.
- **Shadowing**: A local variable with the same name as a global variable hides (shadows) the global variable inside its local scope.

\`\`\`c
#include <stdio.h>

int globalVar = 100; // Global scope

void checkScope() {
    int localVar = 50; // Local scope
    printf("Global: %d, Local: %d\\n", globalVar, localVar);
}

int main() {
    checkScope();
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint globalVar = 100;\n\nvoid checkScope() {\n    int localVar = 50;\n    printf("Global: %d, Local: %d\\n", globalVar, localVar);\n}\n\nint main() {\n    checkScope();\n    return 0;\n}`,
    testCases: [
      { id: 't60', description: 'Outputs scope variables', expectedOutput: 'Global: 100, Local: 50\n' }
    ]
  }
];
