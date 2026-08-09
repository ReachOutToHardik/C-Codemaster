import React, { useState } from 'react';
import {
  Terminal,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Copy,
  Check,
  Bug
} from 'lucide-react';
import { CompileResult, TestCase, ExecutionStep } from '../types';

interface TerminalPanelProps {
  compileResult: CompileResult | null;
  testCaseResults: { testCase: TestCase; passed: boolean; actualOutput: string }[] | null;
  currentDebugStep?: ExecutionStep | null;
  isExecuting: boolean;
}

export const TerminalPanel: React.FC<TerminalPanelProps> = ({
  compileResult,
  testCaseResults,
  currentDebugStep,
  isExecuting
}) => {
  const [activeTab, setActiveTab] = useState<'terminal' | 'tests' | 'debug'>('terminal');
  const [copied, setCopied] = useState(false);

  const handleCopyOutput = () => {
    if (!compileResult) return;
    navigator.clipboard.writeText(compileResult.stdout || compileResult.stderr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#0f172a] text-slate-100 font-mono border-t border-slate-700">
      
      {/* Terminal Header Tabs */}
      <div className="h-8 bg-slate-800/60 border-b border-slate-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-1">
          
          <button
            onClick={() => setActiveTab('terminal')}
            className={`flex items-center gap-2 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest transition ${
              activeTab === 'terminal'
                ? 'bg-[#0f172a] text-emerald-400 border border-slate-700'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5 text-blue-400" />
            <span>Output Console</span>
            {compileResult && (
              <span className={`w-2 h-2 rounded-full ${compileResult.exitCode === 0 ? 'bg-emerald-400' : 'bg-rose-400'}`} />
            )}
          </button>

          {testCaseResults && (
            <button
              onClick={() => setActiveTab('tests')}
              className={`flex items-center gap-2 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest transition ${
                activeTab === 'tests'
                  ? 'bg-[#0f172a] text-emerald-400 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tests ({testCaseResults.filter(t => t.passed).length}/{testCaseResults.length})</span>
            </button>
          )}

          {currentDebugStep && (
            <button
              onClick={() => setActiveTab('debug')}
              className={`flex items-center gap-2 px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest transition ${
                activeTab === 'debug'
                  ? 'bg-[#0f172a] text-amber-400 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bug className="w-3.5 h-3.5 text-amber-400" />
              <span>Debug Trace</span>
            </button>
          )}

        </div>

        {compileResult && (
          <button
            onClick={handleCopyOutput}
            className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition"
            title="Copy Terminal Output"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Content Body */}
      <div className="flex-1 p-4 overflow-y-auto text-xs leading-relaxed space-y-3 font-mono bg-[#0f172a]">
        
        {isExecuting ? (
          <div className="flex items-center gap-3 text-emerald-400 py-4">
            <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
            <span>$ gcc main.c -o main &amp;&amp; ./main</span>
          </div>
        ) : activeTab === 'terminal' ? (
          compileResult ? (
            <div className="space-y-2">
              <div className="text-emerald-400">$ gcc main.c -o main</div>
              <div className="text-emerald-400">$ ./main</div>

              {/* Stdout Output */}
              {compileResult.stdout && (
                <div className="text-slate-300 font-mono whitespace-pre-wrap select-text pl-2 border-l-2 border-emerald-500/50">
                  {compileResult.stdout}
                </div>
              )}

              {/* Stderr Errors */}
              {compileResult.stderr && (
                <div className="space-y-1 my-2">
                  <div className="text-[10px] text-rose-400 uppercase tracking-wider font-semibold font-sans flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Compiler Error / Diagnostic</span>
                  </div>
                  <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-900/60 text-rose-200 font-mono whitespace-pre-wrap select-text">
                    {compileResult.stderr}
                  </div>
                </div>
              )}

              {/* Process Status Line */}
              <div className="text-slate-500 pt-2 italic text-[11px]">
                -- Program finished with exit code {compileResult.exitCode} --
              </div>
            </div>
          ) : (
            <div className="text-slate-500 py-6 text-center font-sans text-xs">
              Press <strong className="text-emerald-400 font-mono">Run</strong> or <strong className="text-amber-400 font-mono">Debugger</strong> to execute code
            </div>
          )
        ) : activeTab === 'tests' ? (
          testCaseResults && (
            <div className="space-y-3 font-sans">
              {testCaseResults.map((tr, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border transition ${
                    tr.passed
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                      : 'bg-rose-950/20 border-rose-500/30 text-rose-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold text-xs mb-1">
                    <div className="flex items-center gap-2">
                      {tr.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-400" />
                      )}
                      <span>Test Case #{idx + 1}: {tr.testCase.description}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${tr.passed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                      {tr.passed ? 'PASSED' : 'FAILED'}
                    </span>
                  </div>

                  {tr.testCase.expectedOutput && (
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                      <div className="p-2 rounded bg-[#0f172a] border border-slate-800">
                        <span className="text-[10px] text-slate-500 block font-sans">Expected Output:</span>
                        <pre className="text-emerald-300">{tr.testCase.expectedOutput}</pre>
                      </div>
                      <div className="p-2 rounded bg-[#0f172a] border border-slate-800">
                        <span className="text-[10px] text-slate-500 block font-sans">Actual Output:</span>
                        <pre className={tr.passed ? 'text-emerald-300' : 'text-rose-300'}>{tr.actualOutput || '(none)'}</pre>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        ) : (
          currentDebugStep && (
            <div className="p-3.5 rounded-lg bg-amber-950/30 border border-amber-500/40 text-amber-200 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between border-b border-amber-500/30 pb-2">
                <span className="font-bold text-amber-300 flex items-center gap-2">
                  <Bug className="w-4 h-4 text-amber-400" />
                  Line {currentDebugStep.lineNumber}: {currentDebugStep.codeSnippet}
                </span>
                <span className="text-[10px] bg-slate-900 px-2 py-0.5 rounded text-amber-400">Step #{currentDebugStep.stepIndex + 1}</span>
              </div>
              <p className="text-slate-300 font-sans text-xs">{currentDebugStep.description}</p>
              {currentDebugStep.stdoutCumulative && (
                <div className="pt-2 border-t border-amber-500/20">
                  <span className="text-[10px] text-slate-400 font-sans block">Console Output so far:</span>
                  <pre className="text-emerald-400 font-mono">{currentDebugStep.stdoutCumulative}</pre>
                </div>
              )}
            </div>
          )
        )}

      </div>
    </div>
  );
};
