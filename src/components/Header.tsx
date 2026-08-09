import React from 'react';
import {
  Code2,
  Trophy,
  BookOpen,
  Search,
  Flame,
  Terminal,
  HelpCircle
} from 'lucide-react';
import { UserProgress } from '../types';

interface HeaderProps {
  progress: UserProgress;
  activeTab: 'guided' | 'sandbox';
  setActiveTab: (tab: 'guided' | 'sandbox') => void;
  onOpenDrawer: () => void;
  onOpenCheatSheet: () => void;
  onOpenBadges: () => void;
  onOpenTutorial: () => void;
  currentStepId: number;
}

export const Header: React.FC<HeaderProps> = ({
  progress,
  activeTab,
  setActiveTab,
  onOpenDrawer,
  onOpenCheatSheet,
  onOpenBadges,
  onOpenTutorial,
  currentStepId
}) => {
  const percent = Math.round((progress.completedSteps.length / 100) * 100);

  return (
    <header className="h-16 flex-none bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between shadow-xs z-30 w-full">
      
      {/* Left: Brand & Logo */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-base shadow-xs shrink-0">
          C
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-2">
            <h1 className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wider whitespace-nowrap">
              C-Mastery Accelerator
            </h1>
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-mono shrink-0 whitespace-nowrap hidden sm:inline">
              100 Steps
            </span>
          </div>
          <p className="text-[10px] text-slate-500 font-medium uppercase tracking-[0.15em] whitespace-nowrap hidden md:block">
            Step {currentStepId} of 100: Interactive C Compiler
          </p>
        </div>
      </div>

      {/* Center: Mode Switch Tabs */}
      <div className="hidden md:flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200/80 shrink-0">
        <button
          onClick={() => setActiveTab('guided')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all whitespace-nowrap ${
            activeTab === 'guided'
              ? 'bg-white text-blue-700 shadow-2xs border border-slate-200/80 font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 text-blue-600" />
          100-Step Curriculum
        </button>
        <button
          onClick={() => setActiveTab('sandbox')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all whitespace-nowrap ${
            activeTab === 'sandbox'
              ? 'bg-white text-blue-700 shadow-2xs border border-slate-200/80 font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
          }`}
        >
          <Terminal className="w-3.5 h-3.5 text-blue-600" />
          Free Compiler Sandbox
        </button>
      </div>

      {/* Right: Actions, Search, & Stats */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

        {/* Total Progress Bar */}
        <div className="hidden xl:flex flex-col items-end shrink-0 mr-1">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">TOTAL PROGRESS</span>
            <span className="text-xs font-bold text-blue-600 font-mono">{percent}%</span>
          </div>
          <div className="w-28 md:w-36 lg:w-40 h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
            <div className="h-full bg-blue-600 transition-all duration-500 rounded-full" style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className="hidden xl:block h-6 w-px bg-slate-200 shrink-0" />

        {/* Tutorial / Tour Button */}
        <button
          onClick={onOpenTutorial}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold border border-indigo-200 transition shadow-2xs shrink-0 whitespace-nowrap"
          title="Take App Tour & Tutorial"
        >
          <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
          <span className="hidden sm:inline">Tutorial</span>
        </button>

        {/* Search & Steps Drawer Button */}
        <button
          onClick={onOpenDrawer}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 transition shadow-2xs shrink-0 whitespace-nowrap"
          title="Search and Jump to Steps"
        >
          <Search className="w-3.5 h-3.5 text-blue-600" />
          <span className="hidden sm:inline">Steps</span>
          <span className="bg-slate-100 px-1.5 py-0.5 rounded text-[10px] text-blue-700 font-mono font-bold">
            {currentStepId}/100
          </span>
        </button>

        {/* Cheat Sheet Button */}
        <button
          onClick={onOpenCheatSheet}
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 transition shadow-2xs shrink-0 whitespace-nowrap"
        >
          <Code2 className="w-3.5 h-3.5 text-indigo-600" />
          Cheat Sheet
        </button>

        {/* Streak Counter */}
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200/80 text-amber-700 text-xs font-bold shrink-0 whitespace-nowrap">
          <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          <span>{progress.streakDays}d</span>
        </div>

        {/* Badges Button */}
        <button
          onClick={onOpenBadges}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-purple-50 hover:bg-purple-100/80 border border-purple-200 text-purple-700 text-xs font-semibold transition shadow-2xs shrink-0 whitespace-nowrap"
        >
          <Trophy className="w-3.5 h-3.5 text-amber-500" />
          <span className="hidden sm:inline">Badges</span>
          <span className="bg-purple-200/60 text-purple-800 px-1.5 py-0.5 rounded text-[10px] font-bold">
            {progress.unlockedBadges.length}
          </span>
        </button>

      </div>
    </header>
  );
};
