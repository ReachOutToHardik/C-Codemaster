import { ModuleInfo } from '../types';

export const C_MODULES: ModuleInfo[] = [
  {
    id: 1,
    title: 'Module 1: Getting Started',
    description: 'What is C, compilation pipeline, Hello World, program anatomy, compiler errors, comments, and return codes.',
    stepRange: [1, 10],
    iconName: 'Terminal',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Module 2: Variables & Data Types',
    description: 'Variables, memory representation, primitives, sizeof(), format specifiers, integer overflow, const, naming, casting, and macros.',
    stepRange: [11, 25],
    iconName: 'Binary',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    id: 3,
    title: 'Module 3: Operators & Expressions',
    description: 'Arithmetic, relational, logical, assignment, increment/decrement, operator precedence, and bitwise operators.',
    stepRange: [26, 35],
    iconName: 'Calculator',
    color: 'from-emerald-500 to-green-500',
  },
  {
    id: 4,
    title: 'Module 4: Control Flow',
    description: 'If-else chains, ternary operator, switch-case statements, while loops, do-while loops, for loops, break/continue, and nested loops.',
    stepRange: [36, 50],
    iconName: 'GitBranch',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    id: 5,
    title: 'Module 5: Functions',
    description: 'Function decomposition, prototypes, pass-by-value, return values, void functions, variable scope, shadowing, and recursion.',
    stepRange: [51, 63],
    iconName: 'Code2',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 6,
    title: 'Module 6: Arrays & Strings',
    description: '1D/2D arrays, bounds checking, string null terminators, string.h toolkit (strlen, strcpy, strcmp), fgets, and ctype.h.',
    stepRange: [64, 78],
    iconName: 'Layers',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    id: 7,
    title: 'Module 7: Pointers & Memory',
    description: 'Address-of, dereferencing, pass-by-reference, pointer arithmetic, double pointers, dynamic memory (malloc/free), and dangling pointers.',
    stepRange: [79, 92],
    iconName: 'Cpu',
    color: 'from-rose-500 to-pink-500',
  },
  {
    id: 8,
    title: 'Module 8: Structs, Files & Preprocessor',
    description: 'Structs, typedef, arrays of structs, file I/O (fopen, fprintf, fscanf), preprocessor macros, header guards, and Capstone Project.',
    stepRange: [93, 100],
    iconName: 'Database',
    color: 'from-indigo-500 to-blue-600',
  },
];

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  stepRequirement: number;
}

export const C_BADGES: Badge[] = [
  { id: 'c_novice', name: 'Hello C World', description: 'Complete Step 1: Getting Started', icon: '✨', stepRequirement: 1 },
  { id: 'module1_master', name: 'C Fundamentals Scholar', description: 'Complete Module 1 (Steps 1-10)', icon: '📖', stepRequirement: 10 },
  { id: 'module2_virtuoso', name: 'Data Types Dynamo', description: 'Complete Module 2 (Steps 11-25)', icon: '⚡', stepRequirement: 25 },
  { id: 'module3_operator', name: 'Operator Overlord', description: 'Complete Module 3 (Steps 26-35)', icon: '🧮', stepRequirement: 35 },
  { id: 'module4_logic', name: 'Control Flow Captain', description: 'Complete Module 4 (Steps 36-50)', icon: '🔀', stepRequirement: 50 },
  { id: 'module5_function', name: 'Function Architect', description: 'Complete Module 5 (Steps 51-63)', icon: '🏗️', stepRequirement: 63 },
  { id: 'module6_string', name: 'Array & String Artisan', description: 'Complete Module 6 (Steps 64-78)', icon: '🧵', stepRequirement: 78 },
  { id: 'module7_pointer', name: 'Memory Wizard', description: 'Complete Module 7 (Steps 79-92)', icon: '🧠', stepRequirement: 92 },
  { id: 'c_grandmaster', name: '100-Step C Grandmaster', description: 'Complete all 100 steps in C Curriculum', icon: '🏆', stepRequirement: 100 },
];

export const BADGES = C_BADGES;

export const C_CHEAT_SHEET = [
  {
    category: 'Format Specifiers',
    items: [
      { code: '%d or %i', desc: 'Signed integer' },
      { code: '%f', desc: 'Floating-point number (e.g. %.2f for 2 decimals)' },
      { code: '%c', desc: 'Single character' },
      { code: '%s', desc: 'Null-terminated string' },
      { code: '%p', desc: 'Memory address pointer' },
      { code: '%x / %X', desc: 'Hexadecimal integer' },
      { code: '%u', desc: 'Unsigned integer' },
      { code: '%ld / %lf', desc: 'Long int / double precision float' },
    ],
  },
  {
    category: 'Common Standard Libraries',
    items: [
      { code: '#include <stdio.h>', desc: 'Standard Input Output (printf, scanf, fopen, fgets)' },
      { code: '#include <stdlib.h>', desc: 'Standard Utility (malloc, free, exit, rand, atoi)' },
      { code: '#include <string.h>', desc: 'String Functions (strlen, strcpy, strcmp, strcat)' },
      { code: '#include <math.h>', desc: 'Math Functions (pow, sqrt, abs, ceil, floor)' },
      { code: '#include <stdbool.h>', desc: 'Boolean Type support (bool, true, false)' },
    ],
  },
  {
    category: 'Pointers & Memory Quick Ref',
    items: [
      { code: '&variable', desc: 'Address-of operator (returns memory location of variable)' },
      { code: '*pointer', desc: 'Dereference operator (accesses value stored at pointer address)' },
      { code: 'ptr->member', desc: 'Structure pointer arrow operator (shortcut for (*ptr).member)' },
      { code: 'malloc(size)', desc: 'Allocates uninitialized memory on heap' },
      { code: 'free(ptr)', desc: 'Deallocates memory on heap to prevent memory leaks' },
    ],
  },
];
