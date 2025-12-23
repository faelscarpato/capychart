
import React, { useState, useEffect } from 'react';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState<'splash' | 'welcome' | 'tutorial'>('splash');
  const [dataIcons, setDataIcons] = useState('📊');
  const [loadingText, setLoadingText] = useState('Initializing_Analytical_Engine...');

  useEffect(() => {
    if (step === 'splash') {
      const icons = ['📊', '📈', '📉', '💎', '🧠', '🌐', '📡', '⚡', '🔬', '🔢'];
      const messages = [
        'Booting_Analytical_Core...',
        'Parsing_Neural_Matrices...',
        'Optimizing_Visual_Synthesizer...',
        'Connecting_Gemini_3_Pro...',
        'Syncing_Elite_Styles...',
        'Ready_to_Visualize.'
      ];
      let idx = 0;
      
      const interval = setInterval(() => {
        setDataIcons(icons[idx % icons.length]);
        setLoadingText(messages[Math.min(Math.floor(idx / 3), messages.length - 1)]);
        idx++;
      }, 250);

      const timer = setTimeout(() => {
        clearInterval(interval);
        setStep('welcome');
      }, 4500);
      
      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [step]);

  if (step === 'splash') {
    return (
      <div className="fixed inset-0 z-[200] bg-[#02020a] flex flex-col items-center justify-center p-4 overflow-hidden">
        {/* Fundo Analítico */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none grid grid-cols-8 gap-4 p-4 animate-pulse">
            {Array.from({length: 64}).map((_, i) => (
                <div key={i} className="h-20 border border-zinc-700 rounded-lg flex items-end p-2">
                    <div className="w-full bg-amber-400/20" style={{height: `${Math.random() * 100}%`}}></div>
                </div>
            ))}
        </div>

        <div className="relative flex flex-col items-center">
          {/* Brilho Central */}
          <div className="absolute inset-0 bg-amber-400 blur-[80px] opacity-10 animate-pulse"></div>
          
          <div className="relative flex flex-col items-center gap-6">
            <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-3xl shadow-2xl relative animate-float">
               <span className="animate-reveal">{dataIcons}</span>
            </div>
            
            <div className="flex flex-col items-center gap-1">
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase italic">
                  CapyChart <span className="text-amber-400 not-italic">Elite</span>
                </h1>
                <div className="flex items-center gap-3 mt-4">
                    <div className="w-32 h-1 bg-zinc-900 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 animate-[loading_4s_ease-in-out_infinite]"></div>
                    </div>
                    <p className="text-zinc-600 font-mono text-[9px] uppercase tracking-[0.2em] w-48">
                        {loadingText}
                    </p>
                </div>
            </div>
          </div>
        </div>
        
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[190] bg-zinc-950/98 backdrop-blur-3xl flex items-center justify-center p-4 md:p-6">
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative animate-fade-in border-t-amber-400/20">
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-zinc-900 border-2 border-amber-400 rounded-2xl flex items-center justify-center animate-float shadow-xl shadow-amber-400/10">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#FBBF24" viewBox="0 0 256 256">
                <path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"></path>
                <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm40-88a8,8,0,0,1-8,8H136v24a8,8,0,0,1-16,0V136H96a8,8,0,0,1,0-16h24V96a8,8,0,0,1,16,0v24h24A8,8,0,0,1,168,128Z"></path>
            </svg>
        </div>

        {step === 'welcome' && (
          <div className="text-center space-y-6 pt-6">
            <h2 className="text-3xl font-black text-white tracking-tight leading-none uppercase italic">Data <span className="text-amber-400 not-italic">Intelligence</span></h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Bem-vindo ao laboratório de elite. Transforme dados complexos em dashboards visuais e insights estratégicos em segundos.
            </p>
            <div className="pt-4">
              <button 
                onClick={() => setStep('tutorial')}
                className="w-full py-4 bg-amber-400 hover:bg-amber-300 text-black font-black rounded-2xl transition-all shadow-xl shadow-amber-400/10 active:scale-95 text-xs uppercase tracking-widest"
              >
                Explorar Funções Elite
              </button>
            </div>
          </div>
        )}

        {step === 'tutorial' && (
          <div className="space-y-6 pt-6">
            <h2 className="text-2xl font-black text-white text-center tracking-tight leading-tight uppercase italic">Fluxo de <span className="text-amber-400 not-italic">Análise</span></h2>
            <div className="space-y-3">
              {[
                { t: "Ingestão Universal", d: "Suporte a CSV, JSON e texto bruto colado.", i: "📁" },
                { t: "Síntese com Gemini 3", d: "Gráficos inteligentes e insights reais.", i: "🧠" },
                { t: "Exportação Elite", d: "Baixe o dashboard como um HTML independente.", i: "📦" }
              ].map(item => (
                <div key={item.t} className="flex gap-4 p-4 bg-zinc-950/40 rounded-2xl border border-zinc-800 hover:border-amber-400/20 transition-all group">
                  <span className="text-2xl flex-shrink-0 grayscale group-hover:grayscale-0 transition-all">{item.i}</span>
                  <div>
                    <h4 className="font-black text-white text-[10px] uppercase tracking-widest">{item.t}</h4>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-snug">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={onComplete}
              className="w-full py-4 bg-amber-400 hover:bg-amber-300 text-black font-black rounded-2xl transition-all active:scale-95 text-xs uppercase tracking-widest shadow-xl shadow-amber-400/10"
            >
              Iniciar Sincronização
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
