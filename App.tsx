
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import ImageCard from './components/ImageCard';
import LoadingOverlay from './components/LoadingOverlay';
import { GeminiImageService } from './services/geminiService';
import { AppState, AspectRatio, GeneratedImage } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    currentPrompt: '',
    isGenerating: false,
    aspectRatio: "1:1",
    history: [],
    error: null,
  });

  const handleGenerate = useCallback(async () => {
    if (!state.currentPrompt.trim()) return;

    setState(prev => ({ ...prev, isGenerating: true, error: null }));
    
    try {
      const gemini = GeminiImageService.getInstance();
      const imageUrl = await gemini.generateImage(state.currentPrompt, state.aspectRatio);
      
      const newImage: GeneratedImage = {
        id: Math.random().toString(36).substring(7),
        url: imageUrl,
        prompt: state.currentPrompt,
        aspectRatio: state.aspectRatio,
        timestamp: Date.now(),
      };

      setState(prev => ({
        ...prev,
        isGenerating: false,
        history: [newImage, ...prev.history],
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: err.message || "Failed to generate image. Please try again.",
      }));
    }
  }, [state.currentPrompt, state.aspectRatio]);

  const handleEnhance = useCallback(async () => {
    if (!state.currentPrompt.trim()) return;
    
    try {
      const gemini = GeminiImageService.getInstance();
      const enhanced = await gemini.enhancePrompt(state.currentPrompt);
      setState(prev => ({ ...prev, currentPrompt: enhanced }));
    } catch (err) {
      console.error("Enhancement failed", err);
    }
  }, [state.currentPrompt]);

  const downloadImage = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-950 selection:bg-indigo-500/30">
      <Header />
      
      {state.isGenerating && <LoadingOverlay />}

      <main className="max-w-6xl mx-auto px-6 py-12 lg:py-20">
        <section className="text-center mb-16 space-y-6">
          <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-sm font-medium animate-fade-in">
            New: Powered by Gemini 2.5 Flash Image 🚀
          </div>
          <h2 className="text-5xl lg:text-7xl font-extrabold tracking-tight">
            Turn your imagination <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              into digital reality.
            </span>
          </h2>
          <p className="text-slate-400 text-lg lg:text-xl max-w-2xl mx-auto font-medium">
            Experience the next generation of creative AI. Type your vision and watch as we craft high-resolution visuals in seconds.
          </p>
        </section>

        <section className="glass p-8 rounded-[2rem] shadow-2xl mb-24 border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] -z-10 rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 blur-[100px] -z-10 rounded-full"></div>
          
          <PromptInput
            value={state.currentPrompt}
            onChange={(val) => setState(prev => ({ ...prev, currentPrompt: val }))}
            onGenerate={handleGenerate}
            onEnhance={handleEnhance}
            isLoading={state.isGenerating}
            aspectRatio={state.aspectRatio}
            setAspectRatio={(ar) => setState(prev => ({ ...prev, aspectRatio: ar }))}
          />
          
          {state.error && (
            <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl flex items-center gap-3 animate-shake">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">{state.error}</span>
            </div>
          )}
        </section>

        {state.history.length > 0 && (
          <section className="space-y-10 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-800 pb-6">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-indigo-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </span>
                Gallery History
              </h3>
              <p className="text-slate-500 text-sm font-medium">
                Showing {state.history.length} creation{state.history.length !== 1 ? 's' : ''}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {state.history.map((img) => (
                <ImageCard
                  key={img.id}
                  image={img}
                  onDownload={downloadImage}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-900 mt-20 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 opacity-60">
            <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-xs font-bold">V</div>
            <p className="text-sm font-medium">Visionary AI Studio &copy; 2024</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 hover:text-indigo-400 text-sm font-medium transition-colors">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-indigo-400 text-sm font-medium transition-colors">Terms</a>
            <a href="#" className="text-slate-500 hover:text-indigo-400 text-sm font-medium transition-colors">Twitter</a>
          </div>
        </div>
      </footer>

      {/* Tailwind Utility Extensions */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-fade-in { animation: fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-shake { animation: shake 0.4s ease-in-out; }
      `}</style>
    </div>
  );
};

export default App;
