import React from 'react';

// C Syntax Tokenizer for clean dark-mode code syntax highlighting
export function highlightCCode(code: string): React.ReactNode[] {
  const lines = code.split('\n');

  return lines.map((line, lineIdx) => {
    return (
      <div key={lineIdx} className="line min-h-[1.25rem]">
        {tokenizeCLine(line)}
      </div>
    );
  });
}

function tokenizeCLine(line: string): React.ReactNode[] {
  if (!line) return [<span key="empty">&#8203;</span>];

  const elements: React.ReactNode[] = [];
  let remaining = line;
  let keyIndex = 0;

  // C keywords regex
  const keywords = [
    'int', 'char', 'float', 'double', 'void', 'long', 'short', 'unsigned', 'signed',
    'struct', 'typedef', 'enum', 'union', 'const', 'static', 'extern', 'volatile',
    'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default',
    'break', 'continue', 'goto', 'sizeof', 'NULL', 'true', 'false', 'bool'
  ];

  // Common standard C function names
  const stdFunctions = [
    'printf', 'scanf', 'malloc', 'calloc', 'realloc', 'free', 'exit', 'fopen', 'fclose',
    'fprintf', 'fscanf', 'fgets', 'fputs', 'strlen', 'strcpy', 'strncpy', 'strcat',
    'strcmp', 'strncmp', 'atoi', 'atof', 'pow', 'sqrt', 'abs', 'rand', 'srand', 'time'
  ];

  while (remaining.length > 0) {
    // 1. Single-line comment
    if (remaining.startsWith('//')) {
      elements.push(
        <span key={keyIndex++} className="text-slate-500 italic font-medium">
          {remaining}
        </span>
      );
      break;
    }

    // 2. Preprocessor directive (#include, #define, etc.)
    if (remaining.startsWith('#')) {
      const match = remaining.match(/^#\s*[a-zA-Z]+/);
      if (match) {
        elements.push(
          <span key={keyIndex++} className="text-pink-400 font-bold">
            {match[0]}
          </span>
        );
        remaining = remaining.slice(match[0].length);
        continue;
      }
    }

    // 3. Header file include in angle brackets <stdio.h>
    if (remaining.startsWith('<') && remaining.includes('>')) {
      const match = remaining.match(/^<[a-zA-Z0-9_\.]+\.h>/);
      if (match) {
        elements.push(
          <span key={keyIndex++} className="text-emerald-300 font-semibold">
            {match[0]}
          </span>
        );
        remaining = remaining.slice(match[0].length);
        continue;
      }
    }

    // 4. String literals "..."
    if (remaining.startsWith('"')) {
      let endIdx = 1;
      while (endIdx < remaining.length) {
        if (remaining[endIdx] === '"' && remaining[endIdx - 1] !== '\\') {
          endIdx++;
          break;
        }
        endIdx++;
      }
      const strVal = remaining.slice(0, endIdx);
      elements.push(
        <span key={keyIndex++} className="text-amber-300">
          {strVal}
        </span>
      );
      remaining = remaining.slice(endIdx);
      continue;
    }

    // 5. Character literals '...'
    if (remaining.startsWith("'")) {
      let endIdx = 1;
      while (endIdx < remaining.length) {
        if (remaining[endIdx] === "'" && remaining[endIdx - 1] !== '\\') {
          endIdx++;
          break;
        }
        endIdx++;
      }
      const charVal = remaining.slice(0, endIdx);
      elements.push(
        <span key={keyIndex++} className="text-amber-300">
          {charVal}
        </span>
      );
      remaining = remaining.slice(endIdx);
      continue;
    }

    // 6. Number literals
    const numMatch = remaining.match(/^(0x[0-9a-fA-F]+|\d+(\.\d+)?)/);
    if (numMatch && (remaining.length === numMatch[0].length || !/[a-zA-Z_]/.test(remaining[numMatch[0].length]))) {
      elements.push(
        <span key={keyIndex++} className="text-orange-300 font-medium">
          {numMatch[0]}
        </span>
      );
      remaining = remaining.slice(numMatch[0].length);
      continue;
    }

    // 7. Arrow operator -> or Dereference / Address * &
    if (remaining.startsWith('->')) {
      elements.push(
        <span key={keyIndex++} className="text-rose-400 font-bold">
          -&gt;
        </span>
      );
      remaining = remaining.slice(2);
      continue;
    }

    // 8. Word / Identifier
    const wordMatch = remaining.match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
    if (wordMatch) {
      const word = wordMatch[0];
      if (keywords.includes(word)) {
        elements.push(
          <span key={keyIndex++} className="text-purple-400 font-bold">
            {word}
          </span>
        );
      } else if (stdFunctions.includes(word)) {
        elements.push(
          <span key={keyIndex++} className="text-sky-300 font-semibold">
            {word}
          </span>
        );
      } else if (remaining.slice(word.length).trim().startsWith('(')) {
        // User defined function call or definition
        elements.push(
          <span key={keyIndex++} className="text-blue-300 font-semibold">
            {word}
          </span>
        );
      } else {
        // Regular variable / identifier
        elements.push(
          <span key={keyIndex++} className="text-slate-200">
            {word}
          </span>
        );
      }
      remaining = remaining.slice(word.length);
      continue;
    }

    // 9. Pointers / Operators
    const opMatch = remaining.match(/^(\*|&|==|!=|<=|>=|\+=|-=|\*=|\/=|&&|\|\||!|\+|-|\/|%|=|<|>)/);
    if (opMatch) {
      const op = opMatch[0];
      const isPointerOp = op === '*' || op === '&';
      elements.push(
        <span key={keyIndex++} className={isPointerOp ? "text-rose-400 font-bold" : "text-cyan-300 font-medium"}>
          {op}
        </span>
      );
      remaining = remaining.slice(op.length);
      continue;
    }

    // 10. Fallback single character (spaces, brackets, punctuation)
    elements.push(
      <span key={keyIndex++} className="text-slate-300">
        {remaining[0]}
      </span>
    );
    remaining = remaining.slice(1);
  }

  return elements;
}
