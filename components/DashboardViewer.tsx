
import React from 'react';

interface DashboardViewerProps {
  html: string;
}

const DashboardViewer: React.FC<DashboardViewerProps> = ({ html }) => {
  if (!html) return null;

  return (
    <div className="w-full h-[600px] bg-white rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 mt-8 relative">
       <div className="absolute top-4 left-4 flex gap-1.5 z-10 pointer-events-none">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
       </div>
       <iframe
          srcDoc={html}
          title="CapyChart Output"
          className="w-full h-full border-none"
          sandbox="allow-scripts"
       />
    </div>
  );
};

export default DashboardViewer;
