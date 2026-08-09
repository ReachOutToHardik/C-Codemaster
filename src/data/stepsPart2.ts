import { Step } from '../types';

export const STEPS_PART_2: Step[] = [
  // ==========================================
  // MODULE 2 (PART B): Steps 21 - 25
  // ==========================================
  {
    id: 21,
    title: 'Step 21: [T] Naming Rules & Conventions',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Valid C identifiers, case sensitivity, and snake_case naming conventions.',
    content: `
### Rules for Valid Identifiers in C
Variable names (identifiers) must follow strict C language rules:

- **Allowed Characters**: Letters (\`a-z\`, \`A-Z\`), digits (\`0-9\`), and underscore (\`_\`).
- **First Character**: Must be a letter or underscore. Cannot start with a digit! (e.g. \`1stNum\` is invalid).
- **Reserved Keywords**: Cannot use C reserved words like \`int\`, \`return\`, \`const\`, \`if\`, \`for\`.
- **Case Sensitive**: \`totalScore\` and \`totalscore\` are two completely different variables in C memory!
- **Industry Convention**: C programmers use \`snake_case\` for variables (\`user_age\`, \`max_count\`).

\`\`\`c
#include <stdio.h>

int main() {
    int total_score = 100;
    int _counter = 1;
    printf("Valid C identifiers: %d, %d\\n", total_score, _counter);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int total_score = 100;\n    int _counter = 1;\n    printf("Valid C identifiers: %d, %d\\n", total_score, _counter);\n    return 0;\n}`,
    testCases: [
      { id: 't21', description: 'Outputs valid identifiers', expectedOutput: 'Valid C identifiers: 100, 1\n' }
    ]
  },
  {
    id: 22,
    title: 'Step 22: [P] Rename Practice',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Fix a program full of badly-named and invalid C variable identifiers.',
    content: `
### Fix Invalid Variable Identifiers
The starter code contains invalid C variable names that cause compilation errors.

#### Task Instructions
1. Look at the invalid variable names below: \`1st_number\`, \`user-score\`, and \`float\`.
2. Rename them using valid \`snake_case\` C identifiers: \`first_number\`, \`user_score\`, and \`my_float\`.
3. Print all 3 variables to verify successful compilation!
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // Fix these broken names!\n    int first_number = 10;\n    int user_score = 95;\n    float my_float = 4.5;\n    \n    printf("%d %d %.1f\\n", first_number, user_score, my_float);\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int first_number = 10;\n    int user_score = 95;\n    float my_float = 4.5;\n    \n    printf("%d %d %.1f\\n", first_number, user_score, my_float);\n    return 0;\n}`,
    hints: ['Variable names cannot start with numbers or contain hyphens.', 'Keywords like float cannot be used as variable names.'],
    testCases: [
      { id: 't22', description: 'Outputs cleaned variable values', expectedOutput: '10 95 4.5\n' }
    ]
  },
  {
    id: 23,
    title: 'Step 23: [T] Type Casting',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Implicit type promotion vs explicit type casting (type)val.',
    content: `
### Type Conversion in C
When operating on different data types, C converts types automatically or manually:

1. **Implicit Casting (Automatic)**: C automatically promotes smaller types to larger types without losing precision (e.g. \`int\` + \`double\` -> \`double\`).
2. **Explicit Casting (Manual)**: You manually force a conversion using \`(type_name) expression\`.

#### Integer Division Trap
In C, dividing two integers yields an integer (truncating decimals!).
- \`7 / 2\` evaluates to \`3\`!
- \`(float)7 / 2\` forces floating-point division, evaluating to \`3.5\`!

\`\`\`c
#include <stdio.h>

int main() {
    int a = 7, b = 2;
    printf("Integer division: %d\\n", a / b);
    printf("Casted float division: %.1f\\n", (float)a / b);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int a = 7, b = 2;\n    printf("Integer division: %d\\n", a / b);\n    printf("Casted float division: %.1f\\n", (float)a / b);\n    return 0;\n}`,
    testCases: [
      { id: 't23', description: 'Outputs casted float division', expectedOutput: 'Integer division: 3\nCasted float division: 3.5\n' }
    ]
  },
  {
    id: 24,
    title: 'Step 24: [P] Cast Practice',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Divide two ints and cast to float to get a decimal result.',
    content: `
### Explicit Type Casting Exercise
Calculate the exact average of three integer test scores.

#### Task Instructions
1. Declare \`int total = 29, count = 4;\`.
2. Calculate the exact average as a float using explicit casting: \`float avg = (float)total / count;\`.
3. Print \`Average: 7.25\` formatted to 2 decimal places (\`%.2f\`).
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int total = 29;\n    int count = 4;\n    \n    // TODO: Calculate float average using explicit cast (float)total / count\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int total = 29;\n    int count = 4;\n    float avg = (float)total / count;\n    \n    printf("Average: %.2f\\n", avg);\n    return 0;\n}`,
    hints: ['Use (float)total / count to prevent integer truncation.', 'Print with %.2f.'],
    testCases: [
      { id: 't24', description: 'Prints Average: 7.25', expectedOutput: 'Average: 7.25\n' }
    ]
  },
  {
    id: 25,
    title: 'Step 25: [T] #define and Constants',
    module: 'Module 2: Variables & Data Types',
    moduleId: 2,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Preprocessor macros (#define) vs const variables in C.',
    content: `
### Preprocessor Macros (#define) vs const
C provides two ways to declare constant values:

1. **Preprocessor Macro**: \`#define MAX_USERS 100\`
   - Evaluated by the preprocessor before compilation. Direct text search-and-replace. No memory is allocated and no type checking exists.
2. **Const Variable**: \`const int max_users = 100;\`
   - Real memory allocation with strict C type checking.

\`\`\`c
#include <stdio.h>

#define APP_NAME "C Accelerator"
#define MAX_ITEMS 50

int main() {
    printf("App: %s, Max Items: %d\\n", APP_NAME, MAX_ITEMS);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\n#define APP_NAME "C Accelerator"\n#define MAX_ITEMS 50\n\nint main() {\n    printf("App: %s, Max Items: %d\\n", APP_NAME, MAX_ITEMS);\n    return 0;\n}`,
    testCases: [
      { id: 't25', description: 'Outputs macro values', expectedOutput: 'App: C Accelerator, Max Items: 50\n' }
    ]
  },

  // ==========================================
  // MODULE 3: OPERATORS & EXPRESSIONS (26 - 35)
  // ==========================================
  {
    id: 26,
    title: 'Step 26: [T] Arithmetic Operators',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: '+ - * / %, and the integer division gotcha.',
    content: `
### C Arithmetic Operators
C supports 5 binary arithmetic operators:

- \`+\` Addition
- \`-\` Subtraction
- \`*\` Multiplication
- \`/\` Division
- \`%\` Modulus (Remainder of integer division, e.g. \`10 % 3 = 1\`). Note: \`%\` only works on integer types!

\`\`\`c
#include <stdio.h>

int main() {
    int x = 14, y = 4;
    printf("x + y = %d\\n", x + y);
    printf("x - y = %d\\n", x - y);
    printf("x * y = %d\\n", x * y);
    printf("x / y = %d\\n", x / y);
    printf("x %% y = %d\\n", x % y);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int x = 14, y = 4;\n    printf("x + y = %d\\n", x + y);\n    printf("x - y = %d\\n", x - y);\n    printf("x * y = %d\\n", x * y);\n    printf("x / y = %d\\n", x / y);\n    printf("x %% y = %d\\n", x % y);\n    return 0;\n}`,
    testCases: [
      { id: 't26', description: 'Outputs arithmetic results', expectedOutput: 'x + y = 18\nx - y = 10\nx * y = 56\nx / y = 3\nx % y = 2\n' }
    ]
  },
  {
    id: 27,
    title: 'Step 27: [P] Mini Calculator',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Take two hardcoded numbers and print all arithmetic results.',
    content: `
### Build a Hardcoded Mini Calculator
Practice applying arithmetic operators.

#### Task Instructions
1. Declare two integers: \`int a = 20, b = 6;\`.
2. Print the following 5 lines:
   - \`Sum: 26\`
   - \`Diff: 14\`
   - \`Prod: 120\`
   - \`Quot: 3\`
   - \`Rem: 2\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int a = 20, b = 6;\n    // TODO: Print Sum, Diff, Prod, Quot, Rem\n    \n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int a = 20, b = 6;\n    printf("Sum: %d\\n", a + b);\n    printf("Diff: %d\\n", a - b);\n    printf("Prod: %d\\n", a * b);\n    printf("Quot: %d\\n", a / b);\n    printf("Rem: %d\\n", a % b);\n    return 0;\n}`,
    hints: ['Use + - * / % operators.', 'Remember Rem is a % b.'],
    testCases: [
      { id: 't27', description: 'Prints calculator results', expectedOutput: 'Sum: 26\nDiff: 14\nProd: 120\nQuot: 3\nRem: 2\n' }
    ]
  },
  {
    id: 28,
    title: 'Step 28: [T] Relational & Logical Operators',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Relational (==, !=, <, >) and Logical (&&, ||, !) operators in C.',
    content: `
### Boolean Truth Values in C
In standard C, boolean truth is represented numerically:
- **\`0\`**: False
- **Non-zero (\`1\`)**: True

#### Relational Operators
\`==\` (equal to), \`!=\` (not equal), \`<\`, \`>\`, \`<=\`, \`>=\`.

#### Logical Operators
- **\`&&\` (Logical AND)**: True only if BOTH operands are non-zero.
- **\`||\` (Logical OR)**: True if AT LEAST ONE operand is non-zero.
- **\`!\` (Logical NOT)**: Inverts truth value (\`!1 = 0\`, \`!0 = 1\`).

\`\`\`c
#include <stdio.h>

int main() {
    int age = 22, hasLicense = 1;
    int canDrive = (age >= 18) && hasLicense;
    printf("Can Drive (1=True, 0=False): %d\\n", canDrive);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int age = 22, hasLicense = 1;\n    int canDrive = (age >= 18) && hasLicense;\n    printf("Can Drive (1=True, 0=False): %d\\n", canDrive);\n    return 0;\n}`,
    testCases: [
      { id: 't28', description: 'Outputs boolean check', expectedOutput: 'Can Drive (1=True, 0=False): 1\n' }
    ]
  },
  {
    id: 29,
    title: 'Step 29: [P] Boolean Practice',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Write logical expressions evaluating to true/false and print them.',
    content: `
### Boolean Logic Expressions
Evaluate truth expressions directly.

#### Task Instructions
1. Declare \`int score = 85, attendance = 90;\`.
2. Compute \`int isPassed = (score >= 50) && (attendance >= 75);\`.
3. Compute \`int isHonorStudent = (score >= 90) || (attendance >= 95);\`.
4. Print:
   \`\`\`text
   Passed: 1
   Honor: 0
   \`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int score = 85, attendance = 90;\n    // TODO: Calculate isPassed and isHonorStudent\n    // TODO: Print Passed: 1 and Honor: 0\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int score = 85, attendance = 90;\n    int isPassed = (score >= 50) && (attendance >= 75);\n    int isHonorStudent = (score >= 90) || (attendance >= 95);\n    \n    printf("Passed: %d\\n", isPassed);\n    printf("Honor: %d\\n", isHonorStudent);\n    return 0;\n}`,
    hints: ['Use && for AND, || for OR.', 'Print integers with %d.'],
    testCases: [
      { id: 't29', description: 'Prints Passed: 1 and Honor: 0', expectedOutput: 'Passed: 1\nHonor: 0\n' }
    ]
  },
  {
    id: 30,
    title: 'Step 30: [T] Assignment Operators',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: '= += -= *= /= %= shorthand assignment operators.',
    content: `
### Compound Assignment Shorthands
Compound assignment operators combine an arithmetic operation with an assignment in a single, concise statement:

| Shorthand | Equivalent Long Form | Description |
| :--- | :--- | :--- |
| \`x += 5\` | \`x = x + 5\` | Add 5 to x |
| \`x -= 3\` | \`x = x - 3\` | Subtract 3 from x |
| \`x *= 2\` | \`x = x * 2\` | Multiply x by 2 |
| \`x /= 4\` | \`x = x / 4\` | Divide x by 4 |
| \`x %= 3\` | \`x = x % 3\` | Set x to remainder modulo 3 |

\`\`\`c
#include <stdio.h>

int main() {
    int balance = 100;
    balance += 50;  // 150
    balance -= 20;  // 130
    balance *= 2;   // 260
    printf("Final Balance: %d\\n", balance);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int balance = 100;\n    balance += 50;\n    balance -= 20;\n    balance *= 2;\n    printf("Final Balance: %d\\n", balance);\n    return 0;\n}`,
    testCases: [
      { id: 't30', description: 'Outputs final balance', expectedOutput: 'Final Balance: 260\n' }
    ]
  },
  {
    id: 31,
    title: 'Step 31: [P] Shorthand Practice',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Rewrite x = x + 5 as x += 5 and test compound operations.',
    content: `
### Practice Compound Assignments
Refactor standard arithmetic assignments into shorthand syntax.

#### Task Instructions
1. Start with \`int points = 10;\`.
2. Use \`+= 15\` to add 15.
3. Use \`*= 3\` to multiply by 3.
4. Use \`%= 7\` to take modulo 7.
5. Print \`Final Points: 5\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int points = 10;\n    // TODO: Apply += 15, *= 3, %= 7\n    \n    // TODO: Print Final Points: %d\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int points = 10;\n    points += 15;\n    points *= 3;\n    points %= 7;\n    printf("Final Points: %d\\n", points);\n    return 0;\n}`,
    hints: ['10 + 15 = 25', '25 * 3 = 75', '75 % 7 = 5.'],
    testCases: [
      { id: 't31', description: 'Prints Final Points: 5', expectedOutput: 'Final Points: 5\n' }
    ]
  },
  {
    id: 32,
    title: 'Step 32: [T] Increment/Decrement & Precedence',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: '++x (pre) vs x++ (post) and operator precedence table.',
    content: `
### Pre-Increment (++x) vs Post-Increment (x++)
- **Pre-increment (\`++x\` / \`--x\`)**: Increments the variable FIRST, then returns the updated value to the expression.
- **Post-increment (\`x++\` / \`x--\`)**: Returns the ORIGINAL variable value to the expression FIRST, then increments the variable afterwards.

#### Operator Precedence Hierarchy (Top to Bottom)
1. Parentheses \`()\`, Array brackets \`[]\`
2. Unary \`!\`, \`++\`, \`--\`, \`sizeof\`, \`-\`
3. Arithmetic \`*\`, \`/\`, \`%\` then \`+\`, \`-\`
4. Relational \`<\`, \`>\`, \`<=\`, \`>=\` then \`==\`, \`!=\`
5. Logical \`&&\` then \`||\`
6. Assignment \`=\`, \`+=\`, \`*=\`

\`\`\`c
#include <stdio.h>

int main() {
    int a = 5, b = 5;
    int res1 = ++a; // a becomes 6, res1 is 6
    int res2 = b++; // res2 gets 5, b becomes 6
    printf("res1 (pre): %d, res2 (post): %d\\n", res1, res2);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int a = 5, b = 5;\n    int res1 = ++a;\n    int res2 = b++;\n    printf("res1 (pre): %d, res2 (post): %d\\n", res1, res2);\n    return 0;\n}`,
    testCases: [
      { id: 't32', description: 'Outputs pre vs post increment', expectedOutput: 'res1 (pre): 6, res2 (post): 5\n' }
    ]
  },
  {
    id: 33,
    title: 'Step 33: [P] Precedence Puzzle',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Predict the output of a precedence expression, then write and run it.',
    content: `
### Test Operator Precedence Logic
Predict and execute the output of mixed operator expressions.

#### Task Instructions
Given variables \`int x = 10, y = 3, z = 2;\`:
1. Calculate \`int result = x + y * z - (x / z);\`.
2. Step-by-step:
   - \`y * z\` = \`6\`
   - \`x / z\` = \`5\`
   - \`10 + 6 - 5\` = \`11\`
3. Print \`Result: 11\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int x = 10, y = 3, z = 2;\n    // TODO: Compute result and print Result: 11\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int x = 10, y = 3, z = 2;\n    int result = x + y * z - (x / z);\n    printf("Result: %d\\n", result);\n    return 0;\n}`,
    hints: ['Multiplication and parentheses take precedence over addition/subtraction.'],
    testCases: [
      { id: 't33', description: 'Prints Result: 11', expectedOutput: 'Result: 11\n' }
    ]
  },
  {
    id: 34,
    title: 'Step 34: [T] Bitwise Operators',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: '& | ^ ~ << >> bitwise manipulation operators for system programming.',
    content: `
### Bitwise Operations in C
Bitwise operators manipulate raw binary 0s and 1s inside integer memory representation:

- **\`&\` (Bitwise AND)**: 1 if both corresponding bits are 1.
- **\`|\` (Bitwise OR)**: 1 if either bit is 1.
- **\`^\` (Bitwise XOR)**: 1 if bits differ.
- **\`~\` (Bitwise NOT)**: Inverts all bits.
- **\`<<\` (Shift Left)**: Shifts bits left (multiplies by 2 per shift).
- **\`>>\` (Shift Right)**: Shifts bits right (divides by 2 per shift).

\`\`\`c
#include <stdio.h>

int main() {
    int a = 5;  // 0101 in binary
    int b = 3;  // 0011 in binary
    printf("a & b = %d\\n", a & b);   // 0001 (1)
    printf("a | b = %d\\n", a | b);   // 0111 (7)
    printf("a << 1 = %d\\n", a << 1); // 1010 (10)
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int a = 5, b = 3;\n    printf("a & b = %d\\n", a & b);\n    printf("a | b = %d\\n", a | b);\n    printf("a << 1 = %d\\n", a << 1);\n    return 0;\n}`,
    testCases: [
      { id: 't34', description: 'Outputs bitwise operations', expectedOutput: 'a & b = 1\na | b = 7\na << 1 = 10\n' }
    ]
  },
  {
    id: 35,
    title: 'Step 35: [P] Bit Tricks',
    module: 'Module 3: Operators & Expressions',
    moduleId: 3,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Use << to compute powers of 2, and & 1 to check even/odd numbers.',
    content: `
### Fast Bit Manipulation Tricks
In high-performance systems, bit manipulation is faster than arithmetic division or powers.

#### Task Instructions
1. Calculate \`2^4\` using left shift: \`int pow2 = 1 << 4;\` (Result: 16).
2. Check if \`15\` is odd using bitwise AND: \`int isOdd = 15 & 1;\` (Result: 1).
3. Print:
   \`\`\`text
   2^4: 16
   15 is odd: 1
   \`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: Calculate 1 << 4\n    // TODO: Calculate 15 & 1\n    // TODO: Print formatted output\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int pow2 = 1 << 4;\n    int isOdd = 15 & 1;\n    printf("2^4: %d\\n", pow2);\n    printf("15 is odd: %d\\n", isOdd);\n    return 0;\n}`,
    hints: ['1 << 4 shifts bit 1 left four times (16).', 'num & 1 checks the lowest bit (1 for odd, 0 for even).'],
    testCases: [
      { id: 't35', description: 'Prints bit tricks output', expectedOutput: '2^4: 16\n15 is odd: 1\n' }
    ]
  },

  // ==========================================
  // MODULE 4 (PART A): Steps 36 - 40
  // ==========================================
  {
    id: 36,
    title: 'Step 36: [T] if / else if / else',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Decision-making logic branch structures in C.',
    content: `
### Conditional Branching
\`if\`, \`else if\`, and \`else\` allow programs to execute different code blocks based on conditional boolean checks.

\`\`\`c
if (condition1) {
    // Code if condition1 is non-zero (true)
} else if (condition2) {
    // Code if condition1 is false AND condition2 is true
} else {
    // Code if all preceding conditions were false
}
\`\`\`

\`\`\`c
#include <stdio.h>

int main() {
    int temperature = 28;
    if (temperature > 30) {
        printf("Hot day\\n");
    } else if (temperature >= 20) {
        printf("Pleasant day\\n");
    } else {
        printf("Cold day\\n");
    }
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int temperature = 28;\n    if (temperature > 30) {\n        printf("Hot day\\n");\n    } else if (temperature >= 20) {\n        printf("Pleasant day\\n");\n    } else {\n        printf("Cold day\\n");\n    }\n    return 0;\n}`,
    testCases: [
      { id: 't36', description: 'Outputs Pleasant day', expectedOutput: 'Pleasant day\n' }
    ]
  },
  {
    id: 37,
    title: 'Step 37: [P] Grade Checker',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Given a test score, print letter grade using if-else chains.',
    content: `
### Build a Grade Checker
Classify numerical test scores into letter grades using if-else chains.

#### Grading Scale Rules
- Score >= 90: \`Grade: A\`
- Score >= 80: \`Grade: B\`
- Score >= 70: \`Grade: C\`
- Score < 70: \`Grade: F\`

#### Task Instructions
Given \`int score = 85;\`, write an if-else chain to print \`Grade: B\\n\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int score = 85;\n    // TODO: Write if-else chain for Grade: B\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int score = 85;\n    if (score >= 90) {\n        printf("Grade: A\\n");\n    } else if (score >= 80) {\n        printf("Grade: B\\n");\n    } else if (score >= 70) {\n        printf("Grade: C\\n");\n    } else {\n        printf("Grade: F\\n");\n    }\n    return 0;\n}`,
    hints: ['Check score >= 90 first, then >= 80, then >= 70.', 'For score = 85, it hits the score >= 80 branch.'],
    testCases: [
      { id: 't37', description: 'Prints Grade: B', expectedOutput: 'Grade: B\n' }
    ]
  },
  {
    id: 38,
    title: 'Step 38: [T] The Ternary Operator',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'condition ? expr1 : expr2 as compact inline decision making.',
    content: `
### The Conditional Ternary Operator (?:)
The ternary operator is C's only 3-operand operator. It serves as a shorthand for a simple \`if-else\` statement returning a value:

\`\`\`c
variable = (condition) ? value_if_true : value_if_false;
\`\`\`

#### Example
\`\`\`c
#include <stdio.h>

int main() {
    int score = 75;
    const char *status = (score >= 60) ? "Pass" : "Fail";
    printf("Status: %s\\n", status);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int score = 75;\n    const char *status = (score >= 60) ? "Pass" : "Fail";\n    printf("Status: %s\\n", status);\n    return 0;\n}`,
    testCases: [
      { id: 't38', description: 'Outputs Status: Pass', expectedOutput: 'Status: Pass\n' }
    ]
  },
  {
    id: 39,
    title: 'Step 39: [P] Ternary Practice',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Find max of two numbers using a ternary operator.',
    content: `
### Max of Two Numbers via Ternary
Write a single-line ternary expression to pick the maximum of two numbers.

#### Task Instructions
1. Declare \`int a = 45, b = 82;\`.
2. Compute \`int max = (a > b) ? a : b;\`.
3. Print \`Maximum: 82\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int a = 45, b = 82;\n    // TODO: Find max with ternary and print Maximum: %d\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int a = 45, b = 82;\n    int max = (a > b) ? a : b;\n    printf("Maximum: %d\\n", max);\n    return 0;\n}`,
    hints: ['Use (a > b) ? a : b to evaluate max.', 'Print with Maximum: %d.'],
    testCases: [
      { id: 't39', description: 'Prints Maximum: 82', expectedOutput: 'Maximum: 82\n' }
    ]
  },
  {
    id: 40,
    title: 'Step 40: [T] switch Statement',
    module: 'Module 4: Control Flow',
    moduleId: 4,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Multi-branch switch syntax, case labels, break statements, and fallthrough.',
    content: `
### Multi-Branch Switching
When comparing an integer or char variable against discrete value matches, \`switch\` provides cleaner syntax than long \`if-else\` chains:

\`\`\`c
#include <stdio.h>

int main() {
    int day = 3;
    switch (day) {
        case 1: printf("Monday\\n"); break;
        case 2: printf("Tuesday\\n"); break;
        case 3: printf("Wednesday\\n"); break;
        default: printf("Invalid Day\\n"); break;
    }
    return 0;
}
\`\`\`

#### Critical Note: break & Fallthrough
Without a \`break;\` at the end of a case block, execution "falls through" into subsequent case blocks regardless of condition matches!
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int day = 3;\n    switch (day) {\n        case 1: printf("Monday\\n"); break;\n        case 2: printf("Tuesday\\n"); break;\n        case 3: printf("Wednesday\\n"); break;\n        default: printf("Invalid Day\\n"); break;\n    }\n    return 0;\n}`,
    testCases: [
      { id: 't40', description: 'Outputs Wednesday', expectedOutput: 'Wednesday\n' }
    ]
  }
];
