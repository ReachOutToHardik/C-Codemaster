import React from 'react';
import { X, Trophy, Award, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import { UserProgress } from '../types';
import { C_BADGES } from '../data/modulesInfo';

interface BadgesModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({ isOpen, onClose, progress }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-2xl text-slate-800 max-h-[85vh] flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">Achievements &amp; Master Badges</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 bg-white">
          
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-blue-900 text-base">
                Curriculum Mastery Progress
              </h3>
              <p className="text-xs text-blue-700 mt-0.5">
                Unlocked {progress.unlockedBadges.length} of {C_BADGES.length} C Programming Badges
              </p>
            </div>
            <div className="text-2xl font-black text-blue-600 font-mono">
              {progress.completedSteps.length}%
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {C_BADGES.map(badge => {
              const isUnlocked = progress.unlockedBadges.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl border transition flex items-start gap-3.5 ${
                    isUnlocked
                      ? 'bg-amber-50/50 border-amber-300 text-slate-800 shadow-xs'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 border ${
                    isUnlocked
                      ? 'bg-white border-amber-300 shadow-2xs'
                      : 'bg-slate-100 border-slate-200'
                  }`}>
                    {isUnlocked ? badge.icon : <Lock className="w-5 h-5 text-slate-400" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className={`font-bold text-sm truncate ${isUnlocked ? 'text-slate-900' : 'text-slate-500'}`}>
                        {badge.name}
                      </h4>
                      {isUnlocked && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      {badge.description}
                    </p>
                    <div className="text-[10px] text-blue-600 font-mono mt-2 font-semibold">
                      Requirement: Step {badge.stepRequirement}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
};
