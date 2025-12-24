
import React from 'react';
import { AspectRatio } from '../types';

interface PromptInputProps {
  value: string;
  onChange: (val: string) => void;
  onGenerate: () => void;
  onEnhance: () => void;
  isLoading: boolean;
  aspectRatio: AspectRatio;
  setAspectRatio: (ar: AspectRatio) => void;
}

const PromptInput: React.FC<PromptInputProps> = ({
  value,
  onChange,
  onGenerate,
  onEnhance,
  isLoading,
  aspectRatio,
  setAspectRatio
}) => {
  const ratios: AspectRatio[] = ["1:1", "4:3", "3:4", "16:9", "9:16"];

  return (
    <div className="space-y-6">
      <div className="relative group">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Describe the image you want to create... (e.g. 'A futuristic cyberpunk city in the clouds with neon flying cars')"
          className="w-full h-40 bg-slate-800/50 border border-slate-700 text-slate-100 p-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none shadow-inner"
          disabled={isLoading}
        />
        <button
          onClick={onEnhance}
          disabled={isLoading || !value.trim()}
          className="absolute bottom-4 right-4 p-2 bg-slate-700/80 hover:bg-slate-600/80 rounded-lg text-xs font-medium text-slate-300 transition-colors flex items-center gap-2 border border-slate-600 disabled:opacity-50"
        >
          <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Enhance Prompt
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Aspect Ratio</label>
          <div className="flex gap-2">
            {ratios.map((r) => (
              <button
                key={r}
                onClick={() => setAspectRatio(r)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  aspectRatio === r
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={onGenerate}
          disabled={isLoading || !value.trim()}
          className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 rounded-2xl font-bold text-white shadow-xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Imagining...
            </>
          ) : (
            <>
              Generate Masterpiece
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PromptInput;
