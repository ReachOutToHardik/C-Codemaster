import { CompileResult, MemoryVar, VirtualFile, ExecutionStep } from '../types';

/**
 * Lightweight in-browser C Interpreter & Virtual Execution Engine.
 * Evaluates core C code constructs, handles multi-file headers, tracks memory variables,
 * and generates step-by-step execution traces for visual debugging.
 */
export function runLocalCEngine(
  code: string,
  stdinInput: string = '',
  virtualFiles?: VirtualFile[],
  activeFileName: string = 'main.c'
): CompileResult {
  const stdout: string[] = [];
  const stderr: string[] = [];
  const memoryState: MemoryVar[] = [];
  const debugTrace: ExecutionStep[] = [];
  const lineErrors: { line: number; message: string }[] = [];

  // 1. Resolve Multi-File Header #includes (e.g., #include "helper.h")
  let fullCode = code;
  if (virtualFiles && virtualFiles.length > 0) {
    virtualFiles.forEach(file => {
      if (file.name !== activeFileName) {
        const includeRegex = new RegExp(`#include\\s*["<]${file.name}[">]`, 'g');
        fullCode = fullCode.replace(includeRegex, `// --- Included ${file.name} ---\n${file.content}\n// --- End ${file.name} ---`);
      }
    });
  }

  const lines = fullCode.split('\n');

  // Check main function existence
  if (!fullCode.includes('main')) {
    return {
      status: 'compile_error',
      stdout: '',
      stderr: 'error: undefined reference to `main`\nld returned 1 exit status',
      exitCode: 1,
      lineErrors: [{ line: 1, message: 'Missing main() function entry point' }]
    };
  }

  // Check matching braces
  let braceCount = 0;
  for (let i = 0; i < fullCode.length; i++) {
    if (fullCode[i] === '{') braceCount++;
    if (fullCode[i] === '}') braceCount--;
  }
  if (braceCount !== 0) {
    return {
      status: 'compile_error',
      stdout: '',
      stderr: 'error: expected \'}\' or \';\' before end of input (mismatched curly braces)',
      exitCode: 1,
      lineErrors: [{ line: lines.length, message: 'Unbalanced curly braces in C file' }]
    };
  }

  // Check basic semicolon syntax
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (
      trimmed &&
      !trimmed.startsWith('#') &&
      !trimmed.startsWith('//') &&
      !trimmed.startsWith('/*') &&
      !trimmed.endsWith('{') &&
      !trimmed.endsWith('}') &&
      !trimmed.startsWith('if') &&
      !trimmed.startsWith('else') &&
      !trimmed.startsWith('for') &&
      !trimmed.startsWith('while') &&
      !trimmed.startsWith('int main') &&
      !trimmed.startsWith('void main') &&
      !trimmed.endsWith(';') &&
      !trimmed.endsWith(':')
    ) {
      lineErrors.push({ line: index + 1, message: "expected ';' before token" });
    }
  });

  if (lineErrors.length > 0) {
    return {
      status: 'compile_error',
      stdout: '',
      stderr: lineErrors.map(e => `line ${e.line}: error: ${e.message}`).join('\n'),
      exitCode: 1,
      lineErrors
    };
  }

  // Variable environment map
  const varsMap: Map<string, { type: string; val: any; addr: string; pointsTo?: string; scope?: string }> = new Map();
  let baseAddr = 0x7fff5fb0;

  function getNextAddr() {
    baseAddr += 4;
    return '0x' + baseAddr.toString(16);
  }

  const inputBuffer = stdinInput.split(/\s+/).filter(Boolean);
  let inputIdx = 0;

  try {
    let currentStepIndex = 0;
    let insideMain = false;

    const recordStepTrace = (lineNum: number, snippet: string, desc: string, deltaOutput: string = '') => {
      const currentMem: MemoryVar[] = [];
      varsMap.forEach((data, name) => {
        currentMem.push({
          name,
          type: data.type,
          address: data.addr,
          value: String(data.val),
          pointsTo: data.pointsTo,
          isPointer: data.type.includes('*'),
          scope: data.scope || 'stack (main)'
        });
      });

      debugTrace.push({
        stepIndex: currentStepIndex++,
        lineNumber: lineNum,
        fileName: activeFileName,
        codeSnippet: snippet,
        stdoutCumulative: stdout.join(''),
        stdoutDelta: deltaOutput,
        memoryState: currentMem,
        description: desc
      });
    };

    // Iterate line-by-line through the actual file lines (exact 1-based line numbers matching Monaco Editor)
    for (let lIdx = 0; lIdx < lines.length; lIdx++) {
      const lineNum = lIdx + 1;
      const rawLine = lines[lIdx];
      const trimmed = rawLine.trim();

      if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*')) {
        continue;
      }

      if (trimmed.includes('main') && trimmed.includes('{')) {
        insideMain = true;
        recordStepTrace(lineNum, trimmed, 'Entered main() function entry point.');
        continue;
      }

      if (insideMain && (trimmed === '}' || trimmed.startsWith('return'))) {
        if (trimmed.startsWith('return')) {
          recordStepTrace(lineNum, trimmed, 'Return statement reached. Returning from main().');
        }
        insideMain = false;
        continue;
      }

      if (!insideMain && !trimmed.startsWith('#')) {
        continue;
      }

      // 1. Variable Declarations: int x = 10; float f = 3.14; int *ptr = &x;
      const declMatch = trimmed.match(/^(int|float|double|char)\s+(\*?)([a-zA-Z_][a-zA-Z0-9_]*)(?:\s*=\s*(.+))?;/);
      if (declMatch) {
        const [, vType, isPtr, vName, rawInit] = declMatch;
        const fullType = isPtr ? `${vType}*` : vType;
        const addr = getNextAddr();
        let val: any = isPtr ? 'NULL' : 0;
        let pointsTo: string | undefined = undefined;

        if (rawInit) {
          const initClean = rawInit.trim();
          if (isPtr) {
            if (initClean.startsWith('&')) {
              const targetVar = initClean.slice(1).trim();
              if (varsMap.has(targetVar)) {
                val = varsMap.get(targetVar)!.addr;
                pointsTo = targetVar;
              } else {
                val = '0x' + Math.floor(Math.random() * 0xffff).toString(16);
              }
            } else {
              val = evalMathExpr(initClean, varsMap);
            }
          } else {
            val = evalMathExpr(initClean, varsMap);
            if (vType === 'char' && typeof val === 'string') {
              val = val.replace(/^'|'$/g, '');
            }
          }
        }

        varsMap.set(vName, { type: fullType, val, addr, pointsTo, scope: 'stack (main)' });
        recordStepTrace(lineNum, trimmed, `Declared variable '${vName}' (${fullType}) = ${val}`);
        continue;
      }

      // 2. Pointer dereference assignment (*ptr = 100;)
      const ptrAssignMatch = trimmed.match(/^\*([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+);/);
      if (ptrAssignMatch) {
        const [, ptrName, expr] = ptrAssignMatch;
        if (varsMap.has(ptrName)) {
          const ptrVar = varsMap.get(ptrName)!;
          if (ptrVar.pointsTo && varsMap.has(ptrVar.pointsTo)) {
            const newVal = evalMathExpr(expr, varsMap);
            const target = varsMap.get(ptrVar.pointsTo)!;
            target.val = newVal;
            recordStepTrace(lineNum, trimmed, `Dereferenced pointer '*${ptrName}', updated target '${ptrVar.pointsTo}' to ${newVal}`);
          }
        }
        continue;
      }

      // Variable assignment (x = 20;)
      const assignMatch = trimmed.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+);/);
      if (assignMatch) {
        const [, vName, expr] = assignMatch;
        if (varsMap.has(vName)) {
          const vObj = varsMap.get(vName)!;
          if (expr.trim().startsWith('&')) {
            const targetVar = expr.trim().slice(1).trim();
            if (varsMap.has(targetVar)) {
              vObj.val = varsMap.get(targetVar)!.addr;
              vObj.pointsTo = targetVar;
              recordStepTrace(lineNum, trimmed, `Assigned pointer '${vName}' to address of '${targetVar}'`);
            }
          } else {
            vObj.val = evalMathExpr(expr, varsMap);
            recordStepTrace(lineNum, trimmed, `Updated '${vName}' to ${vObj.val}`);
          }
        }
        continue;
      }

      // 3. scanf("%d", &var)
      const scanfMatch = trimmed.match(/scanf\s*\(\s*"([^"]+)"\s*,\s*(.+)\s*\)\s*;/);
      if (scanfMatch) {
        const [, fmt, argsStr] = scanfMatch;
        const argVars = argsStr.split(',').map(s => s.trim().replace(/^&/, ''));

        argVars.forEach(vName => {
          if (varsMap.has(vName)) {
            const valFromInput = inputBuffer[inputIdx++] || '0';
            const vObj = varsMap.get(vName)!;
            if (vObj.type === 'int') vObj.val = parseInt(valFromInput, 10) || 0;
            else if (vObj.type === 'float' || vObj.type === 'double') vObj.val = parseFloat(valFromInput) || 0.0;
            else vObj.val = valFromInput;
          }
        });
        recordStepTrace(lineNum, trimmed, `Read stdin into ${argVars.join(', ')}`);
        continue;
      }

      // 4. printf("...", args)
      const printfMatch = trimmed.match(/printf\s*\(\s*(".*?")(?:\s*,\s*(.+))?\s*\)\s*;/s);
      if (printfMatch) {
        let fmtString = printfMatch[1].slice(1, -1);
        const argsRaw = printfMatch[2] ? splitArgs(printfMatch[2]) : [];

        let formatted = fmtString.replace(/\\n/g, '\n').replace(/\\t/g, '\t');

        const argValues = argsRaw.map(arg => {
          const cleanArg = arg.trim();
          if (cleanArg.startsWith('&')) {
            const target = cleanArg.slice(1).trim();
            return varsMap.has(target) ? varsMap.get(target)!.addr : '0x7fff5f00';
          }
          if (cleanArg.startsWith('*')) {
            const pName = cleanArg.slice(1).trim();
            if (varsMap.has(pName)) {
              const pVar = varsMap.get(pName)!;
              if (pVar.pointsTo && varsMap.has(pVar.pointsTo)) {
                return varsMap.get(pVar.pointsTo)!.val;
              }
            }
          }
          return evalMathExpr(cleanArg, varsMap);
        });

        let argIndex = 0;
        formatted = formatted.replace(/%(\.\d+)?([difscpx%])/g, (match, precision, specifier) => {
          if (specifier === '%') return '%';
          if (argIndex >= argValues.length) return match;

          const val = argValues[argIndex++];
          if (specifier === 'd' || specifier === 'i') {
            return Math.floor(Number(val) || 0).toString();
          } else if (specifier === 'f') {
            const num = Number(val) || 0;
            return precision ? num.toFixed(parseInt(precision.replace('.', ''), 10)) : num.toFixed(6);
          } else if (specifier === 's') {
            return String(val);
          } else if (specifier === 'c') {
            return typeof val === 'number' ? String.fromCharCode(val) : String(val)[0] || '';
          } else if (specifier === 'p' || specifier === 'x') {
            return String(val).startsWith('0x') ? String(val) : '0x' + (Number(val) || 0).toString(16);
          }
          return String(val);
        });

        stdout.push(formatted);
        recordStepTrace(lineNum, trimmed, `Printed output to stdout: ${JSON.stringify(formatted)}`, formatted);
        continue;
      }

      // Default fallback step trace for any statement inside main
      if (insideMain) {
        recordStepTrace(lineNum, trimmed, `Executing C line ${lineNum}: ${trimmed}`);
      }
    }

    // Convert internal variables map to MemoryVar list
    varsMap.forEach((data, name) => {
      memoryState.push({
        name,
        type: data.type,
        address: data.addr,
        value: String(data.val),
        pointsTo: data.pointsTo,
        isPointer: data.type.includes('*'),
        scope: data.scope || 'stack (main)'
      });
    });

    return {
      status: 'success',
      stdout: stdout.join(''),
      stderr: '',
      exitCode: 0,
      memoryState,
      debugTrace
    };
  } catch (err: any) {
    return {
      status: 'runtime_error',
      stdout: stdout.join(''),
      stderr: `Runtime exception: ${err.message || 'Execution error'}`,
      exitCode: 1,
      memoryState,
      debugTrace
    };
  }
}

function evalMathExpr(expr: string, varsMap: Map<string, { type: string; val: any; addr: string }>): any {
  let clean = expr.trim();
  if (clean.startsWith('"') && clean.endsWith('"')) {
    return clean.slice(1, -1);
  }
  if (clean.startsWith("'") && clean.endsWith("'")) {
    return clean.slice(1, -1);
  }

  varsMap.forEach((vObj, vName) => {
    const reg = new RegExp(`\\b${vName}\\b`, 'g');
    const valRep = typeof vObj.val === 'string' ? `'${vObj.val}'` : vObj.val;
    clean = clean.replace(reg, String(valRep));
  });

  try {
    const sanitized = clean.replace(/[^0-9+\-*/().%<>=!&|' \t]/g, '');
    if (sanitized) {
      // eslint-disable-next-line no-eval
      return Function(`"use strict"; return (${sanitized})`)();
    }
  } catch (e) {
    // fallback
  }
  return clean;
}

function splitArgs(argsStr: string): string[] {
  const args: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < argsStr.length; i++) {
    const char = argsStr[i];
    if (char === '"' && argsStr[i - 1] !== '\\') {
      inQuotes = !inQuotes;
    }
    if (char === ',' && !inQuotes) {
      args.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim()) {
    args.push(current.trim());
  }
  return args;
}
