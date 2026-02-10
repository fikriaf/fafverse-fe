
import React from 'react';

interface ObservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  protocolName?: string;
}

const ObservationModal: React.FC<ObservationModalProps> = ({ isOpen, onClose, protocolName = "PROTOCOL ALPHA: EMERGENT PATTERN" }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-void-black/90 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-surface-dark border border-primary/30 rounded-lg shadow-[0_0_50px_rgba(0,246,255,0.1)] overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-primary/10 flex justify-between items-start">
          <div>
            <p className="font-terminal text-[10px] text-primary uppercase tracking-[0.4em] mb-2">Detailed Observation</p>
            <h2 className="font-terminal text-2xl md:text-3xl font-bold text-white uppercase tracking-tight">{protocolName}</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-white/40 hover:text-white transition-colors"
          >
            <span className="material-icons-round">close</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-primary/10">
          
          {/* Snapshot T-1 */}
          <div className="p-6 md:p-8 space-y-4">
            <div className="flex justify-between items-center font-terminal text-[10px] uppercase tracking-widest text-primary/40">
              <span>Snapshot T-1</span>
              <span>2023-10-15 09:40:01</span>
            </div>
            <div className="font-terminal text-xs md:text-sm text-primary/60 leading-relaxed bg-void-black/40 p-4 rounded border border-primary/5">
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">1</span>
                <span>{'{'}</span>
              </div>
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">2</span>
                <span>"node_state": "idle",</span>
              </div>
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">3</span>
                <span>"activity_index": 0.042,</span>
              </div>
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">4</span>
                <span>"vectors": [</span>
              </div>
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">5</span>
                <span>0.01, 0.02, 0.01</span>
              </div>
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">6</span>
                <span>],</span>
              </div>
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">7</span>
                <span>"anomaly_score": 0.0012,</span>
              </div>
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">8</span>
                <span>"status": "nominal"</span>
              </div>
              <div className="flex gap-4">
                <span className="opacity-20 select-none text-right w-4">9</span>
                <span>{'}'}</span>
              </div>
            </div>
          </div>

          {/* Snapshot Active */}
          <div className="p-6 md:p-8 space-y-4 bg-primary/[0.02]">
            <div className="flex justify-between items-center font-terminal text-[10px] uppercase tracking-widest text-primary">
              <span>Snapshot Active</span>
              <span className="text-primary/60">2023-10-15 09:44:12</span>
            </div>
            <div className="font-terminal text-xs md:text-sm leading-relaxed bg-void-black/60 p-4 rounded border border-primary/20">
              <div className="flex gap-4 text-primary/40">
                <span className="opacity-20 select-none text-right w-4">1</span>
                <span>{'{'}</span>
              </div>
              <div className="flex gap-4 text-primary/40">
                <span className="opacity-20 select-none text-right w-4">2</span>
                <span>"node_state": "active",</span>
              </div>
              <div className="flex gap-4 bg-green-500/10 text-green-400 -mx-4 px-4 py-0.5">
                <span className="opacity-20 select-none text-right w-4">3</span>
                <span className="font-bold">"activity_index": 0.892, +++</span>
              </div>
              <div className="flex gap-4 text-primary/40">
                <span className="opacity-20 select-none text-right w-4">4</span>
                <span>"vectors": [</span>
              </div>
              <div className="flex gap-4 bg-green-500/10 text-green-400 -mx-4 px-4 py-0.5">
                <span className="opacity-20 select-none text-right w-4">5</span>
                <span className="font-bold">0.44, 0.82, 0.91 +++</span>
              </div>
              <div className="flex gap-4 text-primary/40">
                <span className="opacity-20 select-none text-right w-4">6</span>
                <span>],</span>
              </div>
              <div className="flex gap-4 bg-primary/20 text-primary -mx-4 px-4 py-0.5">
                <span className="opacity-20 select-none text-right w-4">7</span>
                <span className="font-bold italic">"anomaly_score": 9.214, !!!</span>
              </div>
              <div className="flex gap-4 bg-red-500/20 text-red-400 -mx-4 px-4 py-0.5">
                <span className="opacity-20 select-none text-right w-4">8</span>
                <span className="font-bold">"status": "CRITICAL" ---</span>
              </div>
              <div className="flex gap-4 text-primary/40">
                <span className="opacity-20 select-none text-right w-4">9</span>
                <span>{'}'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-void-black/40 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border border-primary/30 rounded overflow-hidden grayscale">
              <img src="https://picsum.photos/seed/observer/80/80" alt="Observer" />
            </div>
            <div>
              <p className="text-[9px] font-terminal text-primary/40 uppercase tracking-widest">Assigned Observer</p>
              <p className="text-xs font-terminal text-white font-bold">NEURAL_NET_04-B</p>
            </div>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-initial px-6 py-2 border border-primary/30 text-primary hover:bg-primary/10 text-[10px] font-terminal font-bold uppercase tracking-widest transition-all">
              Export Logs
            </button>
            <button 
              onClick={onClose}
              className="flex-1 md:flex-initial px-6 py-2 bg-primary text-void-black hover:bg-white text-[10px] font-terminal font-bold uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(0,246,255,0.3)]"
            >
              Acknowledge Signal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ObservationModal;
