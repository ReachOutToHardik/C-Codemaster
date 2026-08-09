import React, { useState, useRef, useEffect } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import {
  Play,
  RotateCcw,
  CheckSquare,
  Terminal,
  Cpu,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  KeyRound,
  Check,
  Copy,
  Download,
  Wand2,
  ZoomIn,
  ZoomOut,
  Bug,
  StepForward,
  Square,
  Plus,
  X,
  FileCode,
  FileText
} from 'lucide-react';
import { Step, VirtualFile, ExecutionStep } from '../types';
import { highlightCCode } from '../utils/cSyntaxHighlighter';

interface CodeEditorProps {
  code: string;
  setCode: (newCode: string) => void;
  stdinInput: string;
  setStdinInput: (val: string) => void;
  onRunCode: () => void;
  onRunTestCases: () => void;
  onResetCode: () => void;
  onLoadSolutionCode?: () => void;
  isExecuting: boolean;
  showMemoryInspector: boolean;
  setShowMemoryInspector: (show: boolean) => void;
  step?: Step;

  // Multi-File Sandbox Props
  virtualFiles?: VirtualFile[];
  activeFileId?: string;
  onSelectFile?: (id: string) => void;
  onAddFile?: (name: string) => void;
  onDeleteFile?: (id: string) => void;

  // Step-by-Step Debugger Props
  isDebugging?: boolean;
  onStartDebugging?: () => void;
  onStopDebugging?: () => void;
  onStepOver?: () => void;
  currentDebugStep?: ExecutionStep | null;
  totalDebugSteps?: number;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  code,
  setCode,
  stdinInput,
  setStdinInput,
  onRunCode,
  onRunTestCases,
  onResetCode,
  onLoadSolutionCode,
  isExecuting,
  showMemoryInspector,
  setShowMemoryInspector,
  step,
  virtualFiles,
  activeFileId,
  onSelectFile,
  onAddFile,
  onDeleteFile,
  isDebugging = false,
  onStartDebugging,
  onStopDebugging,
  onStepOver,
  currentDebugStep,
  totalDebugSteps = 0
}) => {
  const [showStdin, setShowStdin] = useState<boolean>(false);
  const [showHintModal, setShowHintModal] = useState<boolean>(false);
  const [showAnswerModal, setShowAnswerModal] = useState<boolean>(false);
  const [showNewFileModal, setShowNewFileModal] = useState<boolean>(false);
  const [newFileName, setNewFileName] = useState<string>('');
  const [copiedAnswer, setCopiedAnswer] = useState<boolean>(false);
  const [hintIndex, setHintIndex] = useState<number>(0);
  const [fontSize, setFontSize] = useState<number>(14);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const editorRef = useRef<any>(null);
  const decorationsRef = useRef<string[]>([]);

  const lines = code.split('\n');

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    monaco.languages.registerCompletionItemProvider('c', {
      provideCompletionItems: (model, position) => {
        const suggestions = [
          {
            label: 'printf',
            kind: monaco.languages.CompletionItemKind.Function,
            insertText: 'printf("${1:%s}\\n", ${2:var});',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: 'Print formatted string to stdout'
          },
          {
            label: 'scanf',
            kind: monaco.languages.CompletionItemKind.Function,
            insertText: 'scanf("${1:%d}", &${2:var});',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: 'Read formatted input from stdin'
          },
          {
            label: 'main',
            kind: monaco.languages.CompletionItemKind.Snippet,
            insertText: 'int main() {\n    ${1}\n    return 0;\n}',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: 'C main entry point'
          },
          {
            label: 'for',
            kind: monaco.languages.CompletionItemKind.Snippet,
            insertText: 'for (int ${1:i} = 0; ${1:i} < ${2:n}; ${1:i}++) {\n    ${3}\n}',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            documentation: 'For loop statement'
          }
        ];
        return { suggestions };
      }
    });
  };

  // Update line highlight decoration in Monaco when debugging
  useEffect(() => {
    if (editorRef.current && isDebugging && currentDebugStep) {
      const line = Math.max(1, currentDebugStep.lineNumber);
      decorationsRef.current = editorRef.current.deltaDecorations(decorationsRef.current, [
        {
          range: { startLineNumber: line, startColumn: 1, endLineNumber: line, endColumn: 100 },
          options: {
            isWholeLine: true,
            className: 'bg-amber-500/30 border-l-4 border-amber-400 font-bold',
            glyphMarginClassName: 'text-amber-400'
          }
        }
      ]);
      editorRef.current.revealLineInCenter(line);
    } else if (editorRef.current) {
      decorationsRef.current = editorRef.current.deltaDecorations(decorationsRef.current, []);
    }
  }, [isDebugging, currentDebugStep]);

  const handleFormatCode = () => {
    const textToFormat = editorRef.current ? editorRef.current.getValue() : code;
    const formattedLines = textToFormat.split('\n').map((line: string) => line.trimEnd());
    let indentLevel = 0;
    const result: string[] = [];

    formattedLines.forEach((line: string) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('}') || trimmed.startsWith('};')) {
        indentLevel = Math.max(0, indentLevel - 1);
      }
      const indent = '    '.repeat(indentLevel);
      result.push(trimmed ? indent + trimmed : '');
      if (trimmed.endsWith('{')) {
        indentLevel++;
      }
    });

    const newCode = result.join('\n');
    setCode(newCode);
    if (editorRef.current) {
      editorRef.current.setValue(newCode);
    }
  };


  const handleCreateFile = () => {
    if (newFileName.trim() && onAddFile) {
      let finalName = newFileName.trim();
      if (!finalName.endsWith('.c') && !finalName.endsWith('.h')) {
        finalName += '.h';
      }
      onAddFile(finalName);
      setNewFileName('');
      setShowNewFileModal(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#1e293b] border-r border-slate-800 font-mono text-slate-100 relative">
      
      {/* Sandbox Multi-File Tabs (If available) */}
      {virtualFiles && virtualFiles.length > 0 && (
        <div className="h-9 bg-[#0b0f19] border-b border-slate-800 flex items-center px-2 overflow-x-auto gap-1 text-xs shrink-0 select-none">
          {virtualFiles.map(file => {
            const isActive = file.id === activeFileId;
            return (
              <div
                key={file.id}
                onClick={() => onSelectFile && onSelectFile(file.id)}
                className={`flex items-center gap-2 px-3 py-1 rounded-t-lg font-sans text-xs cursor-pointer border-t border-x transition ${
                  isActive
                    ? 'bg-[#1e293b] text-emerald-400 border-slate-700 font-bold'
                    : 'bg-[#0f172a] text-slate-400 hover:text-slate-200 border-slate-800'
                }`}
              >
                {file.name.endsWith('.h') ? <FileText className="w-3.5 h-3.5 text-amber-400" /> : <FileCode className="w-3.5 h-3.5 text-emerald-400" />}
                <span>{file.name}</span>
                {!file.isMain && onDeleteFile && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteFile(file.id);
                    }}
                    className="text-slate-500 hover:text-red-400 p-0.5 rounded"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}

          {onAddFile && (
            <button
              onClick={() => setShowNewFileModal(true)}
              className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition flex items-center gap-1 text-[11px] font-sans px-2 border border-slate-700"
              title="Create new header or source file"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-400" />
              <span>New File</span>
            </button>
          )}
        </div>
      )}

      {/* Editor Top Control Bar */}
      <div className="h-11 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between px-3 sm:px-4 overflow-x-auto gap-2 shrink-0 select-none">
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            main.c
          </span>
          
          {/* Format Code button */}
          <button
            onClick={handleFormatCode}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-sans font-medium transition flex items-center gap-1 border border-slate-700"
            title="Format C source code"
          >
            <Wand2 className="w-3 h-3 text-emerald-400" />
            <span className="hidden sm:inline">Format</span>
          </button>

          {/* Font Size controls */}
          <div className="hidden md:flex items-center gap-1 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-[11px]">
            <button onClick={() => setFontSize(prev => Math.max(10, prev - 1))} className="text-slate-400 hover:text-white">
              <ZoomOut className="w-3 h-3" />
            </button>
            <span className="text-[10px] text-slate-400 font-mono w-4 text-center">{fontSize}</span>
            <button onClick={() => setFontSize(prev => Math.min(22, prev + 1))} className="text-slate-400 hover:text-white">
              <ZoomIn className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Primary Execution & Debugger Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* Debugger Controls */}
          {isDebugging ? (
            <div className="flex items-center gap-1.5 bg-amber-950/80 border border-amber-500/50 p-1 rounded-lg">
              <button
                onClick={onStepOver}
                className="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-500 text-white text-xs font-sans font-bold flex items-center gap-1 transition"
                title="Step Over (Next C Line)"
              >
                <StepForward className="w-3.5 h-3.5 fill-white" />
                <span>Next Line</span>
              </button>
              <span className="text-[10px] font-mono text-amber-300 px-1">
                Step {(currentDebugStep?.stepIndex || 0) + 1} / {totalDebugSteps}
              </span>
              <button
                onClick={onStopDebugging}
                className="p-1 rounded bg-slate-800 hover:bg-red-900 text-slate-300 hover:text-red-200 transition"
                title="Stop Debugger"
              >
                <Square className="w-3.5 h-3.5 fill-red-400 text-red-400" />
              </button>
            </div>
          ) : (
            <button
              onClick={onStartDebugging}
              className="px-2.5 py-1 rounded-md bg-amber-950/70 hover:bg-amber-900/80 text-amber-300 border border-amber-500/40 text-xs font-sans font-semibold transition flex items-center gap-1.5 cursor-pointer"
              title="Start Line-by-Line Interactive Debugger"
            >
              <Bug className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Debugger</span>
            </button>
          )}

          {/* Hint Option Button */}
          {step && step.hints && step.hints.length > 0 && (
            <button
              onClick={() => {
                setHintIndex(0);
                setShowHintModal(true);
              }}
              className="px-2.5 py-1 rounded-md bg-amber-950/70 hover:bg-amber-900/80 text-amber-300 border border-amber-500/40 text-xs font-sans font-semibold transition flex items-center gap-1.5"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
              <span>Hint</span>
            </button>
          )}

          {/* Answer / Solution Option Button */}
          {step && step.solutionCode && (
            <button
              onClick={() => setShowAnswerModal(true)}
              className="px-2.5 py-1 rounded-md bg-purple-950/70 hover:bg-purple-900/80 text-purple-300 border border-purple-500/40 text-xs font-sans font-semibold transition flex items-center gap-1.5"
            >
              <KeyRound className="w-3.5 h-3.5 text-purple-400" />
              <span>Answer</span>
            </button>
          )}

          {/* Stdin Toggle */}
          <button
            onClick={() => setShowStdin(!showStdin)}
            className={`px-2.5 py-1 rounded-md text-xs font-sans font-medium transition flex items-center gap-1.5 border ${
              stdinInput || showStdin
                ? 'bg-blue-950 border-blue-500/50 text-blue-300'
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">stdin</span>
            {showStdin ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {/* Memory Inspector Toggle */}
          <button
            onClick={() => setShowMemoryInspector(!showMemoryInspector)}
            className={`px-2.5 py-1 rounded-md text-xs font-sans font-medium transition flex items-center gap-1.5 border ${
              showMemoryInspector
                ? 'bg-purple-950 border-purple-500/50 text-purple-300'
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden lg:inline">Memory Layout</span>
          </button>

          {/* Reset Code */}
          <button
            onClick={onResetCode}
            className="p-1.5 rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Validate Test Cases if coding step */}
          {step && step.testCases && step.testCases.length > 0 && (
            <button
              onClick={onRunTestCases}
              className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-sans font-bold transition shadow-sm shadow-blue-600/20"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>Validate</span>
            </button>
          )}

          {/* Run Code */}
          <button
            onClick={onRunCode}
            disabled={isExecuting}
            className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-3.5 py-1 rounded-full shadow-lg shadow-emerald-500/20 text-xs font-sans uppercase tracking-wider transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>{isExecuting ? 'Compiling...' : 'Run'}</span>
          </button>

        </div>
      </div>

      {/* Stdin Drawer */}
      {showStdin && (
        <div className="p-3 bg-[#0f172a] border-b border-slate-800 text-xs font-sans space-y-1.5 shrink-0">
          <label className="text-slate-400 font-semibold flex items-center justify-between">
            <span>Standard Input (stdin for scanf)</span>
            <span className="text-[10px] text-slate-500 font-mono">space/newline separated values</span>
          </label>
          <input
            type="text"
            value={stdinInput}
            onChange={e => setStdinInput(e.target.value)}
            placeholder="e.g. 42 100 John"
            className="w-full bg-[#1e293b] border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-blue-300 font-mono placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      )}

      {/* Main Monaco Editor Canvas */}
      <div className="flex-1 relative overflow-hidden flex bg-[#1e293b]">
        <Editor
          height="100%"
          defaultLanguage="c"
          language="c"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || '')}
          onMount={handleEditorDidMount}
          options={{
            fontSize: fontSize,
            tabSize: 4,
            minimap: { enabled: false },
            automaticLayout: true,
            scrollBeyondLastLine: false,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            renderLineHighlight: 'all',
            bracketPairColorization: { enabled: true },
            autoClosingBrackets: 'always',
            autoClosingQuotes: 'always',
            formatOnPaste: true,
            formatOnType: true,
            padding: { top: 12, bottom: 12 }
          }}
        />
      </div>

      {/* New File Modal */}
      {showNewFileModal && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs z-40 flex items-center justify-center p-4 font-sans">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileCode className="w-4 h-4 text-emerald-400" />
                <span>Create New C Header/Source File</span>
              </h3>
              <button onClick={() => setShowNewFileModal(false)} className="text-slate-400 hover:text-white text-xs">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-slate-400 font-medium">Filename (e.g. helper.h or structs.c)</label>
              <input
                type="text"
                value={newFileName}
                onChange={e => setNewFileName(e.target.value)}
                placeholder="helper.h"
                className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-3 py-2 text-xs text-emerald-300 font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowNewFileModal(false)} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold">
                Cancel
              </button>
              <button onClick={handleCreateFile} className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold">
                Create File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hint Modal */}
      {showHintModal && step && step.hints && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs z-40 flex items-center justify-center p-4 font-sans">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Lightbulb className="w-4 h-4 fill-amber-400/20" />
                <span>Step {step.id} Hint ({hintIndex + 1} of {step.hints.length})</span>
              </div>
              <button onClick={() => setShowHintModal(false)} className="text-slate-400 hover:text-slate-200 text-xs px-2 py-1 bg-slate-800 rounded-md">
                Close
              </button>
            </div>
            <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-200 text-sm leading-relaxed">
              {step.hints[hintIndex]}
            </div>
            <div className="flex items-center justify-between pt-2">
              <button
                disabled={hintIndex === 0}
                onClick={() => setHintIndex(prev => prev - 1)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 disabled:opacity-40 text-xs font-semibold text-slate-300"
              >
                Previous Hint
              </button>
              {hintIndex < step.hints.length - 1 ? (
                <button onClick={() => setHintIndex(prev => prev + 1)} className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition">
                  Next Hint
                </button>
              ) : (
                <button onClick={() => setShowHintModal(false)} className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-bold">
                  Got It!
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Answer Modal */}
      {showAnswerModal && step && step.solutionCode && (
        <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs z-40 flex items-center justify-center p-4 font-sans">
          <div className="w-full max-w-lg bg-slate-900 border border-purple-500/30 rounded-2xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
                <KeyRound className="w-4 h-4" />
                <span>Official Solution Code</span>
              </div>
              <button onClick={() => setShowAnswerModal(false)} className="text-slate-400 hover:text-slate-200 text-xs px-2 py-1 bg-slate-800 rounded-md">
                Close
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0f172a] border border-slate-800 font-mono text-xs text-blue-300 overflow-x-auto max-h-56">
              <pre className="whitespace-pre font-mono leading-relaxed">{step.solutionCode}</pre>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2">
              <button onClick={() => { navigator.clipboard.writeText(step.solutionCode!); setCopiedAnswer(true); setTimeout(() => setCopiedAnswer(false), 2000); }} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition border border-slate-700">
                {copiedAnswer ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedAnswer ? 'Copied!' : 'Copy Code'}</span>
              </button>
              <button onClick={() => { if (onLoadSolutionCode) onLoadSolutionCode(); setShowAnswerModal(false); }} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition shadow-md shadow-purple-600/20">
                <Download className="w-3.5 h-3.5" />
                <span>Load Solution into Editor</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
