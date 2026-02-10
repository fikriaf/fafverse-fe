
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = [
    { id: '1', title: 'Initialize Terminal', category: 'System > Core', icon: 'terminal', path: '/core' },
    { id: '2', title: 'View Latest Build', category: 'Projects > Deployments', icon: 'build', path: '/vault' },
    { id: '3', title: 'Cyber-Core Dashboard', category: 'Workspace > Development', icon: 'dashboard_customize', path: '/core' },
    { id: '4', title: 'Neural Sync Lab', category: 'Neural > Experiments', icon: 'science', path: '/lab' },
    { id: '5', title: 'Manage Agents', category: 'Neural > Orchestration', icon: 'psychology', path: '/agents' },
    { id: '6', title: 'Task Queue', category: 'Tasks > Management', icon: 'check_circle', path: '/tasks' },
    { id: '7', title: 'Feature Proposals', category: 'Consensus > Voting', icon: 'how_to_vote', path: '/proposals' },
    { id: '8', title: 'View System Logs', category: 'Root > Data > Runtime', icon: 'description', path: '/logs' },
  ];

  const filteredCommands = commands.filter(cmd => 
    cmd.title.toLowerCase().includes(search.toLowerCase()) || 
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        const selected = filteredCommands[selectedIndex];
        if (selected) {
          navigate(selected.path);
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, navigate, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh] px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-void-black/80 backdrop-blur-xl" onClick={onClose}></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-void-black border border-primary/20 rounded-lg shadow-[0_0_50px_rgba(0,246,255,0.1)] overflow-hidden flex flex-col max-h-[70vh] animate-in fade-in slide-in-from-top-4 duration-300">
        
        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(0deg,rgba(0,0,0,0)_0%,rgba(0,246,255,0.1)_50%,rgba(0,0,0,0)_100%)] h-24 animate-[scan_3s_linear_infinite]"></div>

        {/* Input */}
        <div className="p-4 border-b border-primary/10">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 material-icons-round text-primary/60 text-xl">search</span>
            <input 
              ref={inputRef}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-surface-dark/50 border border-primary/30 rounded-md py-4 pl-12 pr-4 text-xl font-terminal text-primary placeholder-primary/30 focus:outline-none focus:ring-1 focus:ring-primary shadow-[0_0_15px_rgba(0,246,255,0.1)] transition-all" 
              placeholder="Type a command or search..." 
              type="text"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-50">
              <kbd className="px-2 py-1 rounded bg-primary/10 border border-primary/20 text-[10px] font-mono font-bold text-primary">ESC</kbd>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-4">
          <section>
            <h3 className="px-3 py-2 text-[10px] font-terminal font-bold text-primary/40 uppercase tracking-[0.2em]">Available Commands</h3>
            <div className="space-y-1">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, index) => (
                  <div 
                    key={cmd.id}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => {
                      navigate(cmd.path);
                      onClose();
                    }}
                    className={`group flex items-center justify-between p-3 cursor-pointer transition-all duration-200 rounded-md ${
                      index === selectedIndex ? 'bg-primary/10 border-l-2 border-primary translate-x-1' : 'hover:bg-primary/5'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`material-icons-round transition-colors ${index === selectedIndex ? 'text-primary' : 'text-slate-500'}`}>{cmd.icon}</span>
                      <div>
                        <div className={`text-sm font-semibold font-terminal ${index === selectedIndex ? 'text-primary' : 'text-slate-200'}`}>{cmd.title}</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider font-terminal">{cmd.category}</div>
                      </div>
                    </div>
                    {index === selectedIndex && (
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-primary/40 uppercase">Execute</span>
                        <span className="material-icons-round text-sm text-primary/40">keyboard_return</span>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-primary/20 font-terminal uppercase italic tracking-widest">No matching protocols found</div>
              )}
            </div>
          </section>

          {/* Neural Agents (Mini Section) */}
          <section className="pt-4 border-t border-primary/5">
             <h3 className="px-3 py-2 text-[10px] font-terminal font-bold text-primary/40 uppercase tracking-[0.2em]">Neural Agents</h3>
             <div className="grid grid-cols-2 gap-2 px-2">
               <div className="flex items-center gap-3 p-3 bg-surface-dark/40 border border-primary/10 rounded hover:border-primary/40 transition-colors cursor-pointer group">
                 <img className="w-8 h-8 rounded border border-primary/20 grayscale group-hover:grayscale-0" src="https://picsum.photos/seed/aura/50/50" alt="" />
                 <div>
                   <div className="text-[10px] font-bold text-primary">Aura</div>
                   <div className="text-[8px] text-slate-500 font-terminal">LLM-01 Active</div>
                 </div>
               </div>
               <div className="flex items-center gap-3 p-3 bg-surface-dark/40 border border-primary/10 rounded hover:border-primary/40 transition-colors cursor-pointer group">
                 <img className="w-8 h-8 rounded border border-primary/20 grayscale group-hover:grayscale-0" src="https://picsum.photos/seed/sentinel/50/50" alt="" />
                 <div>
                   <div className="text-[10px] font-bold text-primary">Sentinel</div>
                   <div className="text-[8px] text-slate-500 font-terminal">Security Idle</div>
                 </div>
               </div>
             </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-3 bg-void-black/80 border-t border-primary/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-slate-500">
              <span className="material-icons-round text-xs">keyboard_arrow_up</span>
              <span className="material-icons-round text-xs">keyboard_arrow_down</span>
              <span className="text-[9px] font-terminal uppercase tracking-widest ml-1">Navigate</span>
            </div>
            <div className="w-px h-3 bg-primary/20"></div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <span className="material-icons-round text-xs">keyboard_return</span>
              <span className="text-[9px] font-terminal uppercase tracking-widest ml-1">Execute</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-[9px] font-mono text-primary uppercase tracking-tighter">Connection Stable: 14ms</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
