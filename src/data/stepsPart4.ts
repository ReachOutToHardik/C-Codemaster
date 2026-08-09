import { Step } from '../types';

export const STEPS_PART_4: Step[] = [
  // ==========================================
  // MODULE 5 (PART B): Steps 61 - 63
  // ==========================================
  {
    id: 61,
    title: 'Step 61: [P] Global vs Local',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Declare global and local counters, increment both, and observe scope isolation.',
    content: `
### Scope Isolation Experiment
Observe how local and global variables interact across function calls.

#### Task Instructions
1. Declare a global variable \`int global_count = 10;\`.
2. Write a function \`void incrementLocal()\` that declares \`int local_count = 10;\` and increments both.
3. Call \`incrementLocal()\` in \`main()\`.
4. In \`main()\`, print \`Global: 11\`.
`,
    initialCode: `#include <stdio.h>\n\nint global_count = 10;\n\nvoid incrementLocal() {\n    int local_count = 10;\n    local_count++;\n    global_count++;\n}\n\nint main() {\n    incrementLocal();\n    printf("Global: %d\\n", global_count);\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint global_count = 10;\n\nvoid incrementLocal() {\n    int local_count = 10;\n    local_count++;\n    global_count++;\n}\n\nint main() {\n    incrementLocal();\n    printf("Global: %d\\n", global_count);\n    return 0;\n}`,
    hints: ['Global variables persist across function calls.', 'Local variables are recreated on each stack frame call.'],
    testCases: [
      { id: 't61', description: 'Prints Global: 11', expectedOutput: 'Global: 11\n' }
    ]
  },
  {
    id: 62,
    title: 'Step 62: [T] Recursion',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Base case vs recursive step, stack unwinding, and call stack frames.',
    content: `
### Recursive Function Calls
A recursive function is a function that calls itself. Every recursive function MUST contain two essential parts:

1. **Base Case**: The termination condition that stops recursion. Without a base case, recursion causes **Stack Overflow**!
2. **Recursive Step**: Calls itself with a smaller/reduced argument.

\`\`\`c
#include <stdio.h>

void countdownRecursive(int n) {
    if (n <= 0) { // Base case
        printf("Liftoff!\\n");
        return;
    }
    printf("%d... ", n);
    countdownRecursive(n - 1); // Recursive step
}

int main() {
    countdownRecursive(3);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nvoid countdownRecursive(int n) {\n    if (n <= 0) {\n        printf("Liftoff!\\n");\n        return;\n    }\n    printf("%d... ", n);\n    countdownRecursive(n - 1);\n}\n\nint main() {\n    countdownRecursive(3);\n    return 0;\n}`,
    testCases: [
      { id: 't62', description: 'Outputs recursive countdown', expectedOutput: '3... 2... 1... Liftoff!\n' }
    ]
  },
  {
    id: 63,
    title: 'Step 63: [P] Factorial via Recursion',
    module: 'Module 5: Functions',
    moduleId: 5,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Write int factorial(int n) returning n * factorial(n - 1).',
    content: `
### Recursive Factorial Computation
Compute \`n!\` (e.g. \`5! = 5 * 4 * 3 * 2 * 1 = 120\`) recursively.

#### Task Instructions
1. Write \`int factorial(int n)\`:
   - Base Case: \`if (n <= 1) return 1;\`.
   - Recursive Step: \`return n * factorial(n - 1);\`.
2. In \`main()\`, call \`factorial(5)\`.
3. Print \`5! = 120\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Define int factorial(int n)\n\nint main() {\n    // TODO: Call factorial(5) and print 5! = 120\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nint main() {\n    printf("5! = %d\\n", factorial(5));\n    return 0;\n}`,
    hints: ['Base case: if (n <= 1) return 1;', 'Recursive step: return n * factorial(n - 1);'],
    testCases: [
      { id: 't63', description: 'Prints 5! = 120', expectedOutput: '5! = 120\n' }
    ]
  },

  // ==========================================
  // MODULE 6: ARRAYS & STRINGS (Steps 64 - 78)
  // ==========================================
  {
    id: 64,
    title: 'Step 64: [T] What is an Array?',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Contiguous memory block, 0-indexed elements, and array decay.',
    content: `
### Contiguous Memory Sequences
An array is a fixed-size, contiguous block of memory holding elements of identical data type.

#### Key Features of C Arrays
- **0-Indexed**: First element is \`arr[0]\`, last is \`arr[N - 1]\`.
- **Contiguous Address Calculation**: \`address(arr[i]) = base_address + (i * sizeof(type))\`.
- **Constant-Time O(1) Access**: Random access to any element by index is instantaneous.

\`\`\`c
#include <stdio.h>

int main() {
    int numbers[3] = {10, 20, 30};
    printf("Element 0: %d, Element 2: %d\\n", numbers[0], numbers[2]);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int numbers[3] = {10, 20, 30};\n    printf("Element 0: %d, Element 2: %d\\n", numbers[0], numbers[2]);\n    return 0;\n}`,
    testCases: [
      { id: 't64', description: 'Outputs array elements', expectedOutput: 'Element 0: 10, Element 2: 30\n' }
    ]
  },
  {
    id: 65,
    title: 'Step 65: [P] Array Initialization & Printing',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Declare an int array, populate elements, and iterate with a for loop.',
    content: `
### Iterating Arrays with Loops
Iterate through array elements using a \`for\` loop.

#### Task Instructions
1. Declare \`int scores[4] = {88, 92, 79, 95};\`.
2. Loop \`i\` from 0 to 3.
3. Print each score on a new line: \`Score 0: 88\`, etc.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int scores[4] = {88, 92, 79, 95};\n    // TODO: Loop through scores and print Score i: val\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int scores[4] = {88, 92, 79, 95};\n    for (int i = 0; i < 4; i++) {\n        printf("Score %d: %d\\n", i, scores[i]);\n    }\n    return 0;\n}`,
    hints: ['Loop condition: i < 4', 'Access scores[i] inside printf.'],
    testCases: [
      { id: 't65', description: 'Prints 4 array elements', expectedOutput: 'Score 0: 88\nScore 1: 92\nScore 2: 79\nScore 3: 95\n' }
    ]
  },
  {
    id: 66,
    title: 'Step 66: [T] Array Bounds & Buffer Overflow',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Undefined behavior of accessing out-of-bounds indices in C.',
    content: `
### Danger: C Does NOT Check Array Bounds!
Unlike Java or Python, standard C performs **zero automatic bounds checking** on array accesses.

If an array has size 5 (\`indices 0..4\`), accessing \`arr[5]\` or \`arr[100]\` reads or overwrites adjacent stack memory!
- **Consequences**: Silent corruption of neighboring variables, crash (\`Segmentation Fault\`), or critical security vulnerabilities (Buffer Overflow exploit).

\`\`\`c
#include <stdio.h>

int main() {
    int arr[3] = {1, 2, 3};
    // ALWAYS stay strictly within range 0 .. size - 1!
    printf("Safe element: %d\\n", arr[2]);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int arr[3] = {1, 2, 3};\n    printf("Safe element: %d\\n", arr[2]);\n    return 0;\n}`,
    testCases: [
      { id: 't66', description: 'Outputs safe element', expectedOutput: 'Safe element: 3\n' }
    ]
  },
  {
    id: 67,
    title: 'Step 67: [P] Array Sum & Average',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Compute sum and average of an array of floats.',
    content: `
### Calculate Array Aggregates
Sum array elements and compute their average.

#### Task Instructions
1. Declare \`float prices[3] = {10.5, 20.0, 14.5};\`.
2. Compute sum = \`45.0\`.
3. Compute average = \`15.0\`.
4. Print \`Sum: 45.0, Avg: 15.0\` (formatted to 1 decimal place).
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    float prices[3] = {10.5, 20.0, 14.5};\n    // TODO: Calculate sum and avg\n    // TODO: Print Sum: 45.0, Avg: 15.0\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    float prices[3] = {10.5, 20.0, 14.5};\n    float sum = 0.0;\n    for (int i = 0; i < 3; i++) {\n        sum += prices[i];\n    }\n    float avg = sum / 3.0;\n    printf("Sum: %.1f, Avg: %.1f\\n", sum, avg);\n    return 0;\n}`,
    hints: ['Initialize float sum = 0.0;', 'Loop i < 3 adding prices[i] to sum.'],
    testCases: [
      { id: 't67', description: 'Prints Sum: 45.0, Avg: 15.0', expectedOutput: 'Sum: 45.0, Avg: 15.0\n' }
    ]
  },
  {
    id: 68,
    title: 'Step 68: [T] 2D Arrays & Matrices',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Multidimensional grid layout and row-major memory order in C.',
    content: `
### 2D Grid Representation in RAM
A 2D array represents a grid with rows and columns:

\`\`\`c
int matrix[2][3] = {
    {1, 2, 3}, // Row 0
    {4, 5, 6}  // Row 1
};
\`\`\`

#### Row-Major Memory Storage
In physical memory RAM, C stores 2D arrays row-by-row sequentially in contiguous addresses: \`[1, 2, 3, 4, 5, 6]\`.

\`\`\`c
#include <stdio.h>

int main() {
    int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("Row 1 Col 2 element: %d\\n", matrix[1][2]); // 6
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    printf("Row 1 Col 2 element: %d\\n", matrix[1][2]);\n    return 0;\n}`,
    testCases: [
      { id: 't68', description: 'Outputs matrix element 6', expectedOutput: 'Row 1 Col 2 element: 6\n' }
    ]
  },
  {
    id: 69,
    title: 'Step 69: [P] Grid Traversal',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Traverse a 2x2 matrix with nested loops and print elements.',
    content: `
### Matrix Grid Printing
Traverse and print a 2x2 matrix grid line by line.

#### Task Instructions
1. Declare \`int grid[2][2] = {{1, 2}, {3, 4}};\`.
2. Use nested loops to print:
\`\`\`text
1 2 
3 4 
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int grid[2][2] = {{1, 2}, {3, 4}};\n    // TODO: Write nested loops to print 2x2 grid\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int grid[2][2] = {{1, 2}, {3, 4}};\n    for (int r = 0; r < 2; r++) {\n        for (int c = 0; c < 2; c++) {\n            printf("%d ", grid[r][c]);\n        }\n        printf("\\n");\n    }\n    return 0;\n}`,
    hints: ['Outer loop r < 2, inner loop c < 2.', 'Print space after each element, newline after each row.'],
    testCases: [
      { id: 't69', description: 'Prints 2x2 grid', expectedOutput: '1 2 \n3 4 \n' }
    ]
  },
  {
    id: 70,
    title: 'Step 70: [T] C Strings & Null Terminator \\0',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Strings in C as null-terminated character arrays.',
    content: `
### What Is a C String?
C does not have a native primitive \`string\` type! Instead, a string in C is simply a null-terminated array of characters (\`char[]\`).

#### The Null Terminator ('\\0')
The ASCII character byte \`0\` (\`'\\0'\`) marks the **end of string data** in memory. String functions (like \`printf("%s")\` and \`strlen\`) scan bytes one by one until they hit \`'\\0'\`.

- String literal \`"C Code"\` occupies **7 bytes** in RAM: \`['C', ' ', 'C', 'o', 'd', 'e', '\\0']\`.

\`\`\`c
#include <stdio.h>

int main() {
    char greeting[] = "Hello";
    printf("String: %s\\n", greeting);
    printf("Byte size (including \\0): %lu\\n", sizeof(greeting));
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    char greeting[] = "Hello";\n    printf("String: %s\\n", greeting);\n    printf("Byte size (including \\0): %lu\\n", sizeof(greeting));\n    return 0;\n}`,
    testCases: [
      { id: 't70', description: 'Outputs string byte size 6', expectedOutput: 'String: Hello\nByte size (including \\0): 6\n' }
    ]
  },
  {
    id: 71,
    title: 'Step 71: [P] Character Array Traversal',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Loop through a char str[] until \\0 is encountered and count characters.',
    content: `
### Manual String Length Counter
Count characters manually by iterating until reaching \`'\\0'\`.

#### Task Instructions
1. Declare \`char word[] = "CProg";\`.
2. Write a loop counting non-null characters.
3. Print \`Length of CProg: 5\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    char word[] = "CProg";\n    // TODO: Write loop until word[i] == '\\0'\n    \n    // TODO: Print Length of CProg: 5\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    char word[] = "CProg";\n    int len = 0;\n    while (word[len] != '\\0') {\n        len++;\n    }\n    printf("Length of CProg: %d\\n", len);\n    return 0;\n}`,
    hints: ['Condition: word[len] != \'\\0\'', 'Increment len on each iteration.'],
    testCases: [
      { id: 't71', description: 'Prints Length of CProg: 5', expectedOutput: 'Length of CProg: 5\n' }
    ]
  },
  {
    id: 72,
    title: 'Step 72: [T] string.h Toolkit',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Overview of strlen, strcpy, strcat, and strcmp from <string.h>.',
    content: `
### The Standard C <string.h> Library
Standard header \`<string.h>\` provides essential string utilities:

- **\`strlen(str)\`**: Returns number of characters excluding \`'\\0'\`.
- **\`strcpy(dest, src)\`**: Copies characters from \`src\` into \`dest\`.
- **\`strcat(dest, src)\`**: Appends \`src\` onto the end of \`dest\`.
- **\`strcmp(str1, str2)\`**: Returns \`0\` if strings are identical, negative if \`str1 < str2\`, positive if \`str1 > str2\`.

\`\`\`c
#include <stdio.h>
#include <string.h>

int main() {
    char greeting[20] = "Hello";
    strcat(greeting, " World");
    printf("Concatenated: %s (len: %lu)\\n", greeting, strlen(greeting));
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char greeting[20] = "Hello";\n    strcat(greeting, " World");\n    printf("Concatenated: %s (len: %lu)\\n", greeting, strlen(greeting));\n    return 0;\n}`,
    testCases: [
      { id: 't72', description: 'Outputs Concatenated: Hello World (len: 11)', expectedOutput: 'Concatenated: Hello World (len: 11)\n' }
    ]
  },
  {
    id: 73,
    title: 'Step 73: [P] String Length & Copy Practice',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Use strlen and strcpy safely to duplicate strings.',
    content: `
### Practice strcpy and strlen
Copy a string into a target buffer using \`strcpy\`.

#### Task Instructions
1. Include \`<string.h>\`.
2. Declare source string \`char src[] = "Master C";\`.
3. Declare destination buffer \`char dest[20];\`.
4. Copy \`src\` into \`dest\` with \`strcpy(dest, src);\`.
5. Print \`Copied: Master C (Length: 8)\`.
`,
    initialCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char src[] = "Master C";\n    char dest[20];\n    // TODO: Copy src to dest using strcpy and print result\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char src[] = "Master C";\n    char dest[20];\n    strcpy(dest, src);\n    printf("Copied: %s (Length: %lu)\\n", dest, strlen(dest));\n    return 0;\n}`,
    hints: ['Use strcpy(dest, src);', 'Use strlen(dest) for length.'],
    testCases: [
      { id: 't73', description: 'Prints Copied: Master C (Length: 8)', expectedOutput: 'Copied: Master C (Length: 8)\n' }
    ]
  },
  {
    id: 74,
    title: 'Step 74: [T] Comparing Strings with strcmp()',
    module: 'Module 6: Arrays & Strings',
    moduleId: 7,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Why str1 == str2 compares memory addresses, not string contents.',
    content: `
### The Double Equals == Trap for C Strings!
In C, using \`str1 == str2\` compares the **memory pointers (addresses)** of the arrays, NOT the character contents!

To compare string text equality, you MUST use \`strcmp(str1, str2)\`:
- Returns \`0\` if strings contain identical characters.

\`\`\`c
#include <stdio.h>
#include <string.h>

int main() {
    char s1[] = "secret";
    char s2[] = "secret";
    
    if (strcmp(s1, s2) == 0) {
        printf("Strings are textually identical!\\n");
    }
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char s1[] = "secret";\n    char s2[] = "secret";\n    if (strcmp(s1, s2) == 0) {\n        printf("Strings are textually identical!\\n");\n    }\n    return 0;\n}`,
    testCases: [
      { id: 't74', description: 'Outputs textually identical', expectedOutput: 'Strings are textually identical!\n' }
    ]
  },
  {
    id: 75,
    title: 'Step 75: [P] Password Checker',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'coding',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'Compare input string against secret passkey using strcmp().',
    content: `
### Build a Password Comparison Function
Compare hardcoded user input against a system password using \`strcmp()\`.

#### Task Instructions
1. Declare \`char secret[] = "c_pass123";\`.
2. Declare \`char input[] = "c_pass123";\`.
3. If \`strcmp(input, secret) == 0\`, print \`Access Granted\\n\`.
`,
    initialCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char secret[] = "c_pass123";\n    char input[] = "c_pass123";\n    // TODO: Compare with strcmp and print Access Granted\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char secret[] = "c_pass123";\n    char input[] = "c_pass123";\n    if (strcmp(input, secret) == 0) {\n        printf("Access Granted\\n");\n    }\n    return 0;\n}`,
    hints: ['Check if (strcmp(input, secret) == 0)', 'Print Access Granted\\n.'],
    testCases: [
      { id: 't75', description: 'Prints Access Granted', expectedOutput: 'Access Granted\n' }
    ]
  },
  {
    id: 76,
    title: 'Step 76: [T] Safe Input with fgets()',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Why gets() causes buffer overflow, and fgets() guarantees buffer safety.',
    content: `
### Safe String Reading with fgets()
The legacy \`gets()\` function was permanently deprecated from standard C because it reads input indefinitely without bounds checking, causing security vulnerabilities.

#### Safe Signature
\`\`\`c
fgets(char *str, int num, FILE *stream);
\`\`\`
- \`num\`: Maximum buffer capacity (prevents buffer overflow).
- \`stream\`: Pass \`stdin\` for console keyboard input.

\`\`\`c
#include <stdio.h>

int main() {
    char buffer[10] = "Sample\\n";
    printf("Safe buffer text: %s", buffer);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    char buffer[10] = "Sample\\n";\n    printf("Safe buffer text: %s", buffer);\n    return 0;\n}`,
    testCases: [
      { id: 't76', description: 'Outputs buffer text', expectedOutput: 'Safe buffer text: Sample\n' }
    ]
  },
  {
    id: 77,
    title: 'Step 77: [P] Clean Input Processing',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Strip trailing newline characters \\n left by fgets().',
    content: `
### Stripping Trailing Newline Characters
\`fgets()\` keeps the trailing \`\\n\` character pressed by users. Strip it by overwriting \`\\n\` with \`'\\0'\`.

#### Task Instructions
1. Given string \`char name[20] = "Bob\\n";\`.
2. Find \`\\n\` using \`strcspn(name, "\\n")\` or checking \`name[i] == '\\n'\`.
3. Replace \`\\n\` with \`'\\0'\`.
4. Print \`Cleaned: Bob\`.
`,
    initialCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char name[20] = "Bob\\n";\n    // TODO: Replace \\n with \\0\n    \n    // TODO: Print Cleaned: Bob\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n#include <string.h>\n\nint main() {\n    char name[20] = "Bob\\n";\n    name[strcspn(name, "\\n")] = '\\0';\n    printf("Cleaned: %s\\n", name);\n    return 0;\n}`,
    hints: ['name[strcspn(name, "\\n")] = \'\\0\'; strips trailing newline.', 'Print with printf("Cleaned: %s\\n", name);.'],
    testCases: [
      { id: 't77', description: 'Prints Cleaned: Bob', expectedOutput: 'Cleaned: Bob\n' }
    ]
  },
  {
    id: 78,
    title: 'Step 78: [T] ctype.h Character Classification',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'theory',
    difficulty: 'Beginner',
    estimatedMinutes: 5,
    summary: 'toupper, tolower, isalpha, isdigit, and isspace helpers.',
    content: `
### Character Testing with <ctype.h>
Header \`<ctype.h>\` provides classification functions:

- **\`isalpha(c)\`**: Non-zero if ASCII letter.
- **\`isdigit(c)\`**: Non-zero if numeric digit (\`'0'\` - \`'9'\`).
- **\`toupper(c)\`**: Returns uppercase version of character.
- **\`tolower(c)\`**: Returns lowercase version of character.

\`\`\`c
#include <stdio.h>
#include <ctype.h>

int main() {
    char ch = 'a';
    printf("Is digit: %d\\n", isdigit(ch));
    printf("Uppercase: %c\\n", toupper(ch));
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n#include <ctype.h>\n\nint main() {\n    char ch = 'a';\n    printf("Is digit: %d\\n", isdigit(ch));\n    printf("Uppercase: %c\\n", toupper(ch));\n    return 0;\n}`,
    testCases: [
      { id: 't78', description: 'Outputs toupper and isdigit', expectedOutput: 'Is digit: 0\nUppercase: A\n' }
    ]
  },

  // ==========================================
  // MODULE 7 (PART A): Steps 79 - 80
  // ==========================================
  {
    id: 79,
    title: 'Step 79: [P] Convert String to Uppercase',
    module: 'Module 6: Arrays & Strings',
    moduleId: 6,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Loop through string applying toupper() to every character.',
    content: `
### Capitalize String Characters
In-place conversion of a character string to uppercase.

#### Task Instructions
1. Include \`<ctype.h>\`.
2. Given string \`char str[] = "c_code";\`.
3. Loop through characters and apply \`str[i] = toupper(str[i]);\`.
4. Print \`UPPER: C_CODE\`.
`,
    initialCode: `#include <stdio.h>\n#include <ctype.h>\n\nint main() {\n    char str[] = "c_code";\n    // TODO: Convert to uppercase\n    \n    // TODO: Print UPPER: C_CODE\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n#include <ctype.h>\n\nint main() {\n    char str[] = "c_code";\n    for (int i = 0; str[i] != '\\0'; i++) {\n        str[i] = toupper(str[i]);\n    }\n    printf("UPPER: %s\\n", str);\n    return 0;\n}`,
    hints: ['Loop until str[i] == \'\\0\'', 'Use str[i] = toupper(str[i]);.'],
    testCases: [
      { id: 't79', description: 'Prints UPPER: C_CODE', expectedOutput: 'UPPER: C_CODE\n' }
    ]
  },
  {
    id: 80,
    title: 'Step 80: [T] What is a Pointer?',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Memory address variables, address-of operator &, dereference operator *.',
    content: `
### Understanding Pointers
A **pointer** is a variable whose value is the **memory address** of another variable in RAM.

#### Two Key Operators
1. **\`&\` (Address-of Operator)**: Returns physical RAM memory address of a variable (e.g. \`&x\`).
2. **\`*\` (Dereference / Indirection Operator)**: Accesses or modifies value stored at the address pointed to (e.g. \`*ptr\`).

\`\`\`c
#include <stdio.h>

int main() {
    int val = 42;
    int *ptr = &val; // ptr stores address of val
    
    printf("Val value: %d\\n", val);
    printf("Val via dereferencing *ptr: %d\\n", *ptr);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int val = 42;\n    int *ptr = &val;\n    printf("Val value: %d\\n", val);\n    printf("Val via dereferencing *ptr: %d\\n", *ptr);\n    return 0;\n}`,
    testCases: [
      { id: 't80', description: 'Outputs dereferenced pointer value', expectedOutput: 'Val value: 42\nVal via dereferencing *ptr: 42\n' }
    ]
  }
];
