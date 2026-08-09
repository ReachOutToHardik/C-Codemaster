import React, { useState, useEffect } from 'react';
import Markdown from 'react-markdown';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  HelpCircle,
  Clock,
  Award,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  FileCode2,
  Bookmark,
  KeyRound,
  Copy,
  Check,
  Download,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Step, UserProgress } from '../types';

interface LessonPanelProps {
  step: Step;
  onNextStep: () => void;
  onPrevStep: () => void;
  onMarkCompleted: (stepId: number) => void;
  isCompleted: boolean;
  progress: UserProgress;
  onToggleBookmark: (stepId: number) => void;
  onLoadSolutionCode?: () => void;
}

export const LessonPanel: React.FC<LessonPanelProps> = ({
  step,
  onNextStep,
  onPrevStep,
  onMarkCompleted,
  isCompleted,
  progress,
  onToggleBookmark,
  onLoadSolutionCode
}) => {
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  // Hints & Answer states
  const [showHints, setShowHints] = useState<boolean>(false);
  const [revealedHintCount, setRevealedHintCount] = useState<number>(1);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [copiedAnswer, setCopiedAnswer] = useState<boolean>(false);

  // Reset states when changing steps
  useEffect(() => {
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setShowHints(false);
    setRevealedHintCount(1);
    setShowAnswer(false);
    setCopiedAnswer(false);
  }, [step.id]);

  const handleQuizSubmit = () => {
    if (selectedQuizOption === null || !step.quiz) return;
    setQuizSubmitted(true);
    if (selectedQuizOption === step.quiz.correctAnswerIndex) {
      onMarkCompleted(step.id);
    }
  };

  const handleCopySolution = () => {
    if (step.solutionCode) {
      navigator.clipboard.writeText(step.solutionCode);
      setCopiedAnswer(true);
      setTimeout(() => setCopiedAnswer(false), 2000);
    }
  };

  const isBookmarked = progress.bookmarkedSteps.includes(step.id);

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 text-slate-800 overflow-y-auto">
      
      {/* Top Bar Header */}
      <div className="p-5 border-b border-slate-200 bg-slate-50/50 sticky top-0 z-10 backdrop-blur-md">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 border border-blue-200">
              Step {step.id} / 100
            </span>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
              {step.module}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleBookmark(step.id)}
              className={`p-1.5 rounded-lg border transition ${
                isBookmarked
                  ? 'bg-amber-50 border-amber-300 text-amber-700'
                  : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50'
              }`}
              title="Bookmark Step"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
            </button>
            <div className="flex items-center gap-1 text-xs text-slate-500 font-medium bg-slate-100 px-2 py-1 rounded-md border border-slate-200/60">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              <span>{step.estimatedMinutes}m</span>
            </div>
          </div>
        </div>

        <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-snug">
          {step.title}
        </h1>

        <div className="flex items-center gap-3 mt-3 text-xs">
          <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] ${
            step.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
            step.difficulty === 'Intermediate' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
            'bg-purple-100 text-purple-800 border border-purple-200'
          }`}>
            {step.difficulty}
          </span>

          {step.type === 'theory' ? (
            <span className="px-2.5 py-0.5 rounded-full font-bold text-[11px] bg-blue-100 text-blue-800 border border-blue-200/80 flex items-center gap-1">
              <span className="font-mono font-black text-blue-700">[T]</span> Theory Lesson
            </span>
          ) : (
            <span className="px-2.5 py-0.5 rounded-full font-bold text-[11px] bg-emerald-100 text-emerald-800 border border-emerald-200/80 flex items-center gap-1">
              <span className="font-mono font-black text-emerald-700">[P]</span> Practical Exercise
            </span>
          )}

          {isCompleted && (
            <span className="flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full text-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Completed
            </span>
          )}
        </div>
      </div>

      {/* Main Theory Content */}
      <div className="p-6 space-y-6 flex-1">
        
        {/* Core Objective Summary Banner */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-sm leading-relaxed flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-900 block mb-0.5 uppercase text-xs tracking-wider">Objective:</span>
            {step.summary}
          </div>
        </div>

        {/* Formatted Content Body */}
        <div className="text-slate-700 text-sm leading-relaxed space-y-2">
          <Markdown
            components={{
              h3: ({ children }) => (
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-5 mb-2 border-b border-slate-200 pb-1.5">
                  {children}
                </h3>
              ),
              h4: ({ children }) => (
                <h4 className="text-sm sm:text-base font-bold text-blue-700 mt-4 mb-2">
                  {children}
                </h4>
              ),
              p: ({ children }) => (
                <p className="text-slate-700 text-sm leading-relaxed my-2">
                  {children}
                </p>
              ),
              code: ({ className, children, ...props }: any) => {
                const match = /language-(\w+)/.exec(className || '');
                if (!className && !match) {
                  return (
                    <code className="bg-slate-100 border border-slate-200/80 px-1.5 py-0.5 rounded text-[12px] font-mono text-blue-700 font-semibold" {...props}>
                      {children}
                    </code>
                  );
                }
                return (
                  <div className="my-3 rounded-xl bg-[#0f172a] border border-slate-800 p-3.5 font-mono text-xs text-blue-300 overflow-x-auto shadow-xs">
                    <code className="block whitespace-pre font-mono" {...props}>
                      {children}
                    </code>
                  </div>
                );
              },
              pre: ({ children }) => <>{children}</>,
              ul: ({ children }) => <ul className="space-y-1.5 my-2 pl-1">{children}</ul>,
              ol: ({ children }) => <ol className="space-y-1.5 my-2 pl-1 list-decimal list-inside text-slate-700 text-sm font-medium">{children}</ol>,
              li: ({ children }) => (
                <li className="text-slate-700 text-sm leading-relaxed flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-2"></span>
                  <span className="flex-1">{children}</span>
                </li>
              ),
              strong: ({ children }) => <strong className="font-bold text-slate-900">{children}</strong>
            }}
          >
            {step.content}
          </Markdown>
        </div>

        {/* Practical Step: Hints & Answer / Solution Section */}
        {((step.hints && step.hints.length > 0) || step.solutionCode) && (
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Exercise Guidance: Hints & Answer</span>
              </div>

              {/* Toggle Controls */}
              <div className="flex items-center gap-2">
                {step.hints && step.hints.length > 0 && (
                  <button
                    onClick={() => setShowHints(!showHints)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 border ${
                      showHints
                        ? 'bg-amber-100 text-amber-800 border-amber-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span>Hints</span>
                    {showHints ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>
                )}

                {step.solutionCode && (
                  <button
                    onClick={() => setShowAnswer(!showAnswer)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 border ${
                      showAnswer
                        ? 'bg-purple-100 text-purple-900 border-purple-300 font-bold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <KeyRound className="w-3.5 h-3.5 text-purple-600" />
                    <span>Answer</span>
                    {showAnswer ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </button>
                )}
              </div>
            </div>

            {/* Revealed Hints Box */}
            {showHints && step.hints && (
              <div className="space-y-3 bg-amber-50/60 p-4 rounded-xl border border-amber-200 animate-in fade-in duration-200">
                <span className="text-xs font-bold text-amber-900 uppercase tracking-wider block">
                  💡 Step-by-Step Hints ({revealedHintCount} of {step.hints.length})
                </span>

                <div className="space-y-2">
                  {step.hints.slice(0, revealedHintCount).map((hintText, hIdx) => (
                    <div key={hIdx} className="p-3 bg-white border border-amber-200 rounded-lg text-xs text-slate-800 leading-relaxed shadow-2xs flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {hIdx + 1}
                      </span>
                      <span>{hintText}</span>
                    </div>
                  ))}
                </div>

                {revealedHintCount < step.hints.length && (
                  <button
                    onClick={() => setRevealedHintCount(prev => prev + 1)}
                    className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition shadow-xs"
                  >
                    Show Next Hint ({revealedHintCount + 1}/{step.hints.length})
                  </button>
                )}
              </div>
            )}

            {/* Revealed Official Answer Box */}
            {showAnswer && step.solutionCode && (
              <div className="space-y-3 bg-purple-50/70 p-4 rounded-xl border border-purple-200 animate-in fade-in duration-200">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-900 uppercase tracking-wider">
                    🔓 Official Reference Answer
                  </span>
                  <span className="text-[10px] text-purple-700 font-medium">
                    Try analyzing before copying!
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0f172a] border border-slate-800 font-mono text-xs text-blue-300 overflow-x-auto max-h-52">
                  <pre className="whitespace-pre font-mono leading-relaxed">
                    {step.solutionCode}
                  </pre>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    onClick={handleCopySolution}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-purple-100/50 text-purple-900 text-xs font-semibold border border-purple-300 transition"
                  >
                    {copiedAnswer ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-purple-600" />}
                    <span>{copiedAnswer ? 'Copied!' : 'Copy Code'}</span>
                  </button>

                  {onLoadSolutionCode && (
                    <button
                      onClick={onLoadSolutionCode}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold transition shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Load Solution into Editor</span>
                    </button>
                  )}
                </div>
              </div>
            )}

          </div>
        )}

        {/* Quick Tip Card */}
        <div className="p-4 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/60">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Pro Tip</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Write clean, modular code with descriptive variable names and ensure all manual memory allocations are freed.
          </p>
        </div>

        {/* Interactive Quiz Section if present */}
        {step.quiz && (
          <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-blue-700 font-bold text-xs uppercase tracking-wider">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Step Quiz: Knowledge Check</span>
            </div>

            <p className="text-sm font-semibold text-slate-900">
              {step.quiz.question}
            </p>

            <div className="space-y-2">
              {step.quiz.options.map((option, oIdx) => {
                const isSelected = selectedQuizOption === oIdx;
                const isCorrect = oIdx === step.quiz?.correctAnswerIndex;
                let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-slate-100/60';

                if (quizSubmitted) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-50 border-rose-300 text-rose-900';
                  }
                } else if (isSelected) {
                  btnStyle = 'bg-blue-50 border-blue-500 text-blue-900 font-bold';
                }

                return (
                  <button
                    key={oIdx}
                    disabled={quizSubmitted}
                    onClick={() => setSelectedQuizOption(oIdx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between shadow-2xs ${btnStyle}`}
                  >
                    <span>{option}</span>
                    {quizSubmitted && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Submit Quiz Button */}
            {!quizSubmitted ? (
              <button
                disabled={selectedQuizOption === null}
                onClick={handleQuizSubmit}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs transition shadow-md shadow-blue-600/10"
              >
                Submit Quiz Answer
              </button>
            ) : (
              <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                selectedQuizOption === step.quiz.correctAnswerIndex
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : 'bg-rose-50 border-rose-300 text-rose-900'
              }`}>
                <span className="font-bold block mb-1">
                  {selectedQuizOption === step.quiz.correctAnswerIndex ? '🎉 Correct Answer!' : '❌ Incorrect'}
                </span>
                {step.quiz.explanation}
              </div>
            )}
          </div>
        )}

      </div>

      {/* Footer Navigation Bar */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/80 sticky bottom-0 flex items-center justify-between gap-3">
        <button
          onClick={onPrevStep}
          disabled={step.id === 1}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-40 text-slate-700 text-xs font-semibold transition shadow-2xs"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous Step
        </button>

        {!isCompleted && step.type === 'theory' && (
          <button
            onClick={() => onMarkCompleted(step.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-md shadow-emerald-600/10"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mark Step Completed
          </button>
        )}

        <button
          onClick={onNextStep}
          disabled={step.id === 100}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-bold transition shadow-md shadow-blue-600/10"
        >
          Next Step
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
