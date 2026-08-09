import React, { useState, useRef, useEffect } from 'react';
import { Cpu, ArrowRight, CornerDownRight, Layers, Database, Box, Maximize2, RefreshCw, Sparkles, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { MemoryVar } from '../types';

interface MemoryInspectorProps {
  memoryState: MemoryVar[] | null;
  onClose?: () => void;
}

export const MemoryInspector: React.FC<MemoryInspectorProps> = ({ memoryState }) => {
  const [viewMode, setViewMode] = useState<'diagram' | 'table'>('diagram');
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [selectedVar, setSelectedVar] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Array<{ fromId: string; toId: string; color: string; label: string }>>([]);

  const vars = memoryState || [];

  // Group variables by memory region / scope
  const stackVars = vars.filter(v => (v.scope || 'stack').toLowerCase() === 'stack');
  const heapVars = vars.filter(v => (v.scope || 'stack').toLowerCase() === 'heap');
  const globalVars = vars.filter(v => (v.scope || 'stack').toLowerCase() === 'global' || (v.scope || 'stack').toLowerCase() === 'data');

  // Find target variable by address or pointsTo reference
  const findTargetVar = (pointsToTarget: string) => {
    return vars.find(v => v.address.toLowerCase() === pointsToTarget.toLowerCase() || v.name.toLowerCase() === pointsToTarget.toLowerCase());
  };

  if (!vars || vars.length === 0) {
    return (
      <div className="p-3 bg-[#0b0f19] border-b border-slate-800 text-xs font-mono text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>Visual RAM Inspector: Run C code with declared variables or pointers to inspect live Stack & Heap memory layout!</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0b0f19] border-b border-slate-800 font-mono text-xs text-slate-200 transition-all select-none">
      
      {/* Top Header Toolbar */}
      <div className="h-10 px-4 bg-[#0f172a] border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Cpu className="w-4 h-4 text-purple-400" />
          <span className="text-purple-300 font-bold text-xs uppercase tracking-wider">Graphical Memory & Pointer Diagram</span>
          <span className="px-2 py-0.5 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800/50 text-[10px] font-semibold">
            {vars.length} Active Address Cell{vars.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="flex items-center gap-2 font-sans">
          {/* Mode Switcher */}
          <div className="bg-[#090d16] p-0.5 rounded-lg border border-slate-800 flex text-[11px]">
            <button
              onClick={() => setViewMode('diagram')}
              className={`px-2.5 py-0.5 rounded-md font-medium transition ${
                viewMode === 'diagram' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Visual Diagram
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-2.5 py-0.5 rounded-md font-medium transition ${
                viewMode === 'table' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Address Table
            </button>
          </div>

          {/* Collapse/Expand toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded text-slate-400 hover:text-white transition"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Diagram Area */}
      {isExpanded && (
        <div className="p-3.5 relative overflow-x-auto max-h-[300px] overflow-y-auto" ref={containerRef}>
          {viewMode === 'diagram' ? (
            <div className="space-y-4">
              
              {/* Stack Memory Segment */}
              <div className="border border-indigo-500/30 rounded-xl bg-indigo-950/20 p-3 relative">
                <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-indigo-500/20">
                  <div className="flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="text-xs font-bold font-sans text-indigo-300 uppercase tracking-wide">STACK FRAME (Higher RAM Addresses)</span>
                  </div>
                  <span className="text-[10px] font-mono text-indigo-400/80">Growth: ↓ High to Low</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5">
                  {stackVars.length > 0 ? (
                    stackVars.map((v, i) => {
                      const isPointer = v.isPointer || v.type.includes('*');
                      const target = v.pointsTo ? findTargetVar(v.pointsTo) : null;
                      const isSelected = selectedVar === v.name;

                      return (
                        <div
                          key={i}
                          id={`mem-var-${v.name}`}
                          onClick={() => setSelectedVar(isSelected ? null : v.name)}
                          className={`p-2.5 rounded-lg border transition-all cursor-pointer relative ${
                            isSelected
                              ? 'ring-2 ring-purple-400 border-purple-400 bg-purple-950/60 shadow-lg shadow-purple-950/50'
                              : isPointer
                              ? 'bg-purple-950/40 border-purple-500/40 hover:border-purple-400'
                              : 'bg-slate-900/90 border-slate-700/80 hover:border-indigo-400/60'
                          }`}
                        >
                          {/* Address Tag */}
                          <div className="flex items-center justify-between text-[10px] border-b border-slate-800 pb-1 mb-1.5 font-mono">
                            <span className="text-blue-400 font-bold">{v.address}</span>
                            <span className="text-slate-400 text-[9px] font-sans font-semibold uppercase px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800">
                              STACK
                            </span>
                          </div>

                          {/* Variable Metadata */}
                          <div className="space-y-1">
                            <div className="flex items-baseline justify-between gap-1">
                              <span className="text-[10px] text-slate-400 font-sans">{v.type}</span>
                              <span className="text-xs font-bold text-emerald-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                                {v.value}
                              </span>
                            </div>
                            <div className="text-sm font-bold text-white font-mono flex items-center justify-between">
                              <span>{v.name}</span>
                              {isPointer && <span className="text-[10px] text-purple-300 font-sans font-normal px-1 rounded bg-purple-900/50 border border-purple-700/50">Pointer</span>}
                            </div>
                          </div>

                          {/* Pointer Target Relation Banner */}
                          {isPointer && v.pointsTo && (
                            <div className="mt-2 pt-1.5 border-t border-purple-500/30 text-[10px] text-purple-300 flex items-center gap-1 font-sans">
                              <CornerDownRight className="w-3 h-3 text-purple-400 shrink-0" />
                              <span>
                                Points to address <strong className="text-blue-300 font-mono">{v.pointsTo}</strong>
                                {target && <span className="text-emerald-300 font-mono"> ({target.name})</span>}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-xs text-slate-500 italic col-span-full py-2">No stack variables initialized in current step context.</div>
                  )}
                </div>
              </div>

              {/* Heap Memory Segment (Dynamic Allocations) */}
              {heapVars.length > 0 && (
                <div className="border border-amber-500/30 rounded-xl bg-amber-950/20 p-3 relative">
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-amber-500/20">
                    <div className="flex items-center gap-2">
                      <Database className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-xs font-bold font-sans text-amber-300 uppercase tracking-wide">HEAP MEMORY (Dynamic malloc / calloc)</span>
                    </div>
                    <span className="text-[10px] font-mono text-amber-400/80">Growth: ↑ Low to High</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5">
                    {heapVars.map((v, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-lg border bg-amber-950/40 border-amber-500/40 text-amber-200"
                      >
                        <div className="flex items-center justify-between text-[10px] border-b border-amber-800/50 pb-1 mb-1.5 font-mono">
                          <span className="text-amber-300 font-bold">{v.address}</span>
                          <span className="text-amber-400 text-[9px] font-sans font-semibold uppercase px-1.5 py-0.2 rounded bg-slate-950 border border-amber-900/60">
                            HEAP
                          </span>
                        </div>
                        <div className="flex items-baseline justify-between">
                          <span className="text-[10px] text-amber-300/80 font-sans">{v.type}</span>
                          <span className="text-xs font-bold text-emerald-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                            {v.value}
                          </span>
                        </div>
                        <div className="text-sm font-bold text-white font-mono mt-1">{v.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* Table View Mode */
            <div className="overflow-hidden rounded-lg border border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0f172a] text-[11px] font-sans text-slate-400 border-b border-slate-800 uppercase">
                    <th className="p-2.5 font-semibold">Address</th>
                    <th className="p-2.5 font-semibold">Variable</th>
                    <th className="p-2.5 font-semibold">Type</th>
                    <th className="p-2.5 font-semibold">Value</th>
                    <th className="p-2.5 font-semibold">Segment</th>
                    <th className="p-2.5 font-semibold">Target Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs">
                  {vars.map((v, i) => (
                    <tr key={i} className="hover:bg-slate-900/50 transition">
                      <td className="p-2.5 font-mono text-blue-400 font-semibold">{v.address}</td>
                      <td className="p-2.5 font-bold text-white">{v.name}</td>
                      <td className="p-2.5 text-slate-400 font-mono">{v.type}</td>
                      <td className="p-2.5 font-mono text-emerald-400 font-bold">{v.value}</td>
                      <td className="p-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-sans uppercase font-bold ${
                          v.scope === 'heap' ? 'bg-amber-950 text-amber-300 border border-amber-800' : 'bg-indigo-950 text-indigo-300 border border-indigo-800'
                        }`}>
                          {v.scope || 'stack'}
                        </span>
                      </td>
                      <td className="p-2.5 font-mono text-purple-300">{v.pointsTo || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

