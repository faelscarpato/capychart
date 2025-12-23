
import React, { useState, useRef } from 'react';
// @ts-ignore
import Papa from 'https://esm.sh/papaparse@5.4.1';

interface DataIngestionProps {
  onDataReady: (data: any) => void;
  isProcessing: boolean;
}

const DataIngestion: React.FC<DataIngestionProps> = ({ onDataReady, isProcessing }) => {
  const [activeTab, setActiveTab] = useState<'paste' | 'upload'>('paste');
  const [textData, setTextData] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleProcessText = () => {
    if (!textData.trim()) return;
    Papa.parse(textData, {
      header: true,
      skipEmptyLines: true,
      complete: (results: any) => onDataReady(results.data),
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results: any) => onDataReady(results.data),
      });
    }
  };

  return (
    <div className="w-full bg-zinc-900/40 backdrop-blur-3xl border border-zinc-800 rounded-3xl p-6 shadow-2xl">
      <div className="flex gap-4 mb-6 border-b border-zinc-800 pb-4">
        <button 
          onClick={() => setActiveTab('paste')}
          className={`text-xs font-black uppercase tracking-widest pb-2 transition-all ${activeTab === 'paste' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-zinc-600'}`}
        >
          Colar Dados
        </button>
        <button 
          onClick={() => setActiveTab('upload')}
          className={`text-xs font-black uppercase tracking-widest pb-2 transition-all ${activeTab === 'upload' ? 'text-amber-400 border-b-2 border-amber-400' : 'text-zinc-600'}`}
        >
          Upload CSV/JSON
        </button>
      </div>

      {activeTab === 'paste' ? (
        <textarea
          value={textData}
          onChange={(e) => setTextData(e.target.value)}
          placeholder="Cole aqui seu CSV ou JSON..."
          className="w-full h-48 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-zinc-300 font-mono text-xs focus:border-amber-400/50 outline-none transition-all resize-none"
        />
      ) : (
        <div 
          onClick={() => fileRef.current?.click()}
          className="w-full h-48 border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-amber-400/30 transition-all text-zinc-600 group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256" className="group-hover:text-amber-400 transition-colors mb-2"><path d="M208,80H171.64A84,84,0,1,0,80,171.64V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V176h16a16,16,0,0,0,16-16V144h32a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Z"></path></svg>
          <span className="text-xs font-bold uppercase tracking-widest">Selecionar Arquivo</span>
          <input ref={fileRef} type="file" accept=".csv,.json,.txt" className="hidden" onChange={handleFileUpload} />
        </div>
      )}

      <button
        onClick={handleProcessText}
        disabled={isProcessing || (activeTab === 'paste' && !textData)}
        className="w-full mt-6 py-4 bg-amber-400 hover:bg-amber-300 text-black font-black rounded-2xl transition-all disabled:opacity-50 disabled:grayscale shadow-xl shadow-amber-400/10 uppercase tracking-widest text-xs"
      >
        {isProcessing ? 'Analisando Estrutura...' : 'Preparar Análise'}
      </button>
    </div>
  );
};

export default DataIngestion;
