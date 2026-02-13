import React from 'react';
import { Microscope } from 'lucide-react';

const PageLoader: React.FC = () => (
  <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1a3f71]/95 backdrop-blur-sm">
    <div className="relative">
      {/* Microscope icon with pulse */}
      <div className="animate-[pulse_1.5s_ease-in-out_infinite]">
        <Microscope size={64} className="text-[#d5af34]" strokeWidth={2} />
      </div>
      {/* Liquid/droplet dots - lab analysis feel */}
      <div className="absolute -right-2 -top-1 flex gap-1">
        <span className="h-2 w-2 rounded-full bg-[#d5af34] animate-[bounce_0.6s_ease-in-out_infinite]" style={{ animationDelay: '0ms' }} />
        <span className="h-2 w-2 rounded-full bg-[#d5af34] animate-[bounce_0.6s_ease-in-out_infinite]" style={{ animationDelay: '150ms' }} />
        <span className="h-2 w-2 rounded-full bg-[#d5af34] animate-[bounce_0.6s_ease-in-out_infinite]" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
    <p className="mt-6 text-white font-bold text-sm uppercase tracking-widest animate-pulse">
      Loading...
    </p>
    <p className="mt-2 text-slate-300 text-xs">
      Veterinary Diagnostic Services
    </p>
    {/* Progress bar */}
    <div className="mt-8 w-48 h-1 bg-white/20 rounded-full overflow-hidden">
      <div className="h-full w-1/3 bg-[#d5af34] rounded-full animate-[shimmer_1.2s_ease-in-out_infinite]" />
    </div>
    <style>{`
      @keyframes shimmer {
        0%, 100% { transform: translateX(-100%); }
        50% { transform: translateX(200%); }
      }
    `}</style>
  </div>
);

export default PageLoader;
