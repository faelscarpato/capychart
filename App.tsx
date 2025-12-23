
import React, { useState, useEffect } from 'react';
import { GenerationType, DashboardItem } from './types';
import Sidebar from './components/Sidebar';
import DataIngestion from './components/DataIngestion';
import DashboardViewer from './components/DashboardViewer';
import ExportBar from './components/ExportBar';
import ApiKeyOverlay from './components/ApiKeyOverlay';
import Onboarding from './components/Onboarding';
import Toast from './components/Toast';
import { GeminiService } from './services/geminiService';

const MANUAL_KEY_STORAGE = 'capy-manual-key';
const DASHBOARD_HISTORY = 'capy-dash-history';
const INSTALL_BANNER_DISMISSED = 'capy-install-dismissed';

export default function App() {
  const [activeTab, setActiveTab] = useState<GenerationType>(GenerationType.DASHBOARD);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [isApiKeyActive, setIsApiKeyActive] = useState(false);
  const [isValidatingKey, setIsValidatingKey] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => !localStorage.getItem('capy-onboarding-v2'));
  const [toasts, setToasts] = useState<{id: number, message: string, type: 'success' | 'error' | 'info'}[]>([]);
  const [manualKey, setManualKey] = useState<string>(localStorage.getItem(MANUAL_KEY_STORAGE) || '');
  const [currentHtml, setCurrentHtml] = useState<string>('');
  const [currentData, setCurrentData] = useState<any>(null);
  const [history, setHistory] = useState<DashboardItem[]>([]);
  
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(DASHBOARD_HISTORY);
    if (saved) setHistory(JSON.parse(saved));
    checkApiKey();

    // PWA Install Event
    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      const dismissed = localStorage.getItem(INSTALL_BANNER_DISMISSED);
      if (!dismissed) setShowInstallBanner(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const checkApiKey = async (providedKey?: string) => {
    const gemini = new GeminiService(providedKey || manualKey);
    const isValid = await gemini.validateKey();
    setIsApiKeyActive(isValid);
    return isValid;
  };

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const handleDataReady = async (data: any) => {
    if (!isApiKeyActive) {
      addToast("Chave API requerida no menu lateral.", "info");
      setShowKeyModal(true);
      return;
    }

    setIsGenerating(true);
    setCurrentData(data);
    try {
      const gemini = new GeminiService(manualKey);
      const html = await gemini.generateDashboard(data, "Dashboard Executivo de Alta Performance.");
      setCurrentHtml(html);
      
      const newItem: DashboardItem = {
        id: Date.now().toString(),
        html,
        data,
        prompt: "Análise Analítica de Dados",
        timestamp: Date.now()
      };
      
      const newHistory = [newItem, ...history].slice(0, 15);
      setHistory(newHistory);
      localStorage.setItem(DASHBOARD_HISTORY, JSON.stringify(newHistory));
      
      addToast("Dashboard sintetizado com sucesso!");
    } catch (error) {
      addToast("Falha na síntese de dados analíticos.", "error");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeySelected = async (keyInput?: string) => {
    setIsValidatingKey(true);
    try {
      const keyToTest = keyInput || manualKey;
      const isValid = await checkApiKey(keyToTest);
      if (isValid) {
        if (keyInput) {
          localStorage.setItem(MANUAL_KEY_STORAGE, keyInput);
          setManualKey(keyInput);
        }
        setShowKeyModal(false);
        addToast("Elite Data Engine Ativada!");
      } else {
        addToast("Chave API rejeitada.", "error");
      }
    } finally {
      setIsValidatingKey(false);
    }
  };

  const handleInstallApp = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowInstallBanner(false);
    }
  };

  const dismissInstallBanner = () => {
    setShowInstallBanner(false);
    localStorage.setItem(INSTALL_BANNER_DISMISSED, 'true');
  };

  const loadFromHistory = (item: DashboardItem) => {
    setCurrentHtml(item.html);
    setCurrentData(item.data);
    setActiveTab(GenerationType.DASHBOARD);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-amber-400 selection:text-black">
      {/* PWA Banner */}
      {showInstallBanner && (
        <div className="fixed top-0 left-0 w-full z-[100] bg-amber-400 text-black px-4 py-2 flex flex-row items-center justify-center gap-4 shadow-2xl animate-fade-in-down">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Z"/></svg>
            <span className="text-[10px] font-black uppercase tracking-widest">CapyChart Elite PWA disponível para instalação</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleInstallApp} className="px-4 py-1 bg-black text-white text-[9px] font-black uppercase tracking-widest rounded-full">Instalar</button>
            <button onClick={dismissInstallBanner} className="p-1 hover:bg-black/10 rounded-full transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"></path></svg>
            </button>
          </div>
        </div>
      )}

      {showOnboarding && <Onboarding onComplete={() => {
        setShowOnboarding(false);
        localStorage.setItem('capy-onboarding-v2', 'true');
      }} />}
      
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        isApiKeyActive={isApiKeyActive}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />

      <main className={`pb-24 md:pb-10 md:pl-24 ${showInstallBanner ? 'pt-20' : 'pt-10'} px-6 max-w-7xl mx-auto space-y-12 transition-all`}>
        {activeTab === GenerationType.DASHBOARD ? (
          <>
            <header className="space-y-2">
              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center text-black font-black text-2xl shadow-xl shadow-amber-400/20">C</div>
                 <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic">
                   CapyChart <span className="text-amber-400 not-italic">Elite</span>
                 </h1>
              </div>
              <p className="text-zinc-500 font-medium max-w-xl leading-relaxed text-xs md:text-sm">
                A nova geração em visualização de dados. Cole seus dados, gere relatórios executivos e exporte para qualquer lugar.
              </p>
            </header>

            <section className="grid grid-cols-1 xl:grid-cols-12 gap-10">
               <div className="xl:col-span-4 space-y-6">
                  <h2 className="text-[10px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                    Ingestão de Dados
                  </h2>
                  {!currentHtml ? (
                    <DataIngestion onDataReady={handleDataReady} isProcessing={isGenerating} />
                  ) : (
                    <div className="bg-zinc-900/40 p-6 rounded-3xl border border-zinc-800 space-y-4">
                       <p className="text-xs text-zinc-500">Dados carregados com sucesso. O Dashboard está ativo.</p>
                       <button 
                         onClick={() => {setCurrentHtml(''); setCurrentData(null);}}
                         className="w-full py-4 bg-zinc-800 text-zinc-400 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
                       >
                         Limpar e Reiniciar
                       </button>
                    </div>
                  )}
                  
                  {currentHtml && !isGenerating && (
                    <ExportBar html={currentHtml} data={currentData} onReset={() => {setCurrentHtml(''); setCurrentData(null);}} />
                  )}
               </div>

               <div className="xl:col-span-8 space-y-6">
                  <h2 className="text-[10px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                    Análise Visual
                  </h2>
                  {isGenerating ? (
                    <div className="w-full h-[600px] bg-zinc-900/20 border border-zinc-800 rounded-3xl flex flex-col items-center justify-center gap-6 animate-pulse">
                       <div className="w-16 h-16 border-4 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
                       <div className="text-center space-y-2">
                          <p className="text-white font-black text-xs uppercase tracking-widest">Sintetizando Dados Elite...</p>
                          <p className="text-zinc-600 text-[10px]">Utilizando Gemini Flash Intelligence</p>
                       </div>
                    </div>
                  ) : currentHtml ? (
                    <DashboardViewer html={currentHtml} />
                  ) : (
                    <div className="w-full h-[600px] bg-zinc-900/10 border border-dashed border-zinc-800 rounded-3xl flex flex-col items-center justify-center text-zinc-600 group hover:border-amber-400/20 transition-all">
                       <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" viewBox="0 0 256 256" className="mb-4 opacity-20"><path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Z"/></svg>
                       <p className="text-[10px] font-black uppercase tracking-[0.4em]">Aguardando Dados Brutos</p>
                    </div>
                  )}
               </div>
            </section>
          </>
        ) : (
          <section className="space-y-8 animate-fade-in">
             <header className="space-y-2">
                <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">Histórico <span className="text-amber-400 not-italic">Recente</span></h2>
                <p className="text-zinc-500 text-xs">Suas últimas 15 sínteses de dados.</p>
             </header>

             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {history.map(item => (
                   <div key={item.id} className="bg-zinc-900/60 border border-zinc-800 p-6 rounded-3xl space-y-4 hover:border-amber-400/30 transition-all cursor-pointer group" onClick={() => loadFromHistory(item)}>
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest bg-amber-400/10 px-2 py-1 rounded-lg">Dashboard</span>
                         <span className="text-[10px] text-zinc-600 font-mono">{new Date(item.timestamp).toLocaleString()}</span>
                      </div>
                      <h4 className="text-white font-bold text-sm">Análise de Dados Sintética</h4>
                      <p className="text-zinc-500 text-[10px] line-clamp-2">Insights baseados em {Object.keys(item.data[0] || {}).join(', ')}</p>
                      <button className="w-full py-2 bg-zinc-800 group-hover:bg-amber-400 group-hover:text-black text-zinc-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Abrir Dashboard</button>
                   </div>
                ))}
                {history.length === 0 && (
                  <div className="col-span-full py-24 border border-dashed border-zinc-800 rounded-3xl flex items-center justify-center text-zinc-600">
                    Nenhuma análise salva no histórico.
                  </div>
                )}
             </div>
          </section>
        )}
      </main>

      {showKeyModal && (
        <ApiKeyOverlay 
          onKeySelected={handleKeySelected} 
          onClose={() => setShowKeyModal(false)}
          isValidating={isValidatingKey}
        />
      )}

      <div className="fixed bottom-0 right-0 p-6 flex flex-col gap-3 z-[120]">
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(t => t.filter(x => x.id !== toast.id))} />
        ))}
      </div>
    </div>
  );
}
