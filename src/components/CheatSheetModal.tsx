import React, { useState } from 'react';
import { X, Code2, Copy, Check, Search, BookOpen } from 'lucide-react';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-4xl bg-white border border-slate-200 rounded-2xl text-slate-800 max-h-[85vh] flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-wider">C Language Reference Cheat Sheet</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm bg-white">
          
          {/* Section 1: Format Specifiers */}
          <div className="space-y-3">
            <h3 className="font-bold text-blue-700 text-sm sm:text-base border-b border-slate-200 pb-1.5 uppercase tracking-wider">
              1. printf / scanf Format Specifiers
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono">
              {[
                { spec: '%d / %i', type: 'Signed Integer', example: 'printf("%d", 42);' },
                { spec: '%f', type: 'Float / Double', example: 'printf("%.2f", 3.14);' },
                { spec: '%c', type: 'Single Character', example: 'printf("%c", \'A\');' },
                { spec: '%s', type: 'String (char array)', example: 'printf("%s", "hello");' },
                { spec: '%p', type: 'Memory Address', example: 'printf("%p", (void*)&x);' },
                { spec: '%zu', type: 'size_t (sizeof)', example: 'printf("%zu", sizeof(int));' },
                { spec: '%u', type: 'Unsigned Integer', example: 'printf("%u", 100u);' },
                { spec: '%x / %X', type: 'Hexadecimal', example: 'printf("%x", 255);' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => copyToClipboard(item.spec)}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-500 cursor-pointer transition group"
                >
                  <div className="text-blue-700 font-bold text-sm flex items-center justify-between">
                    <span>{item.spec}</span>
                    {copiedText === item.spec ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 font-sans mt-0.5">{item.type}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Pointers & Memory Operator Reference */}
          <div className="space-y-3">
            <h3 className="font-bold text-purple-700 text-sm sm:text-base border-b border-slate-200 pb-1.5 uppercase tracking-wider">
              2. Pointer Syntax &amp; Memory Operators
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-purple-700 font-bold block mb-1">&amp;x (Address-of Operator)</span>
                <p className="text-slate-600 font-sans text-xs">
                  Returns the physical memory address location of variable x in RAM.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-purple-700 font-bold block mb-1">*ptr (Dereference Operator)</span>
                <p className="text-slate-600 font-sans text-xs">
                  Accesses or modifies the value stored at the memory address inside ptr.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-purple-700 font-bold block mb-1">ptr-&gt;member (Arrow Operator)</span>
                <p className="text-slate-600 font-sans text-xs">
                  Shorthand for (*ptr).member to access struct members through a pointer.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-purple-700 font-bold block mb-1">malloc(sizeof(int) * N)</span>
                <p className="text-slate-600 font-sans text-xs">
                  Allocates N items dynamically on the Heap. Free with free(ptr).
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Standard Header Libraries */}
          <div className="space-y-3">
            <h3 className="font-bold text-emerald-700 text-sm sm:text-base border-b border-slate-200 pb-1.5 uppercase tracking-wider">
              3. Standard Library Functions
            </h3>
            <div className="space-y-2 font-mono">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-emerald-700 font-bold text-xs block mb-1">#include &lt;stdio.h&gt;</span>
                <span className="text-slate-600 text-xs font-sans">printf(), scanf(), fopen(), fclose(), fgets(), fprintf(), fscanf()</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-emerald-700 font-bold text-xs block mb-1">#include &lt;string.h&gt;</span>
                <span className="text-slate-600 text-xs font-sans">strlen(), strcpy(), strcat(), strcmp(), strstr(), memset()</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-emerald-700 font-bold text-xs block mb-1">#include &lt;stdlib.h&gt;</span>
                <span className="text-slate-600 text-xs font-sans">malloc(), calloc(), realloc(), free(), exit(), atoi(), rand()</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
