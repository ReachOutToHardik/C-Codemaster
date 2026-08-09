import { Step } from '../types';

export const STEPS_PART_1: Step[] = [
  // ==========================================
  // MODULE 1: GETTING STARTED (Steps 1 - 10)
  // ==========================================
  {
    id: 1,
    title: 'Step 1: [T] What is C',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Why C exists, compiled vs interpreted languages, and where C powers the world today.',
    content: `
### What is C?
C was created in **1972 by Dennis Ritchie** at AT&T Bell Labs to build the Unix operating system. It is a compiled, low-level procedural language that sits directly above hardware memory.

#### Why C Powers Modern Systems
- **Compiled Efficiency**: Translates directly into machine bytecodes for maximum speed and tiny memory footprint.
- **Direct Memory Access**: Pointers allow direct interaction with RAM addresses and hardware registers.
- **The Foundation of Modern Software**: Linux, Windows, macOS kernels, Python CPython interpreter, database engines (PostgreSQL, SQLite), embedded microcontrollers, and game engines (Unreal) are written in C.

\`\`\`c
#include <stdio.h>

int main() {
    printf("C is the foundation of modern computing!\\n");
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    printf("C is the foundation of modern computing!\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't1', description: 'Prints foundation message', expectedOutput: 'C is the foundation of modern computing!\n' }
    ]
  },
  {
    id: 2,
    title: 'Step 2: [T] How Compilation Works',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Source Code -> Preprocessor -> Compiler -> Assembler -> Linker -> Binary.',
    content: `
### The 5 Stages of C Compilation
Unlike interpreted languages (like Python or JS) that execute line-by-line, C undergoes a multi-stage compilation pipeline:

1. **Source File (\`.c\`)**: Your human-readable code.
2. **Preprocessor (\`cpp\`)**: Expands \`#include\` headers, macro definitions (\`#define\`), and strips comments.
3. **Compiler (\`gcc / clang\`)**: Converts preprocessed C code into Assembly code (\`.s\`).
4. **Assembler (\`as\`)**: Translates Assembly code into machine-level Object code (\`.o\` / \`.obj\`).
5. **Linker (\`ld\`)**: Combines object files with standard C library binaries to produce the final executable (\`.out\` / \`.exe\`).

\`\`\`c
#include <stdio.h>

int main() {
    printf("Compilation pipeline complete!\\n");
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    printf("Compilation pipeline complete!\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't2', description: 'Outputs compilation complete message', expectedOutput: 'Compilation pipeline complete!\n' }
    ]
  },
  {
    id: 3,
    title: 'Step 3: [P] Hello World',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Write printf("Hello, World!\\n"); inside main() and run it.',
    content: `
### Your First Practical Program
Write your very first C program! Use the \`printf()\` function provided by \`<stdio.h>\` to print \`Hello, World!\` followed by a newline (\`\\n\`).

#### Task Instructions
1. Inside the \`main()\` function, call \`printf("Hello, World!\\n");\`.
2. Ensure every C statement ends with a semicolon \`;\`.
3. Press **RUN PROGRAM** to compile and execute!
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Write your printf statement here\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    return 0;\n}`,
    hints: ['Add printf("Hello, World!\\n"); inside main().', 'Do not forget the semicolon ; at the end of the line.'],
    testCases: [
      { id: 't3', description: 'Prints "Hello, World!"', expectedOutput: 'Hello, World!\n' }
    ]
  },
  {
    id: 4,
    title: 'Step 4: [T] Anatomy of a C Program',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Deconstruct #include, main(), curly braces {}, semicolons ;, and return 0.',
    content: `
### Dissecting the C Anatomy
Every standard C program adheres to a specific structure:

- \`#include <stdio.h>\`: Preprocessor directive that imports standard input/output functions like \`printf\` and \`scanf\`.
- \`int main()\`: Mandatory entry point function. Execution starts here.
- \`{ ... }\`: Block scope delimiting the function body.
- \`;\`: Semicolon terminating statements. C is not whitespace-sensitive.
- \`return 0;\`: Returns exit status \`0\` to the operating system shell, signaling clean termination.

\`\`\`c
#include <stdio.h>

int main() {
    printf("Headers, main(), braces, semicolons, return 0.\\n");
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    printf("Headers, main(), braces, semicolons, return 0.\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't4', description: 'Outputs anatomy explanation', expectedOutput: 'Headers, main(), braces, semicolons, return 0.\n' }
    ]
  },
  {
    id: 5,
    title: 'Step 5: [P] Break It on Purpose',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Learn to read compiler errors by fixing a intentionally broken program.',
    content: `
### Understanding Compiler Error Messages
Learning to read compiler diagnostics is a crucial debugging skill.

#### Task Instructions
1. Look at the starter code below—it is missing a semicolon \`;\` at the end of the \`printf\` line.
2. Click **RUN PROGRAM** to observe the exact compiler error message generated in the Terminal panel.
3. Fix the syntax error by restoring the missing semicolon and run it again to complete the exercise!
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    printf("Debugging is essential")\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    printf("Debugging is essential\\n");\n    return 0;\n}`,
    hints: ['Add a semicolon ; at the end of printf("Debugging is essential")', 'Add \\n inside the quote for a clean newline.'],
    testCases: [
      { id: 't5', description: 'Prints "Debugging is essential"', expectedOutput: 'Debugging is essential\n' }
    ]
  },
  {
    id: 6,
    title: 'Step 6: [T] Comments',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 4,
    summary: 'Single-line comments // vs multi-line comments /* */.',
    content: `
### Documenting Code with Comments
Comments are ignored by the preprocessor and compiler. They exist strictly for humans reading the code.

#### Two Types of Comments
- **Single-line comment**: Starts with \`//\` and continues until the end of the line.
- **Multi-line block comment**: Starts with \`/*\` and ends with \`*/\`. Can span multiple lines.

\`\`\`c
#include <stdio.h>

/* 
 * Multi-line header block
 * Author: C Mastery Student
 */
int main() {
    // Single-line note: Print greeting
    printf("Comments keep code readable!\\n");
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\n/* \n * Multi-line comment\n */\nint main() {\n    // Single-line comment\n    printf("Comments keep code readable!\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't6', description: 'Prints comments message', expectedOutput: 'Comments keep code readable!\n' }
    ]
  },
  {
    id: 7,
    title: 'Step 7: [P] Comment Practice',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Add comments explaining each line of a C program.',
    content: `
### Practice Writing Clean Code Comments
Document the starter program by adding informative comments for each line.

#### Task Instructions
1. Add a single-line comment above or next to \`#include <stdio.h>\` explaining header inclusion.
2. Add a comment above \`int main()\` identifying the main entry point.
3. Keep the output printing \`Documented C Program\\n\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    printf("Documented C Program\\n");\n    return 0;\n}`,
    solutionCode: `// Include standard input output header\n#include <stdio.h>\n\n// Main entry point function\nint main() {\n    // Print output to console\n    printf("Documented C Program\\n");\n    return 0; // Exit code 0 signals success\n}`,
    hints: ['Use // for single-line comments.', 'Comments do not affect program execution.'],
    testCases: [
      { id: 't7', description: 'Outputs Documented C Program', expectedOutput: 'Documented C Program\n' }
    ]
  },
  {
    id: 8,
    title: 'Step 8: [T] The main() Function & Exit Codes',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'What return 0 vs return 1 signals to the operating system shell.',
    content: `
### Exit Status Signals
In C, the return value of \`main()\` passes an exit status code back to the parent process (the operating system or terminal shell):

- **\`return 0;\`**: Signals successful execution (\`EXIT_SUCCESS\`).
- **\`return 1;\` (or non-zero)**: Signals an error condition (\`EXIT_FAILURE\`).

Command-line scripts and automated pipelines inspect this return code (e.g. \`echo $?\` in bash) to check if a program succeeded or crashed.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main() {
    printf("Program finished with return code 0.\\n");
    return 0; // Success signal
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    printf("Program finished with return code 0.\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't8', description: 'Outputs exit code explanation', expectedOutput: 'Program finished with return code 0.\n' }
    ]
  },
  {
    id: 9,
    title: 'Step 9: [P] Multiple Print Statements',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Print your name, age, and favorite programming language on 3 separate lines.',
    content: `
### Printing Multi-Line Console Output
Practice calling \`printf()\` multiple times or using newline characters (\`\\n\`) to format multi-line text output.

#### Task Instructions
Write a C program that prints 3 lines:
- Line 1: \`Name: Alex\`
- Line 2: \`Age: 22\`
- Line 3: \`Language: C\`

*(You can replace Alex / 22 with your own details, but keep the exact format and 3 lines!)*
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Print name, age, and language on 3 lines\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    printf("Name: Alex\\n");\n    printf("Age: 22\\n");\n    printf("Language: C\\n");\n    return 0;\n}`,
    hints: ['Use 3 separate printf statements or a single printf with three \\n newlines.', 'Make sure each line ends with \\n.'],
    testCases: [
      { id: 't9', description: 'Prints 3 lines of output', expectedOutput: 'Name: Alex\nAge: 22\nLanguage: C\n' }
    ]
  },
  {
    id: 10,
    title: 'Step 10: [T] Compiler Warnings vs Errors',
    module: 'Module 1: Getting Started',
    moduleId: 1,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Understanding errors (blocking) vs warnings (potential bugs) and clean compilation.',
    content: `
### Warnings vs Errors in GCC/Clang
- **Compiler Error**: Fatal syntax or semantic violation (e.g., missing semicolon, undefined symbol). The compiler halts and refuses to produce an executable binary.
- **Compiler Warning**: Valid C code syntactically, but suspicious logic (e.g. uninitialized variable, type mismatch, unused variables).

#### Professional C Practice
Always compile with warning flags enabled (\`-Wall -Wextra\`) and treat warnings as errors! Clean code builds with zero warnings and zero errors.

\`\`\`c
#include <stdio.h>

int main() {
    printf("Clean compilation with zero warnings and zero errors!\\n");
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    printf("Clean compilation with zero warnings and zero errors!\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't10', description: 'Outputs zero warnings message', expectedOutput: 'Clean compilation with zero warnings and zero errors!\n' }
    ]
  },

  // ==========================================
  // MODULE 2: VARIABLES & DATA TYPES (11 - 25)
  // ==========================================
  {
    id: 11,
    title: 'Step 11: [T] Variables & Memory',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'A variable as a labeled box in memory with a data type, name, and address.',
    content: `
### What Is a Variable in RAM?
A variable is a named container in computer RAM memory that holds data values.

#### 3 Properties of Every C Variable
1. **Name (Identifier)**: Human label used in code (e.g. \`score\`).
2. **Data Type**: Tells compiler how many bytes to allocate and how to interpret bits (e.g. \`int\`).
3. **Memory Address**: The physical hex location in RAM (e.g. \`0x7fff5fbff7ac\`).

\`\`\`c
#include <stdio.h>

int main() {
    int score = 95;
    printf("Score value: %d\\n", score);
    printf("Memory address of score: %p\\n", (void*)&score);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int score = 95;\n    printf("Score value: %d\\n", score);\n    printf("Memory address of score: %p\\n", (void*)&score);\n    return 0;\n}`,
    testCases: [
      { id: 't11', description: 'Prints score value', expectedOutput: 'Score value: 95\n' }
    ]
  },
  {
    id: 12,
    title: 'Step 12: [P] Declare Variables',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Declare an int, float, and char, then print them with printf.',
    content: `
### Declaring and Printing Primitives
In C, you must declare a variable's type before using it.

#### Task Instructions
1. Declare an integer \`int age = 25;\`.
2. Declare a floating-point \`float gpa = 3.8;\`.
3. Declare a character \`char grade = 'A';\`.
4. Print all three variables on 3 separate lines using format specifiers \`%d\`, \`%.1f\`, and \`%c\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Declare age, gpa, and grade\n    \n    // TODO: Print them with printf\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int age = 25;\n    float gpa = 3.8;\n    char grade = 'A';\n    \n    printf("Age: %d\\n", age);\n    printf("GPA: %.1f\\n", gpa);\n    printf("Grade: %c\\n", grade);\n    return 0;\n}`,
    hints: ['Use %d for int, %.1f for float, %c for char.', 'Character literals must use single quotes like \'A\'.'],
    testCases: [
      { id: 't12', description: 'Prints age, gpa, grade', expectedOutput: 'Age: 25\nGPA: 3.8\nGrade: A\n' }
    ]
  },
  {
    id: 13,
    title: 'Step 13: [T] Primitive Data Types',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'int, float, double, char, _Bool, and typical byte sizes.',
    content: `
### The Core Primitive Types in C
C provides foundational built-in data types:

| Data Type | Typical Size | Value Range / Description | Format Specifier |
| :--- | :--- | :--- | :--- |
| \`char\` | 1 byte (8 bits) | ASCII character or small integer (-128 to 127) | \`%c\` / \`%d\` |
| \`int\` | 4 bytes (32 bits) | Signed integers (-2,147,483,648 to 2,147,483,647) | \`%d\` |
| \`float\` | 4 bytes (32 bits) | Single-precision decimal (~6 decimal digits) | \`%f\` |
| \`double\` | 8 bytes (64 bits) | Double-precision decimal (~15 decimal digits) | \`%lf\` |
| \`_Bool\` | 1 byte | \`0\` (false) or \`1\` (true) (C99 standard) | \`%d\` |

\`\`\`c
#include <stdio.h>
#include <stdbool.h>

int main() {
    int x = 42;
    double pi = 3.14159265;
    bool isValid = true;
    printf("x = %d, pi = %.8lf, isValid = %d\\n", x, pi, isValid);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n#include <stdbool.h>\n\nint main() {\n    int x = 42;\n    double pi = 3.14159265;\n    bool isValid = true;\n    printf("x = %d, pi = %.8lf, isValid = %d\\n", x, pi, isValid);\n    return 0;\n}`,
    testCases: [
      { id: 't13', description: 'Outputs primitive types', expectedOutput: 'x = 42, pi = 3.14159265, isValid = 1\n' }
    ]
  },
  {
    id: 14,
    title: 'Step 14: [P] Use sizeof()',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Print the memory size of each data type on this system using sizeof().',
    content: `
### The sizeof Operator
The compile-time operator \`sizeof(type)\` returns the memory size in bytes allocated for a data type or variable.

#### Task Instructions
Write a program that uses \`sizeof()\` to print the sizes of \`char\`, \`int\`, \`float\`, and \`double\` in bytes.

Expected format:
\`\`\`text
Size of char: 1 byte
Size of int: 4 bytes
Size of float: 4 bytes
Size of double: 8 bytes
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Use sizeof() to print bytes for char, int, float, double\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    printf("Size of char: %lu byte\\n", sizeof(char));\n    printf("Size of int: %lu bytes\\n", sizeof(int));\n    printf("Size of float: %lu bytes\\n", sizeof(float));\n    printf("Size of double: %lu bytes\\n", sizeof(double));\n    return 0;\n}`,
    hints: ['sizeof returns a size_t, which can be printed with %lu or %zu.', 'Use sizeof(char), sizeof(int), sizeof(float), sizeof(double).'],
    testCases: [
      { id: 't14', description: 'Prints sizeof each type', expectedOutput: 'Size of char: 1 byte\nSize of int: 4 bytes\nSize of float: 4 bytes\nSize of double: 8 bytes\n' }
    ]
  },
  {
    id: 15,
    title: 'Step 15: [T] Format Specifiers',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Matching %d, %f, %c, %s, %p, %ld specifiers to data types.',
    content: `
### Master Format Specifiers
Format specifiers tell \`printf\` and \`scanf\` how to interpret and format raw byte data in memory.

- **\`%d\` / \`%i\`**: Signed 32-bit integer.
- **\`%u\`**: Unsigned integer.
- **\`%ld\`**: Long signed integer.
- **\`%f\`**: Float decimal.
- **\`%.2f\`**: Float rounded to 2 decimal places.
- **\`%c\`**: Single ASCII character.
- **\`%s\`**: Null-terminated string.
- **\`%p\`**: Pointer memory address in hexadecimal.

\`\`\`c
#include <stdio.h>

int main() {
    int num = 100;
    float price = 19.99;
    char code = 'C';
    printf("Item %c: %d items at $%.2f\\n", code, num, price);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int num = 100;\n    float price = 19.99;\n    char code = 'C';\n    printf("Item %c: %d items at $%.2f\\n", code, num, price);\n    return 0;\n}`,
    testCases: [
      { id: 't15', description: 'Outputs formatted string', expectedOutput: 'Item C: 100 items at $19.99\n' }
    ]
  },
  {
    id: 16,
    title: 'Step 16: [P] Format Specifier Mismatch',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Deliberately mismatch format specifiers, observe garbage output, and fix it.',
    content: `
### What Happens During Specifier Mismatches?
When format specifiers don't match the variable type, \`printf\` reads incorrect bit sequences from stack memory, resulting in garbage values or zeros.

#### Task Instructions
1. Look at the code below: \`int count = 42;\` is printed with \`%f\`, and \`float val = 3.14;\` is printed with \`%d\`.
2. Run the program to observe garbage values.
3. Fix the specifiers (\`%d\` for count, \`%.2f\` for val) and re-run!
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int count = 42;\n    float val = 3.14;\n    \n    // Broken mismatch\n    printf("Count: %f, Val: %d\\n", count, val);\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int count = 42;\n    float val = 3.14;\n    \n    // Correct matching specifiers\n    printf("Count: %d, Val: %.2f\\n", count, val);\n    return 0;\n}`,
    hints: ['Replace %f with %d for count.', 'Replace %d with %.2f for val.'],
    testCases: [
      { id: 't16', description: 'Prints correct matched values', expectedOutput: 'Count: 42, Val: 3.14\n' }
    ]
  },
  {
    id: 17,
    title: 'Step 17: [T] Integer Overflow',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'What happens when a value exceeds its type range and wraps around in binary.',
    content: `
### What Is Binary Overflow?
Every integer type has a fixed number of bits. When an arithmetic operation produces a number larger than the maximum value that bits can represent, the binary digits "wrap around" (like an automobile odometer resetting from 999,999 to 000,000).

- **\`unsigned char\`**: Range 0 to 255 (8 bits). 255 + 1 = 0.
- **\`signed char\`**: Range -128 to 127. 127 + 1 = -128 (Undefined Behavior in standard C!).

\`\`\`c
#include <stdio.h>

int main() {
    unsigned char x = 255;
    printf("Before increment: %u\\n", x);
    x = x + 1;
    printf("After increment (overflow wrap): %u\\n", x);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    unsigned char x = 255;\n    printf("Before increment: %u\\n", x);\n    x = x + 1;\n    printf("After increment (overflow wrap): %u\\n", x);\n    return 0;\n}`,
    testCases: [
      { id: 't17', description: 'Outputs overflow wrap', expectedOutput: 'Before increment: 255\nAfter increment (overflow wrap): 0\n' }
    ]
  },
  {
    id: 18,
    title: 'Step 18: [P] Overflow Demo',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Increment an unsigned char past 255 and watch it wrap around to 0.',
    content: `
### Hands-on Binary Wrap Experiment
Experience binary overflow in action!

#### Task Instructions
1. Declare an \`unsigned char val = 250;\`.
2. Add \`10\` to \`val\`.
3. Print the resulting value of \`val\` using \`%u\`.

Because \`unsigned char\` max is 255, \`(250 + 10) % 256 = 4\`!
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Declare unsigned char val = 250;\n    // TODO: Add 10 to val;\n    // TODO: Print val with %u\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    unsigned char val = 250;\n    val = val + 10;\n    printf("Wrapped value: %u\\n", val);\n    return 0;\n}`,
    hints: ['unsigned char holds 0..255.', '250 + 10 wraps past 255 to 4.'],
    testCases: [
      { id: 't18', description: 'Prints Wrapped value: 4', expectedOutput: 'Wrapped value: 4\n' }
    ]
  },
  {
    id: 19,
    title: 'Step 19: [T] const Keyword',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Declaring unmodifiable read-only variables with const.',
    content: `
### Immutable Variables with const
The \`const\` type qualifier tells the compiler that a variable's value is **read-only** after initialization.

#### Benefits of const
- **Prevents Bugs**: Prevents unintended modification of fixed configurations (e.g. \`MAX_CONNECTIONS = 100\`).
- **Compiler Optimization**: Allows compiler to optimize variable reads in CPU registers.

\`\`\`c
#include <stdio.h>

int main() {
    const double PI = 3.14159;
    const int MAX_LEVEL = 10;
    printf("PI = %.5f, Max Level = %d\\n", PI, MAX_LEVEL);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    const double PI = 3.14159;\n    const int MAX_LEVEL = 10;\n    printf("PI = %.5f, Max Level = %d\\n", PI, MAX_LEVEL);\n    return 0;\n}`,
    testCases: [
      { id: 't19', description: 'Outputs const variables', expectedOutput: 'PI = 3.14159, Max Level = 10\n' }
    ]
  },
  {
    id: 20,
    title: 'Step 20: [P] Const Practice',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Declare a const int and try to change it (observe the error), then fix it.',
    content: `
### Practice Read-Only Const Guarantees
Declare a const variable and test compiler protection against mutation.

#### Task Instructions
1. Declare \`const int SPEED_LIMIT = 60;\`.
2. Print \`Speed Limit: 60 mph\` using \`printf("Speed Limit: %d mph\\n", SPEED_LIMIT);\`.
3. Do not attempt to assign a new value to \`SPEED_LIMIT\` so it compiles cleanly!
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Declare const int SPEED_LIMIT = 60;\n    // TODO: Print Speed Limit: 60 mph\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    const int SPEED_LIMIT = 60;\n    printf("Speed Limit: %d mph\\n", SPEED_LIMIT);\n    return 0;\n}`,
    hints: ['Declare with const int SPEED_LIMIT = 60;', 'Print using %d.'],
    testCases: [
      { id: 't20', description: 'Prints Speed Limit: 60 mph', expectedOutput: 'Speed Limit: 60 mph\n' }
    ]
  }
];
