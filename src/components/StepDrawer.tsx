import React, { useState } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  Circle,
  Bookmark,
  ChevronRight,
  Filter,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { Step, UserProgress } from '../types';
import { C_MODULES } from '../data/modulesInfo';
import { ALL_100_STEPS, searchSteps } from '../data/c100Steps';

interface StepDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentStepId: number;
  onSelectStep: (stepId: number) => void;
  progress: UserProgress;
  onToggleBookmark: (stepId: number) => void;
}

export const StepDrawer: React.FC<StepDrawerProps> = ({
  isOpen,
  onClose,
  currentStepId,
  onSelectStep,
  progress,
  onToggleBookmark
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'completed' | 'bookmarked'>('all');

  if (!isOpen) return null;

  let filtered = ALL_100_STEPS;

  if (searchQuery.trim()) {
    filtered = searchSteps(searchQuery);
  }

  if (selectedModuleId !== null) {
    filtered = filtered.filter(s => s.moduleId === selectedModuleId);
  }

  if (filterType === 'completed') {
    filtered = filtered.filter(s => progress.completedSteps.includes(s.id));
  } else if (filterType === 'bookmarked') {
    filtered = filtered.filter(s => progress.bookmarkedSteps.includes(s.id));
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white border-l border-slate-200 text-slate-800 h-full flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">100-Step Curriculum Index</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filters */}
        <div className="p-4 border-b border-slate-200 space-y-3 bg-white">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search 100 steps (e.g. pointers, recursion, printf)..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <button
              onClick={() => { setSelectedModuleId(null); setFilterType('all'); }}
              className={`px-3 py-1 rounded-md transition font-semibold whitespace-nowrap ${
                selectedModuleId === null && filterType === 'all'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              All 100 Steps
            </button>
            <button
              onClick={() => setFilterType(filterType === 'completed' ? 'all' : 'completed')}
              className={`px-3 py-1 rounded-md transition font-semibold whitespace-nowrap flex items-center gap-1 ${
                filterType === 'completed'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Completed ({progress.completedSteps.length})
            </button>
            <button
              onClick={() => setFilterType(filterType === 'bookmarked' ? 'all' : 'bookmarked')}
              className={`px-3 py-1 rounded-md transition font-semibold whitespace-nowrap flex items-center gap-1 ${
                filterType === 'bookmarked'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              Bookmarked ({progress.bookmarkedSteps.length})
            </button>
          </div>

          {/* Module Selector Pills */}
          <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none">
            {C_MODULES.map(m => (
              <button
                key={m.id}
                onClick={() => setSelectedModuleId(selectedModuleId === m.id ? null : m.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap border transition ${
                  selectedModuleId === m.id
                    ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                M{m.id}: {m.stepRange[0]}-{m.stepRange[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Step List Output */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-slate-50/50">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              No matching steps found. Try adjusting search filters.
            </div>
          ) : (
            filtered.map(step => {
              const isDone = progress.completedSteps.includes(step.id);
              const isCurrent = step.id === currentStepId;
              const isBookmarked = progress.bookmarkedSteps.includes(step.id);

              return (
                <div
                  key={step.id}
                  onClick={() => {
                    onSelectStep(step.id);
                    onClose();
                  }}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                    isCurrent
                      ? 'bg-blue-50/90 border-blue-500 shadow-sm'
                      : isDone
                      ? 'bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Status Icon */}
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : isCurrent ? (
                      <div className="w-5 h-5 rounded-full border-2 border-blue-600 flex items-center justify-center shrink-0">
                        <div className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                      </div>
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 shrink-0 group-hover:text-slate-500" />
                    )}

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[11px] font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-bold border border-slate-200/60">
                          Step {step.id}
                        </span>
                        <span className="text-[11px] font-semibold text-blue-700 truncate">
                          {step.module.split(':')[0]}
                        </span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider ${
                          step.type === 'coding' ? 'bg-blue-100 text-blue-800' :
                          step.type === 'quiz' ? 'bg-purple-100 text-purple-800' :
                          step.type === 'debugging' ? 'bg-amber-100 text-amber-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {step.type}
                        </span>
                      </div>
                      <h4 className={`text-xs sm:text-sm font-bold truncate ${isCurrent ? 'text-blue-900' : 'text-slate-800'}`}>
                        {step.title.replace(/^Step \d+: /, '')}
                      </h4>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {step.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(step.id);
                      }}
                      className={`p-1.5 rounded-lg transition ${
                        isBookmarked
                          ? 'text-amber-500 hover:text-amber-600'
                          : 'text-slate-400 hover:text-slate-600'
                      }`}
                      title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Step'}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
