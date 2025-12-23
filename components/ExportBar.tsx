
import React from 'react';

interface ExportBarProps {
  html: string;
  data: any;
  onReset: () => void;
}

const ExportBar: React.FC<ExportBarProps> = ({ html, data, onReset }) => {
  const downloadHtml = () => {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `capychart-elite-${Date.now()}.html`;
    a.click();
  };

  const copyRawData = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    alert('Dados JSON copiados para a área de transferência!');
  };

  return (
    <div className="flex flex-wrap items-center gap-4 bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 p-4 rounded-3xl mt-6 shadow-xl">
      <button 
        onClick={downloadHtml}
        className="flex-1 py-3 bg-amber-400 hover:bg-amber-300 text-black font-black rounded-2xl flex items-center justify-center gap-2 transition-all text-[10px] uppercase tracking-widest"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256"><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM93.66,82.34,120,56V144a8,8,0,0,0,16,0V56l26.34,26.34a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40a8,8,0,0,0,11.32,11.32Z"></path></svg>
        Baixar Dashboard HTML
      </button>
      
      <button 
        onClick={copyRawData}
        className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all text-[10px] uppercase tracking-widest border border-zinc-700"
      >
        Copiar JSON
      </button>

      <button 
        onClick={onReset}
        className="px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold rounded-2xl transition-all text-[10px] uppercase tracking-widest border border-red-500/20"
      >
        Nova Análise
      </button>
    </div>
  );
};

export default ExportBar;
