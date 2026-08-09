import { Step } from '../types';

export const STEPS_PART_5: Step[] = [
  // ==========================================
  // MODULE 7 (PART B): Steps 81 - 92
  // ==========================================
  {
    id: 81,
    title: 'Step 81: [P] Swap Two Numbers',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Write void swap(int *a, int *b) using pass-by-reference pointers.',
    content: `
### Pass-by-Reference Swapping
By passing variable memory addresses (\`&x\`, \`&y\`) to pointers, a function can modify variables in the caller's stack frame!

#### Task Instructions
1. Write \`void swap(int *a, int *b)\`:
   - Store \`int temp = *a;\`.
   - Assign \`*a = *b;\`.
   - Assign \`*b = temp;\`.
2. In \`main()\`, declare \`int x = 5, y = 10;\`.
3. Call \`swap(&x, &y);\`.
4. Print \`x = 10, y = 5\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Define void swap(int *a, int *b)\n\nint main() {\n    int x = 5, y = 10;\n    // TODO: Call swap(&x, &y) and print x = 10, y = 5\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 5, y = 10;\n    swap(&x, &y);\n    printf("x = %d, y = %d\\n", x, y);\n    return 0;\n}`,
    hints: ['Pass addresses using &x and &y.', 'Use temporary variable temp inside swap.'],
    testCases: [
      { id: 't81', description: 'Prints x = 10, y = 5', expectedOutput: 'x = 10, y = 5\n' }
    ]
  },
  {
    id: 82,
    title: 'Step 82: [T] Pointer Arithmetic',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'How ptr + 1 scales automatically by sizeof(type) bytes.',
    content: `
### Address Scaling in Pointer Arithmetic
When you add \`1\` to a pointer (\`ptr + 1\`), C does NOT add 1 raw byte address! Instead, it scales by \`sizeof(type)\` bytes:

- If \`int *ptr\` points to address \`0x1000\`:
- \`ptr + 1\` points to \`0x1000 + (1 * 4) = 0x1004\`.

\`\`\`c
#include <stdio.h>

int main() {
    int arr[3] = {10, 20, 30};
    int *ptr = arr;
    printf("First: %d, Second: %d\\n", *ptr, *(ptr + 1));
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int arr[3] = {10, 20, 30};\n    int *ptr = arr;\n    printf("First: %d, Second: %d\\n", *ptr, *(ptr + 1));\n    return 0;\n}`,
    testCases: [
      { id: 't82', description: 'Outputs pointer arithmetic results', expectedOutput: 'First: 10, Second: 20\n' }
    ]
  },
  {
    id: 83,
    title: 'Step 83: [P] Array Traversal via Pointers',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Traverse an array using pointer offset dereferencing *(ptr + i).',
    content: `
### Array Iteration via Pointer Offsets
Iterate through an array using pointer offset arithmetic \`*(ptr + i)\`.

#### Task Instructions
1. Declare \`int numbers[3] = {100, 200, 300};\`.
2. Set pointer \`int *p = numbers;\`.
3. Loop \`i\` from 0 to 2 printing \`*(p + i)\`.
4. Output: \`100 200 300 \`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int numbers[3] = {100, 200, 300};\n    int *p = numbers;\n    // TODO: Loop printing *(p + i)\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int numbers[3] = {100, 200, 300};\n    int *p = numbers;\n    for (int i = 0; i < 3; i++) {\n        printf("%d ", *(p + i));\n    }\n    printf("\\n");\n    return 0;\n}`,
    hints: ['*(p + i) accesses element at index i.', 'Print space after each element.'],
    testCases: [
      { id: 't83', description: 'Prints 100 200 300', expectedOutput: '100 200 300 \n' }
    ]
  },
  {
    id: 84,
    title: 'Step 84: [T] Pointers and Arrays',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Array decay rule: array name decays to pointer to first element &arr[0].',
    content: `
### The Array Decay Rule
In C expressions, an array variable name automatically **decays** into a pointer pointing to its first element (\`&arr[0]\`).

- \`arr[i]\` is syntactic sugar for \`*(arr + i)\`!
- The key difference: Array variable \`arr\` is a constant pointer; you cannot reassign \`arr = ptr;\`, whereas a pointer variable \`int *p\` can be reassigned.

\`\`\`c
#include <stdio.h>

int main() {
    int arr[2] = {50, 60};
    printf("arr[1] = %d, *(arr + 1) = %d\\n", arr[1], *(arr + 1));
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int arr[2] = {50, 60};\n    printf("arr[1] = %d, *(arr + 1) = %d\\n", arr[1], *(arr + 1));\n    return 0;\n}`,
    testCases: [
      { id: 't84', description: 'Outputs array decay equivalence', expectedOutput: 'arr[1] = 60, *(arr + 1) = 60\n' }
    ]
  },
  {
    id: 85,
    title: 'Step 85: [P] Constant Pointers vs Pointer to Const',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Distinguish const int *ptr (read-only target) vs int * const ptr (fixed address).',
    content: `
### Const Qualifiers with Pointers
Understand pointer const placement:

- \`const int *ptr\`: Pointer to a constant integer (value \`*ptr\` cannot be modified).
- \`int * const ptr\`: Constant pointer (address stored inside \`ptr\` cannot change).

#### Task Instructions
1. Declare \`int val = 50;\`.
2. Declare \`const int *ptr = &val;\`.
3. Print \`Pointer to const value: 50\` using \`*ptr\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int val = 50;\n    // TODO: Declare const int *ptr = &val;\n    // TODO: Print value using *ptr\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int val = 50;\n    const int *ptr = &val;\n    printf("Pointer to const value: %d\\n", *ptr);\n    return 0;\n}`,
    hints: ['Declare with const int *ptr = &val;', 'Print *ptr.'],
    testCases: [
      { id: 't85', description: 'Prints Pointer to const value: 50', expectedOutput: 'Pointer to const value: 50\n' }
    ]
  },
  {
    id: 86,
    title: 'Step 86: [T] Double Pointers (int **ptr)',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'theory',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    summary: 'Pointers pointing to pointers, 2D dynamic arrays, and main argv.',
    content: `
### Pointers to Pointers (Double Pointers)
A double pointer (\`int **pptr\`) stores the memory address of another pointer variable.

#### Common Uses
- Dynamic 2D arrays (\`malloc\` of pointer array).
- Modifying pointer addresses inside functions.
- Command-line argument arrays (\`char *argv[]\` / \`char **argv\`).

\`\`\`c
#include <stdio.h>

int main() {
    int num = 99;
    int *p = &num;   // Single pointer to num
    int **pp = &p;   // Double pointer to pointer p
    
    printf("Value via **pp: %d\\n", **pp);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int num = 99;\n    int *p = &num;\n    int **pp = &p;\n    printf("Value via **pp: %d\\n", **pp);\n    return 0;\n}`,
    testCases: [
      { id: 't86', description: 'Outputs value via double pointer', expectedOutput: 'Value via **pp: 99\n' }
    ]
  },
  {
    id: 87,
    title: 'Step 87: [P] Dereference Double Pointer',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'coding',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    summary: 'Declare double pointer and update underlying value by dereferencing **pp = 200.',
    content: `
### Modify Value Through Double Pointer
Use double dereferencing \`**pp\` to update an integer variable.

#### Task Instructions
1. Declare \`int val = 100;\`.
2. Declare \`int *p = &val;\`.
3. Declare \`int **pp = &p;\`.
4. Modify \`**pp = 200;\`.
5. Print \`Updated val: 200\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    int val = 100;\n    int *p = &val;\n    int **pp = &p;\n    // TODO: Update **pp = 200 and print Updated val: 200\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    int val = 100;\n    int *p = &val;\n    int **pp = &p;\n    **pp = 200;\n    printf("Updated val: %d\\n", val);\n    return 0;\n}`,
    hints: ['Set **pp = 200;', 'Print val.'],
    testCases: [
      { id: 't87', description: 'Prints Updated val: 200', expectedOutput: 'Updated val: 200\n' }
    ]
  },
  {
    id: 88,
    title: 'Step 88: [T] Dynamic Memory Allocation',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'theory',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    summary: 'Stack vs Heap memory, malloc, calloc, realloc, and free in <stdlib.h>.',
    content: `
### Stack vs Heap Memory
- **Stack Memory**: Fast, fixed size, automatically managed function frame memory.
- **Heap Memory**: Large, dynamic, manually managed memory region that persists across function calls until explicitly freed with \`free()\`.

#### <stdlib.h> Allocation Functions
- **\`malloc(bytes)\`**: Allocates raw uninitialized memory block.
- **\`calloc(count, size)\`**: Allocates memory block initialized to zero bytes.
- **\`realloc(ptr, new_bytes)\`**: Resizes existing heap block.
- **\`free(ptr)\`**: Releases allocated heap block back to OS.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = (int*)malloc(3 * sizeof(int));
    if (arr != NULL) {
        arr[0] = 10; arr[1] = 20; arr[2] = 30;
        printf("Heap element: %d\\n", arr[1]);
        free(arr); // Always release heap memory!
    }
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *arr = (int*)malloc(3 * sizeof(int));\n    if (arr != NULL) {\n        arr[0] = 10; arr[1] = 20; arr[2] = 30;\n        printf("Heap element: %d\\n", arr[1]);\n        free(arr);\n    }\n    return 0;\n}`,
    testCases: [
      { id: 't88', description: 'Outputs Heap element: 20', expectedOutput: 'Heap element: 20\n' }
    ]
  },
  {
    id: 89,
    title: 'Step 89: [P] Allocate Memory with malloc()',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'coding',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    summary: 'Allocate integer array on heap with malloc(), populate values, print, and free().',
    content: `
### Allocate Dynamic Array on Heap
Dynamically allocate a 2-integer array on the heap using \`malloc()\`.

#### Task Instructions
1. Include \`<stdlib.h>\`.
2. Allocate \`int *heapArr = (int*)malloc(2 * sizeof(int));\`.
3. Set \`heapArr[0] = 10; heapArr[1] = 20;\`.
4. Print \`Sum on Heap: 30\`.
5. Call \`free(heapArr);\`.
`,
    initialCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    // TODO: malloc dynamic array of 2 ints\n    // TODO: Set elements 10 and 20\n    // TODO: Print Sum on Heap: 30\n    // TODO: free memory\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *heapArr = (int*)malloc(2 * sizeof(int));\n    if (heapArr != NULL) {\n        heapArr[0] = 10;\n        heapArr[1] = 20;\n        printf("Sum on Heap: %d\\n", heapArr[0] + heapArr[1]);\n        free(heapArr);\n    }\n    return 0;\n}`,
    hints: ['Use (int*)malloc(2 * sizeof(int))', 'Don\'t forget free(heapArr);'],
    testCases: [
      { id: 't89', description: 'Prints Sum on Heap: 30', expectedOutput: 'Sum on Heap: 30\n' }
    ]
  },
  {
    id: 90,
    title: 'Step 90: [T] Dangling Pointers & Memory Leaks',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'theory',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    summary: 'Risks of memory leaks and dereferencing freed pointers.',
    content: `
### Memory Pitfalls in C
1. **Memory Leak**: Allocating heap memory with \`malloc\` without calling \`free()\`. Long-running programs consume RAM until system crashes!
2. **Dangling Pointer**: A pointer holding the address of heap memory that has ALREADY been freed. Dereferencing it leads to crash or security bugs.
3. **Double Free**: Calling \`free()\` twice on the same pointer address causes undefined heap corruption.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr = (int*)malloc(sizeof(int));
    *ptr = 42;
    free(ptr);
    ptr = NULL; // Best Practice: Set to NULL immediately after free!
    printf("Safe pointer reset to NULL\\n");
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int*)malloc(sizeof(int));\n    *ptr = 42;\n    free(ptr);\n    ptr = NULL;\n    printf("Safe pointer reset to NULL\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't90', description: 'Outputs safe pointer reset', expectedOutput: 'Safe pointer reset to NULL\n' }
    ]
  },
  {
    id: 91,
    title: 'Step 91: [P] Safe Memory Deallocation',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'coding',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    summary: 'Practice setting pointer to NULL immediately after calling free().',
    content: `
### Safe Deallocation Practice
Free a heap allocation and safely nullify the pointer.

#### Task Instructions
1. Allocate \`int *p = (int*)malloc(sizeof(int));\`.
2. Assign \`*p = 500;\`.
3. Free memory with \`free(p);\`.
4. Set \`p = NULL;\`.
5. Print \`Memory safely freed and pointer set to NULL\\n\`.
`,
    initialCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *p = (int*)malloc(sizeof(int));\n    *p = 500;\n    // TODO: free(p) and set p = NULL\n    // TODO: Print confirmation message\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *p = (int*)malloc(sizeof(int));\n    *p = 500;\n    free(p);\n    p = NULL;\n    printf("Memory safely freed and pointer set to NULL\\n");\n    return 0;\n}`,
    hints: ['free(p); then p = NULL;', 'Print confirmation message.'],
    testCases: [
      { id: 't91', description: 'Prints memory safely freed', expectedOutput: 'Memory safely freed and pointer set to NULL\n' }
    ]
  },
  {
    id: 92,
    title: 'Step 92: [T] NULL Pointer Safety',
    module: 'Module 7: Pointers & Memory',
    moduleId: 7,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Checking if (ptr == NULL) before accessing allocated memory.',
    content: `
### Defense Against NULL Dereferencing
Dereferencing a \`NULL\` pointer (\`*NULL\`) causes an immediate crash (\`Segmentation Fault\`).

Always verify allocation success before accessing heap pointers:

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr = (int*)malloc(sizeof(int));
    if (ptr == NULL) {
        printf("Heap allocation failed!\\n");
        return 1;
    }
    *ptr = 100;
    printf("Allocation successful: %d\\n", *ptr);
    free(ptr);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *ptr = (int*)malloc(sizeof(int));\n    if (ptr == NULL) {\n        printf("Heap allocation failed!\\n");\n        return 1;\n    }\n    *ptr = 100;\n    printf("Allocation successful: %d\\n", *ptr);\n    free(ptr);\n    return 0;\n}`,
    testCases: [
      { id: 't92', description: 'Outputs Allocation successful', expectedOutput: 'Allocation successful: 100\n' }
    ]
  },

  // ==========================================
  // MODULE 8: STRUCTS, FILES & PREPROCESSOR (93 - 100)
  // ==========================================
  {
    id: 93,
    title: 'Step 93: [T] What is a Struct?',
    module: 'Module 8: Structs, Files & Preprocessor',
    moduleId: 8,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Heterogeneous data structures grouping distinct data types.',
    content: `
### Grouping Data with C Structures
While arrays hold homogeneous elements (all same type), a \`struct\` groups **heterogeneous** data types together under a single composite type name.

\`\`\`c
#include <stdio.h>

struct Person {
    char name[20];
    int age;
    float height;
};

int main() {
    struct Person p1 = {"Alice", 25, 5.7};
    printf("Person: %s, Age: %d\\n", p1.name, p1.age);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nstruct Person {\n    char name[20];\n    int age;\n    float height;\n};\n\nint main() {\n    struct Person p1 = {"Alice", 25, 5.7};\n    printf("Person: %s, Age: %d\\n", p1.name, p1.age);\n    return 0;\n}`,
    testCases: [
      { id: 't93', description: 'Outputs struct Person fields', expectedOutput: 'Person: Alice, Age: 25\n' }
    ]
  },
  {
    id: 94,
    title: 'Step 94: [P] Create a Student Struct',
    module: 'Module 8: Structs, Files & Preprocessor',
    moduleId: 8,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Define struct Student { char name[20]; int id; float gpa; }; and print fields.',
    content: `
### Define and Initialize a Struct
Build a \`struct Student\` record.

#### Task Instructions
1. Define:
   \`\`\`c
   struct Student {
       char name[20];
       int id;
       float gpa;
   };
   \`\`\`
2. Initialize \`struct Student s1 = {"Bob", 101, 3.9};\`.
3. Print \`Student Bob (ID: 101) GPA: 3.9\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Define struct Student\n\nint main() {\n    // TODO: Create s1 and print Student Bob (ID: 101) GPA: 3.9\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nstruct Student {\n    char name[20];\n    int id;\n    float gpa;\n};\n\nint main() {\n    struct Student s1 = {"Bob", 101, 3.9};\n    printf("Student %s (ID: %d) GPA: %.1f\\n", s1.name, s1.id, s1.gpa);\n    return 0;\n}`,
    hints: ['Access fields with dot notation: s1.name, s1.id, s1.gpa.', 'Print GPA formatted to 1 decimal place with %.1f.'],
    testCases: [
      { id: 't94', description: 'Prints Student Bob (ID: 101) GPA: 3.9', expectedOutput: 'Student Bob (ID: 101) GPA: 3.9\n' }
    ]
  },
  {
    id: 95,
    title: 'Step 95: [T] Arrow Operator ->',
    module: 'Module 8: Structs, Files & Preprocessor',
    moduleId: 8,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Accessing struct fields through a pointer using arrow notation ptr->field.',
    content: `
### Member Access via Pointer
When you hold a pointer to a struct (\`struct Person *ptr\`), accessing fields via dereferencing \`(*ptr).age\` can be verbose. C provides the cleaner **arrow operator (\`->\`)**:

- \`ptr->age\` is shorthand for \`(*ptr).age\`.

\`\`\`c
#include <stdio.h>

struct Point {
    int x;
    int y;
};

int main() {
    struct Point pt = {10, 20};
    struct Point *p = &pt;
    
    printf("Point coords: (%d, %d)\\n", p->x, p->y);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main() {\n    struct Point pt = {10, 20};\n    struct Point *p = &pt;\n    printf("Point coords: (%d, %d)\\n", p->x, p->y);\n    return 0;\n}`,
    testCases: [
      { id: 't95', description: 'Outputs Point coords via arrow operator', expectedOutput: 'Point coords: (10, 20)\n' }
    ]
  },
  {
    id: 96,
    title: 'Step 96: [P] Struct Pointer Practice',
    module: 'Module 8: Structs, Files & Preprocessor',
    moduleId: 8,
    type: 'coding',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Pass struct pointer to function and update field using -> operator.',
    content: `
### Modify Struct Fields via Pointer Function
Pass a struct pointer to a function to update its fields in-place.

#### Task Instructions
1. Define \`struct Car { char model[20]; int speed; };\`.
2. Write function \`void accelerate(struct Car *c) { c->speed += 20; }\`.
3. In \`main()\`, initialize \`struct Car myCar = {"Sedan", 60};\`.
4. Call \`accelerate(&myCar);\`.
5. Print \`Speed: 80 mph\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Define struct Car and void accelerate(struct Car *c)\n\nint main() {\n    // TODO: Create myCar, accelerate, print Speed: 80 mph\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nstruct Car {\n    char model[20];\n    int speed;\n};\n\nvoid accelerate(struct Car *c) {\n    c->speed += 20;\n}\n\nint main() {\n    struct Car myCar = {"Sedan", 60};\n    accelerate(&myCar);\n    printf("Speed: %d mph\\n", myCar.speed);\n    return 0;\n}`,
    hints: ['Use c->speed += 20 inside accelerate.', 'Pass address using &myCar.'],
    testCases: [
      { id: 't96', description: 'Prints Speed: 80 mph', expectedOutput: 'Speed: 80 mph\n' }
    ]
  },
  {
    id: 97,
    title: 'Step 97: [T] typedef Keyword',
    module: 'Module 8: Structs, Files & Preprocessor',
    moduleId: 8,
    type: 'theory',
    difficulty: 'Intermediate',
    estimatedMinutes: 5,
    summary: 'Creating type aliases with typedef struct.',
    content: `
### Type Aliasing with typedef
The \`typedef\` keyword creates clean type aliases, eliminating the need to repeatedly write \`struct\` keyword in declarations.

\`\`\`c
#include <stdio.h>

typedef struct {
    int width;
    int height;
} Rectangle; // Alias type name!

int main() {
    Rectangle rect = {10, 5};
    printf("Area: %d\\n", rect.width * rect.height);
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\ntypedef struct {\n    int width;\n    int height;\n} Rectangle;\n\nint main() {\n    Rectangle rect = {10, 5};\n    printf("Area: %d\\n", rect.width * rect.height);\n    return 0;\n}`,
    testCases: [
      { id: 't97', description: 'Outputs Area: 50', expectedOutput: 'Area: 50\n' }
    ]
  },
  {
    id: 98,
    title: 'Step 98: [T] File I/O Basics',
    module: 'Module 8: Structs, Files & Preprocessor',
    moduleId: 8,
    type: 'theory',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    summary: 'fopen, fprintf, fscanf, fclose file stream operations.',
    content: `
### C File Stream Management
Standard file operations use pointer handle \`FILE *\`:

- **\`FILE *fopen(const char *filename, const char *mode)\`**:
  - Mode \`"w"\`: Write mode (creates or truncates file).
  - Mode \`"r"\`: Read mode.
  - Mode \`"a"\`: Append mode.
- **\`fprintf(fp, format, ...)\`**: Formatted output to file stream.
- **\`fscanf(fp, format, ...)\`**: Formatted input from file stream.
- **\`fclose(fp)\`**: Flushes buffers and closes file handle.

\`\`\`c
#include <stdio.h>

int main() {
    printf("File I/O operations utilize FILE * handles in <stdio.h>\\n");
    return 0;
}
\`\`\`
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    printf("File I/O operations utilize FILE * handles in <stdio.h>\\n");\n    return 0;\n}`,
    testCases: [
      { id: 't98', description: 'Outputs File I/O explanation', expectedOutput: 'File I/O operations utilize FILE * handles in <stdio.h>\n' }
    ]
  },
  {
    id: 99,
    title: 'Step 99: [P] Write and Read File',
    module: 'Module 8: Structs, Files & Preprocessor',
    moduleId: 8,
    type: 'coding',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    summary: 'Demonstrate writing data stream and closing file handle cleanly.',
    content: `
### File Writing Stream Demonstration
Practice file handle management semantics.

#### Task Instructions
1. Open file \`FILE *fp = fopen("output.txt", "w");\`.
2. Check \`if (fp != NULL)\`:
   - Print \`File opened successfully\\n\` to console.
   - Write formatted line to file using \`fprintf(fp, "Score: %d\\n", 100);\`.
   - Close file stream \`fclose(fp);\`.
`,
    initialCode: `#include <stdio.h>\n\nint main() {\n    // TODO: fopen output.txt in "w" mode\n    // TODO: Write Score: 100 to file and print confirmation\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen("output.txt", "w");\n    if (fp != NULL) {\n        printf("File opened successfully\\n");\n        fprintf(fp, "Score: %d\\n", 100);\n        fclose(fp);\n    }\n    return 0;\n}`,
    hints: ['Check if (fp != NULL)', 'Don\'t forget fclose(fp);.'],
    testCases: [
      { id: 't99', description: 'Prints File opened successfully', expectedOutput: 'File opened successfully\n' }
    ]
  },
  {
    id: 100,
    title: 'Step 100: [P] Capstone Project: Command Line C App',
    module: 'Module 8: Structs, Files & Preprocessor',
    moduleId: 8,
    type: 'coding',
    difficulty: 'Advanced',
    estimatedMinutes: 10,
    summary: 'Build a complete Student Record Management app combining structs, functions, loops, and pointers!',
    content: `
### 🏆 Step 100 Grandmaster Capstone Project!
Congratulations on reaching the final step! Combine everything you have learned: **structs, typedef, functions, pointers, and loops** to build a Student Record Manager.

#### Task Instructions
1. Define a struct:
   \`\`\`c
   typedef struct {
       char name[20];
       int score;
   } StudentRecord;
   \`\`\`
2. Write a function \`void printRecord(const StudentRecord *s)\` that prints:
   \`Student: [name] | Score: [score]\\n\`
3. In \`main()\`:
   - Create a \`StudentRecord\` for \`"Alex"\` with score \`98\`.
   - Pass its address to \`printRecord(&alex);\`.
   - Print \`Congratulations! 100-Step C Curriculum Completed!\\n\`.
`,
    initialCode: `#include <stdio.h>\n\n// TODO: Define typedef struct StudentRecord\n// TODO: Define void printRecord(const StudentRecord *s)\n\nint main() {\n    // TODO: Create Alex record, print, and output congratulations!\n    return 0;\n}`,
    solutionCode: `#include <stdio.h>\n\ntypedef struct {\n    char name[20];\n    int score;\n} StudentRecord;\n\nvoid printRecord(const StudentRecord *s) {\n    printf("Student: %s | Score: %d\\n", s->name, s->score);\n}\n\nint main() {\n    StudentRecord alex = {"Alex", 98};\n    printRecord(&alex);\n    printf("Congratulations! 100-Step C Curriculum Completed!\\n");\n    return 0;\n}`,
    hints: ['Access fields with s->name and s->score inside printRecord.', 'Pass &alex to printRecord.'],
    testCases: [
      { id: 't100', description: 'Prints student record and completion celebration', expectedOutput: 'Student: Alex | Score: 98\nCongratulations! 100-Step C Curriculum Completed!\n' }
    ]
  }
];
