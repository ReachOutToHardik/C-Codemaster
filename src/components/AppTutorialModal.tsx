import React, { useState } from 'react';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  BookOpen,
  Code2,
  Terminal,
  Cpu,
  Lightbulb,
  CheckCircle2,
  HelpCircle,
  KeyRound,
  Play
} from 'lucide-react';

interface AppTutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStepDrawer?: () => void;
}

export const AppTutorialModal: React.FC<AppTutorialModalProps> = ({
  isOpen,
  onClose,
  onOpenStepDrawer
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);

  if (!isOpen) return null;

  const tourSteps = [
    {
      title: "Welcome to C-Mastery Accelerator! 🚀",
      badge: "Masterclass Introduction",
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      color: "from-blue-600 to-indigo-600",
      description: "Learn low-level C programming through a structured 100-step interactive curriculum. Go from zero to advanced C grandmaster with instant compiler execution, memory visualization, and automated testing.",
      highlights: [
        "10 Modules covering Variables, Loops, Arrays, Strings, Pointers & Structs",
        "Dual Mode: Guided 100-Step Curriculum + Free Compiler Sandbox",
        "Instant in-browser compilation with memory inspection"
      ]
    },
    {
      title: "Step 1: Jump to Any Step & Track Progress 📚",
      badge: "Navigation & Curriculum",
      icon: <BookOpen className="w-6 h-6 text-blue-400" />,
      color: "from-blue-700 to-sky-600",
      description: "Use the top header navigation or click the 'Steps 1/100' drawer button to browse through all 10 modules, filter bookmarked steps, or jump directly to any topic.",
      highlights: [
        "Track total completion percentage & daily activity streak",
        "Bookmark tough steps for quick review anytime",
        "Earn 8 unlocks as you achieve step milestones"
      ]
    },
    {
      title: "Step 2: Read Theory & Take Quizzes 💡",
      badge: "Lesson & Theory Panel",
      icon: <HelpCircle className="w-6 h-6 text-purple-400" />,
      color: "from-purple-600 to-indigo-600",
      description: "The left panel contains clear, formatted lesson explanations with syntax-highlighted code snippets, pro-tips, and interactive knowledge check quizzes.",
      highlights: [
        "Theory steps [T] focus on conceptual deep-dives",
        "Practical steps [P] require writing & validating C code",
        "Instant quiz feedback with explanations"
      ]
    },
    {
      title: "Step 3: C Code Editor & Syntax Highlighting ⚡",
      badge: "Smart Code Editor",
      icon: <Code2 className="w-6 h-6 text-emerald-400" />,
      color: "from-emerald-600 to-teal-600",
      description: "Write C code with real-time syntax highlighting for keywords, pointers (*, &), structs, and functions. Enjoy standard tab key indentation and automatic line numbers.",
      highlights: [
        "Syntax highlighting for C keywords, strings, pointers, and stdio functions",
        "Configure standard input (stdin) for scanf() programs",
        "Reset code to original template anytime"
      ]
    },
    {
      title: "Step 4: Need Help? Hints & Official Answers 🔓",
      badge: "Hints & Solutions",
      icon: <Lightbulb className="w-6 h-6 text-amber-400" />,
      color: "from-amber-600 to-orange-600",
      description: "Stuck on a practical exercise? Use progressive step-by-step hints or reveal the official reference solution with one click to load it directly into your editor.",
      highlights: [
        "Step-by-step hints guide you without giving away everything",
        "Official Answer / Solution loader imports working C code",
        "AI Tutor provides intelligent code analysis when needed"
      ]
    },
    {
      title: "Step 5: Visual Memory Inspector (Stack & Heap) 🧠",
      badge: "Pointers & Memory",
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      color: "from-purple-700 to-pink-600",
      description: "C requires understanding memory. The Memory Layout inspector visualizes stack frames, variable addresses (0x7ffd...), pointer dereferencing (*p), and dynamic heap allocations (malloc/free).",
      highlights: [
        "Watch stack variable addresses update as code runs",
        "Visual arrows highlight pointer dereferencing",
        "Detect heap allocations and memory deallocations"
      ]
    },
    {
      title: "Step 6: Run Program & Validate Test Cases 💻",
      badge: "In-Browser C Compiler",
      icon: <Terminal className="w-6 h-6 text-emerald-400" />,
      color: "from-emerald-700 to-cyan-600",
      description: "Click 'Run Program' to compile and execute C code instantly. On practical coding steps, click 'Validate' to run automated test cases and mark the step completed!",
      highlights: [
        "Fast in-browser execution with real terminal stdout/stderr",
        "Automated test case validator marks steps complete",
        "Full compiler diagnostic messages for syntax errors"
      ]
    }
  ];

  const currentInfo = tourSteps[currentStep];

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-100 relative">
        
        {/* Top Header Card Banner */}
        <div className={`p-6 bg-gradient-to-r ${currentInfo.color} text-white relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white/80 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
              {currentInfo.badge}
            </span>
            <span className="text-white/70 text-xs font-semibold">
              Step {currentStep + 1} of {tourSteps.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/10 rounded-2xl backdrop-blur-xs shrink-0">
              {currentInfo.icon}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              {currentInfo.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          
          <p className="text-slate-300 text-sm leading-relaxed">
            {currentInfo.description}
          </p>

          {/* Highlights List */}
          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-2.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
              Key Highlights:
            </span>
            {currentInfo.highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Step Dots Progress */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {tourSteps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentStep(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentStep
                    ? 'w-6 bg-blue-500'
                    : 'w-2 bg-slate-700 hover:bg-slate-600'
                }`}
              />
            ))}
          </div>

        </div>

        {/* Modal Footer Controls */}
        <div className="p-5 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between gap-3">
          
          <button
            onClick={onClose}
            className="text-xs font-semibold text-slate-400 hover:text-slate-200 transition px-3 py-2"
          >
            Skip Tutorial
          </button>

          <div className="flex items-center gap-2">
            {currentStep > 0 && (
              <button
                onClick={handlePrev}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition border border-slate-700"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            )}

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-lg shadow-blue-600/20"
            >
              <span>{currentStep === tourSteps.length - 1 ? 'Get Started!' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
