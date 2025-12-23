
import React from 'react';
import { GenerationType } from '../types';

interface SidebarProps {
  activeTab: GenerationType;
  onTabChange: (tab: GenerationType) => void;
  isApiKeyActive: boolean;
  onOpenKeyModal: () => void;
}

export default function Sidebar({ activeTab, onTabChange, isApiKeyActive, onOpenKeyModal }: SidebarProps) {
  const tabs = [
    { 
      id: GenerationType.DASHBOARD, 
      icon: <path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Z"/>, 
      label: "Novo Dashboard" 
    },
    { 
      id: GenerationType.HISTORY, 
      icon: <path d="M128,32a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,32Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,208Z"/><path d="M128,80a8,8,0,0,0-8,8v40a8,8,0,0,0,8,8h32a8,8,0,0,0,0-16H136V88A8,8,0,0,0,128,80Z"/>, 
      label: "Histórico" 
    }
  ];

  return (
    <nav className="fixed z-[90] bg-zinc-950/80 backdrop-blur-2xl border-zinc-800 bottom-0 w-full h-auto flex flex-row items-center justify-around py-3 border-t md:left-0 md:top-0 md:bottom-0 md:w-20 md:flex-col md:justify-start md:py-10 md:gap-8 md:border-r md:border-t-0">
      <div className="hidden md:flex w-12 h-12 rounded-2xl items-center justify-center text-black mb-10 transition-all bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.3)]">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 256 256">
          <path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Z"/>
        </svg>
      </div>

      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`relative p-3 rounded-xl transition-all group ${activeTab === tab.id ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}
          title={tab.label}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 256 256">{tab.icon}</svg>
          <span className="hidden md:block absolute left-full ml-4 px-3 py-1 bg-zinc-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[100]">
            {tab.label}
          </span>
        </button>
      ))}

      <button 
        onClick={onOpenKeyModal}
        className={`md:mt-auto p-3 rounded-xl transition-all ${isApiKeyActive ? 'text-green-500 hover:bg-green-500/10' : 'text-zinc-500 hover:text-amber-400 hover:bg-zinc-900'}`}
        title="Configurar Chave API"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
          <path d="M208,80H171.64A84,84,0,1,0,80,171.64V208a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V176h16a16,16,0,0,0,16-16V144h32a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM128,144a16,16,0,1,1,16-16A16,16,0,0,1,128,144Z"></path>
        </svg>
      </button>
    </nav>
  );
}
