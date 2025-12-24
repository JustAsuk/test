
import React from 'react';

const messages = [
  "Reticulating splines...",
  "Consulting the artistic muses...",
  "Mixing the neon palettes...",
  "Synthesizing creative waveforms...",
  "Mapping the subconscious...",
  "Aligning visual fractals..."
];

const LoadingOverlay: React.FC = () => {
  const [msgIdx, setMsgIdx] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center">
      <div className="relative w-48 h-48 mb-12">
        {/* Animated Orbs */}
        <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping"></div>
        <div className="absolute inset-4 bg-purple-500/40 rounded-full animate-pulse delay-75"></div>
        <div className="absolute inset-8 border-4 border-dashed border-indigo-400/50 rounded-full animate-[spin_10s_linear_infinite]"></div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl rotate-45 shadow-2xl flex items-center justify-center">
             <svg className="w-8 h-8 text-white -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.336a4 4 0 01-2.573.345l-2.387-.477a2 2 0 00-1.022.547l-1.166 1.166a2 2 0 00-.547 1.022l-.477 2.387a6 6 0 00.517 3.86l.336.673a4 4 0 01.345 2.573l-.477 2.387a2 2 0 00.547 1.022l1.166 1.166a2 2 0 001.022.547l2.387.477a6 6 0 003.86-.517l.673-.336a4 4 0 012.573-.345l2.387.477a2 2 0 001.022-.547l1.166-1.166a2 2 0 00.547-1.022l.477-2.387a6 6 0 00-.517-3.86l-.336-.673a4 4 0 01-.345-2.573l.477-2.387a2 2 0 00-.547-1.022l-1.166-1.166z" />
            </svg>
          </div>
        </div>
      </div>
      
      <div className="max-w-md">
        <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
          Crafting Your Vision
        </h2>
        <p className="text-slate-400 text-lg transition-all duration-500 h-8 font-medium">
          {messages[msgIdx]}
        </p>
      </div>
      
      <div className="mt-12 w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 animate-[shimmer_1.5s_infinite_linear] w-[70%] rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
