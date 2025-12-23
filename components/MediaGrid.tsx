
import React, { useState } from 'react';
import { MediaItem } from '../types';

interface MediaGridProps {
  items: MediaItem[];
}

const MediaGrid: React.FC<MediaGridProps> = ({ items }) => {
  const [previewCode, setPreviewCode] = useState<string | null>(null);

  const downloadCode = (item: MediaItem) => {
    const isReact = item.url.includes('import React');
    const blob = new Blob([item.url], { type: isReact ? 'text/javascript' : 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = isReact ? `app-${item.id}.js` : `index-${item.id}.html`;
    a.click();
  };

  if (items.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-24 border-2 border-dashed border-zinc-900 rounded-3xl opacity-50">
        <p className="text-zinc-600 font-medium">Nenhuma criação no repositório.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="group relative bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-amber-400/30 transition-all shadow-xl">
            <div className="aspect-square bg-zinc-950 flex items-center justify-center overflow-hidden relative">
              {item.type === 'image' && <img src={item.url} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="" />}
              {item.type === 'video' && <video src={item.url} className="w-full h-full object-cover" controls loop muted />}
              {item.type === 'text' && <div className="p-6 h-full w-full overflow-y-auto text-zinc-400 text-xs leading-relaxed"><p className="whitespace-pre-wrap">{item.url}</p></div>}
              {item.type === 'code' && (
                <div className="p-4 h-full w-full bg-zinc-950 font-mono text-[10px] text-amber-400/70 overflow-hidden relative group/code">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10"></div>
                  <pre className="whitespace-pre-wrap">{item.url.slice(0, 500)}...</pre>
                  <button 
                    onClick={() => setPreviewCode(item.url)}
                    className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 opacity-0 group-hover/code:opacity-100 transition-opacity"
                  >
                    <span className="bg-amber-400 text-black px-4 py-2 rounded-lg font-bold text-xs">ABRIR PREVIEW</span>
                  </button>
                </div>
              )}
            </div>
            
            <div className="p-4 bg-zinc-900/90">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase bg-zinc-800 text-zinc-500">
                  {item.type}
                </span>
                <span className="text-[10px] text-zinc-600">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-zinc-400 text-xs line-clamp-2 italic">"{item.prompt}"</p>
              
              <div className="mt-4 flex gap-2">
                {item.type === 'code' ? (
                  <>
                    <button onClick={() => downloadCode(item)} className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-bold transition-colors">Download</button>
                    <button onClick={() => { navigator.clipboard.writeText(item.url); alert('Copiado!'); }} className="p-2 bg-zinc-800 text-zinc-400 rounded-lg">📋</button>
                  </>
                ) : (
                  <a href={item.url} download className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-bold text-center">Salvar</a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {previewCode && (
        <div className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-xl flex flex-col p-4 md:p-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
               Live Preview
            </h3>
            <button onClick={() => setPreviewCode(null)} className="p-2 bg-zinc-800 text-white rounded-full hover:bg-red-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"></path></svg>
            </button>
          </div>
          <div className="flex-1 bg-white rounded-2xl overflow-hidden shadow-2xl">
            <iframe 
              srcDoc={previewCode} 
              title="Preview" 
              className="w-full h-full border-none"
              sandbox="allow-scripts allow-modals allow-forms"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default MediaGrid;
