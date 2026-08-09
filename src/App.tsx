import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { StepDrawer } from './components/StepDrawer';
import { LessonPanel } from './components/LessonPanel';
import { CodeEditor } from './components/CodeEditor';
import { TerminalPanel } from './components/TerminalPanel';
import { MemoryInspector } from './components/MemoryInspector';
import { CheatSheetModal } from './components/CheatSheetModal';
import { BadgesModal } from './components/BadgesModal';
import { AppTutorialModal } from './components/AppTutorialModal';

import { Step, CompileResult, UserProgress, MemoryVar, VirtualFile, ExecutionStep } from './types';
import { ALL_100_STEPS, getStepById } from './data/c100Steps';
import { C_BADGES } from './data/modulesInfo';
import { runLocalCEngine } from './lib/cEngine';

const LOCAL_STORAGE_PROGRESS_KEY = 'c_codemaster_progress_v1';
const LOCAL_STORAGE_USER_CODE_KEY = 'c_codemaster_user_code_v1';
const LOCAL_STORAGE_TUTORIAL_KEY = 'c_codemaster_seen_tutorial_v1';

export default function App() {
  // Navigation & View Mode
  const [activeTab, setActiveTab] = useState<'guided' | 'sandbox'>('guided');
  const [currentStepId, setCurrentStepId] = useState<number>(1);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState<boolean>(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState<boolean>(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState<boolean>(false);
  const [showMemoryInspector, setShowMemoryInspector] = useState<boolean>(true);

  // User State & Code
  const [code, setCode] = useState<string>('');
  const [stdinInput, setStdinInput] = useState<string>('');
  const [userCodeMap, setUserCodeMap] = useState<Record<number, string>>({});

  // Multi-File Sandbox State
  const [virtualFiles, setVirtualFiles] = useState<VirtualFile[]>([
    {
      id: 'main.c',
      name: 'main.c',
      content: '#include <stdio.h>\n#include "helper.h"\n\nint main() {\n    printf("Max value is %d\\n", MAX_LIMIT);\n    return 0;\n}',
      isMain: true
    },
    {
      id: 'helper.h',
      name: 'helper.h',
      content: '#ifndef HELPER_H\n#define HELPER_H\n\n#define MAX_LIMIT 100\n\n#endif',
      isHeader: true
    }
  ]);
  const [activeFileId, setActiveFileId] = useState<string>('main.c');

  // Interactive Debugger State
  const [isDebugging, setIsDebugging] = useState<boolean>(false);
  const [debugTrace, setDebugTrace] = useState<ExecutionStep[]>([]);
  const [debugStepIndex, setDebugStepIndex] = useState<number>(0);

  // Execution & Diagnostics
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [compileResult, setCompileResult] = useState<CompileResult | null>(null);
  const [testCaseResults, setTestCaseResults] = useState<{ testCase: any; passed: boolean; actualOutput: string }[] | null>(null);
  const [activeMemoryState, setActiveMemoryState] = useState<MemoryVar[] | null>(null);

  // User Progress
  const [progress, setProgress] = useState<UserProgress>({
    completedSteps: [],
    currentStepId: 1,
    bookmarkedSteps: [],
    quizScores: {},
    userCode: {},
    unlockedBadges: [],
    streakDays: 1,
    lastActiveDate: new Date().toISOString().split('T')[0]
  });

  // Resizable Panel States
  const [lessonPanelWidth, setLessonPanelWidth] = useState<number>(38);
  const [terminalHeight, setTerminalHeight] = useState<number>(220);
  const [isDraggingH, setIsDraggingH] = useState<boolean>(false);
  const [isDraggingV, setIsDraggingV] = useState<boolean>(false);

  // Load progress, saved user code, and check tutorial status on mount
  useEffect(() => {
    try {
      const savedProg = localStorage.getItem(LOCAL_STORAGE_PROGRESS_KEY);
      if (savedProg) setProgress(JSON.parse(savedProg));

      const savedCode = localStorage.getItem(LOCAL_STORAGE_USER_CODE_KEY);
      if (savedCode) setUserCodeMap(JSON.parse(savedCode));

      const hasSeenTutorial = localStorage.getItem(LOCAL_STORAGE_TUTORIAL_KEY);
      if (!hasSeenTutorial) setIsTutorialOpen(true);
    } catch (e) {
      console.error('Failed to parse saved state from local storage:', e);
    }
  }, []);

  // Sync current step code when step changes in guided mode
  useEffect(() => {
    if (activeTab === 'guided') {
      const currentStep = getStepById(currentStepId);
      const savedStepCode = userCodeMap[currentStepId];

      if (savedStepCode !== undefined) {
        setCode(savedStepCode);
      } else {
        setCode(currentStep.initialCode || '#include <stdio.h>\n\nint main() {\n    printf("Hello C!\\n");\n    return 0;\n}');
      }

      setCompileResult(null);
      setTestCaseResults(null);
      setIsDebugging(false);
      setActiveMemoryState(currentStep.memorySimulationState || null);
    } else {
      const activeFile = virtualFiles.find(f => f.id === activeFileId);
      if (activeFile) {
        setCode(activeFile.content);
      }
    }
  }, [currentStepId, activeTab, activeFileId]);

  // Handle panel dragging event listeners
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingH) {
        const newWidthPercent = (e.clientX / window.innerWidth) * 100;
        if (newWidthPercent >= 20 && newWidthPercent <= 65) {
          setLessonPanelWidth(newWidthPercent);
        }
      }
      if (isDraggingV) {
        const newHeight = window.innerHeight - e.clientY;
        if (newHeight >= 90 && newHeight <= window.innerHeight * 0.6) {
          setTerminalHeight(newHeight);
        }
      }
    };

    const handleMouseUp = () => {
      setIsDraggingH(false);
      setIsDraggingV(false);
    };

    if (isDraggingH || isDraggingV) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingH, isDraggingV]);

  // Save progress updates to localStorage
  const updateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    setProgress(prev => {
      const next = updater(prev);
      localStorage.setItem(LOCAL_STORAGE_PROGRESS_KEY, JSON.stringify(next));
      return next;
    });
  };

  // Handle user code edits per step/file
  const handleCodeChange = (newCode: string) => {
    setCode(newCode);

    if (activeTab === 'guided') {
      setUserCodeMap(prev => {
        const updated = { ...prev, [currentStepId]: newCode };
        localStorage.setItem(LOCAL_STORAGE_USER_CODE_KEY, JSON.stringify(updated));
        return updated;
      });
    } else {
      setVirtualFiles(prev =>
        prev.map(f => (f.id === activeFileId ? { ...f, content: newCode } : f))
      );
    }
  };

  // Multi-file sandbox handlers
  const handleAddFile = (fileName: string) => {
    const newFile: VirtualFile = {
      id: fileName,
      name: fileName,
      content: fileName.endsWith('.h')
        ? `#ifndef ${fileName.toUpperCase().replace('.', '_')}\n#define ${fileName.toUpperCase().replace('.', '_')}\n\n// Header declarations\n\n#endif`
        : `#include <stdio.h>\n\n// Functions`,
      isHeader: fileName.endsWith('.h')
    };
    setVirtualFiles(prev => [...prev, newFile]);
    setActiveFileId(fileName);
  };

  const handleDeleteFile = (id: string) => {
    setVirtualFiles(prev => prev.filter(f => f.id !== id));
    if (activeFileId === id) {
      setActiveFileId('main.c');
    }
  };

  // Check & unlock badges
  const checkBadgesUnlock = (completedSteps: number[]) => {
    const newlyUnlocked: string[] = [];
    C_BADGES.forEach(badge => {
      if (completedSteps.includes(badge.stepRequirement) && !progress.unlockedBadges.includes(badge.id)) {
        newlyUnlocked.push(badge.id);
      }
    });

    if (newlyUnlocked.length > 0) {
      updateProgress(prev => ({
        ...prev,
        unlockedBadges: [...new Set([...prev.unlockedBadges, ...newlyUnlocked])]
      }));
    }
  };

  const handleMarkCompleted = (stepId: number) => {
    if (!progress.completedSteps.includes(stepId)) {
      const updatedCompleted = [...progress.completedSteps, stepId];
      updateProgress(prev => ({
        ...prev,
        completedSteps: updatedCompleted
      }));
      checkBadgesUnlock(updatedCompleted);
    }
  };

  const handleToggleBookmark = (stepId: number) => {
    updateProgress(prev => {
      const isBookmarked = prev.bookmarkedSteps.includes(stepId);
      return {
        ...prev,
        bookmarkedSteps: isBookmarked
          ? prev.bookmarkedSteps.filter(id => id !== stepId)
          : [...prev.bookmarkedSteps, stepId]
      };
    });
  };

  // 100% Local In-Browser C Execution Engine (Zero AI Dependency)
  const handleRunCode = () => {
    setIsExecuting(true);
    setIsDebugging(false);
    setCompileResult(null);
    setTestCaseResults(null);

    const mainFileContent = activeTab === 'guided'
      ? code
      : (virtualFiles.find(f => f.isMain)?.content || code);

    const result = runLocalCEngine(mainFileContent, stdinInput, activeTab === 'sandbox' ? virtualFiles : undefined, 'main.c');

    setCompileResult(result);
    setIsExecuting(false);

    if (result.memoryState && result.memoryState.length > 0) {
      setActiveMemoryState(result.memoryState);
    } else if (activeTab === 'guided') {
      const step = getStepById(currentStepId);
      setActiveMemoryState(step.memorySimulationState || null);
    }
  };

  // Debugger Execution Step Over
  const handleStartDebugging = () => {
    const mainFileContent = activeTab === 'guided'
      ? code
      : (virtualFiles.find(f => f.isMain)?.content || code);

    const result = runLocalCEngine(mainFileContent, stdinInput, activeTab === 'sandbox' ? virtualFiles : undefined, 'main.c');

    let trace: ExecutionStep[] = result.debugTrace || [];

    // Fallback line-by-line step trace if empty
    if (trace.length === 0) {
      const fileLines = mainFileContent.split('\n');
      let stepCounter = 0;
      fileLines.forEach((lStr, idx) => {
        const trimmed = lStr.trim();
        if (trimmed && !trimmed.startsWith('//') && !trimmed.startsWith('/*')) {
          trace.push({
            stepIndex: stepCounter++,
            lineNumber: idx + 1,
            fileName: 'main.c',
            codeSnippet: trimmed,
            stdoutCumulative: result.stdout || '',
            stdoutDelta: '',
            memoryState: result.memoryState || [],
            description: `Debugging statement on line ${idx + 1}: ${trimmed}`
          });
        }
      });
    }

    if (trace.length > 0) {
      setDebugTrace(trace);
      setDebugStepIndex(0);
      setIsDebugging(true);
      setActiveMemoryState(trace[0].memoryState || result.memoryState || []);
      setCompileResult(result);
    }
  };


  const handleStepOver = () => {
    if (debugStepIndex < debugTrace.length - 1) {
      const nextIndex = debugStepIndex + 1;
      setDebugStepIndex(nextIndex);
      const stepData = debugTrace[nextIndex];
      if (stepData.memoryState) {
        setActiveMemoryState(stepData.memoryState);
      }
    } else {
      setIsDebugging(false);
    }
  };

  const handleStopDebugging = () => {
    setIsDebugging(false);
  };

  // Validate step test cases
  const handleRunTestCases = () => {
    const currentStep = getStepById(currentStepId);
    if (!currentStep.testCases || currentStep.testCases.length === 0) return;

    setIsExecuting(true);
    const result = runLocalCEngine(code, stdinInput);
    setCompileResult(result);

    let allPassed = true;
    const results = currentStep.testCases.map(tc => {
      let passed = false;
      let actualOutput = result.stdout;

      if (tc.expectedOutput) {
        passed = actualOutput.trim() === tc.expectedOutput.trim();
      } else if (tc.requiredPattern) {
        const regex = new RegExp(tc.requiredPattern);
        passed = regex.test(actualOutput);
      }

      if (!passed) allPassed = false;

      return {
        testCase: tc,
        passed,
        actualOutput
      };
    });

    setTestCaseResults(results);
    setIsExecuting(false);

    if (allPassed) {
      handleMarkCompleted(currentStepId);
    }
  };

  const handleResetCode = () => {
    const currentStep = getStepById(currentStepId);
    const defaultCode = currentStep.initialCode || '#include <stdio.h>\n\nint main() {\n    printf("Hello C!\\n");\n    return 0;\n}';
    handleCodeChange(defaultCode);
  };

  const handleLoadSolutionCode = () => {
    const currentStep = getStepById(currentStepId);
    if (currentStep.solutionCode) {
      handleCodeChange(currentStep.solutionCode);
    }
  };

  const handleCloseTutorial = () => {
    setIsTutorialOpen(false);
    localStorage.setItem(LOCAL_STORAGE_TUTORIAL_KEY, 'true');
  };

  const currentStep = getStepById(currentStepId);
  const currentDebugStep = isDebugging && debugTrace.length > 0 ? debugTrace[debugStepIndex] : null;

  return (
    <div className="h-screen w-full bg-slate-100 text-slate-800 flex flex-col font-sans antialiased overflow-hidden selection:bg-blue-100 selection:text-blue-900 select-none">
      
      {/* Header Bar */}
      <Header
        progress={progress}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onOpenCheatSheet={() => setIsCheatSheetOpen(true)}
        onOpenBadges={() => setIsBadgesOpen(true)}
        onOpenTutorial={() => setIsTutorialOpen(true)}
        currentStepId={currentStepId}
      />

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative w-full">
        
        {/* Left Side: Lesson Panel (In Guided Mode) */}
        {activeTab === 'guided' && (
          <section
            className="w-full h-1/2 lg:h-full flex-none overflow-hidden bg-white"
            style={{ width: window.innerWidth >= 1024 ? `${lessonPanelWidth}%` : '100%' }}
          >
            <LessonPanel
              step={currentStep}
              onNextStep={() => setCurrentStepId(prev => Math.min(100, prev + 1))}
              onPrevStep={() => setCurrentStepId(prev => Math.max(1, prev - 1))}
              onMarkCompleted={handleMarkCompleted}
              isCompleted={progress.completedSteps.includes(currentStepId)}
              progress={progress}
              onToggleBookmark={handleToggleBookmark}
              onLoadSolutionCode={handleLoadSolutionCode}
            />
          </section>
        )}

        {/* Draggable Splitter */}
        {activeTab === 'guided' && (
          <div
            onMouseDown={() => setIsDraggingH(true)}
            className={`hidden lg:flex w-2.5 bg-[#0f172a] hover:bg-purple-600/80 cursor-col-resize items-center justify-center border-x border-slate-800 transition-colors z-20 shrink-0 ${
              isDraggingH ? 'bg-purple-600' : ''
            }`}
          >
            <div className="w-1 h-8 rounded-full bg-slate-600/80" />
          </div>
        )}

        {/* Right Side: Interactive C Compiler & Debugger Workspace */}
        <section className="flex-1 flex flex-col h-1/2 lg:h-full min-w-0 overflow-hidden bg-[#0f172a]">
          
          {/* Memory Layout Inspector */}
          {showMemoryInspector && (
            <MemoryInspector memoryState={activeMemoryState} />
          )}

          {/* Monaco Code Editor */}
          <div className="flex-1 min-h-0 overflow-hidden relative">
            <CodeEditor
              code={code}
              setCode={handleCodeChange}
              stdinInput={stdinInput}
              setStdinInput={setStdinInput}
              onRunCode={handleRunCode}
              onRunTestCases={handleRunTestCases}
              onResetCode={handleResetCode}
              onLoadSolutionCode={handleLoadSolutionCode}
              isExecuting={isExecuting}
              showMemoryInspector={showMemoryInspector}
              setShowMemoryInspector={setShowMemoryInspector}
              step={activeTab === 'guided' ? currentStep : undefined}
              virtualFiles={activeTab === 'sandbox' ? virtualFiles : undefined}
              activeFileId={activeFileId}
              onSelectFile={id => setActiveFileId(id)}
              onAddFile={handleAddFile}
              onDeleteFile={handleDeleteFile}
              isDebugging={isDebugging}
              onStartDebugging={handleStartDebugging}
              onStopDebugging={handleStopDebugging}
              onStepOver={handleStepOver}
              currentDebugStep={currentDebugStep}
              totalDebugSteps={debugTrace.length}
            />
          </div>

          {/* Draggable Vertical Splitter for Terminal */}
          <div
            onMouseDown={() => setIsDraggingV(true)}
            className={`h-2 bg-[#0f172a] hover:bg-purple-600/80 cursor-row-resize flex items-center justify-center border-t border-slate-800 transition-colors z-20 shrink-0 ${
              isDraggingV ? 'bg-purple-600' : ''
            }`}
          >
            <div className="h-0.5 w-12 rounded-full bg-slate-600/80" />
          </div>

          {/* Terminal Panel */}
          <div
            className="shrink-0"
            style={{ height: `${terminalHeight}px` }}
          >
            <TerminalPanel
              compileResult={compileResult}
              testCaseResults={testCaseResults}
              currentDebugStep={currentDebugStep}
              isExecuting={isExecuting}
            />
          </div>

        </section>

      </main>

      {/* Drawers & Modals */}
      <StepDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        currentStepId={currentStepId}
        onSelectStep={stepId => setCurrentStepId(stepId)}
        progress={progress}
        onToggleBookmark={handleToggleBookmark}
      />

      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />

      <BadgesModal
        isOpen={isBadgesOpen}
        onClose={() => setIsBadgesOpen(false)}
        progress={progress}
      />

      <AppTutorialModal
        isOpen={isTutorialOpen}
        onClose={handleCloseTutorial}
        onOpenStepDrawer={() => setIsDrawerOpen(true)}
      />

    </div>
  );
}
