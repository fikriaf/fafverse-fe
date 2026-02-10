
import React, { useState } from 'react';

const VaultView: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState('CORE_MODULE.SH');

  const files = [
    { name: 'CORE_MODULE.SH', type: 'SH-Script', size: '12.4 KB', modified: '2023.11.24', icon: 'code', isPrivate: true },
    { name: 'UI_MOCKUP_01.PNG', type: 'PNG Image', size: '2.1 MB', modified: '2023.11.22', icon: 'image' },
    { name: 'TRAINING_SET.JSON', type: 'JSON Dataset', size: '148 MB', modified: '2023.11.20', icon: 'data_object', isPrivate: true },
    { name: 'LEGACY_DEPS.ZIP', type: 'Archive', size: '15.7 MB', modified: '2023.11.19', icon: 'inventory_2' },
  ];

  return (
    <div className="flex h-full overflow-hidden">
      {/* File Tree Sidebar */}
      <aside className="w-64 border-r border-primary/10 bg-surface-dark/50 flex flex-col">
        <div className="p-4 flex items-center justify-between border-b border-primary/10">
          <span className="text-[10px] font-terminal font-bold text-primary uppercase tracking-widest">Navigation_Tree</span>
          <span className="material-icons-round text-xs text-primary/40">unfold_more</span>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="space-y-2 text-xs font-terminal">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-icons-round text-sm">storage</span>
              <span>FAF_VAULT</span>
            </div>
            <div className="ml-4 space-y-1">
              <div className="flex items-center gap-2 text-slate-500 hover:text-primary cursor-pointer">
                <span className="material-icons-round text-sm">chevron_right</span>
                <span>ENGINE</span>
              </div>
              <div className="flex items-center gap-2 text-primary">
                <span className="material-icons-round text-sm">expand_more</span>
                <span className="font-bold">PROJECTS</span>
              </div>
              <div className="ml-6 space-y-1 text-[10px]">
                <div className="text-primary/60 border-l-2 border-primary/20 pl-4 py-1">PROTOCOL_X</div>
                <div className="text-slate-500 hover:text-primary pl-4 py-1 cursor-pointer">VOID_RENDERER</div>
                <div className="text-slate-500 hover:text-primary pl-4 py-1 cursor-pointer">NEURAL_NET_V4</div>
              </div>
            </div>
          </div>
        </nav>
        <div className="p-4 border-t border-primary/10 bg-void-black/30">
          <div className="flex justify-between text-[9px] font-terminal mb-2 uppercase">
            <span className="text-slate-500">Vault_Status</span>
            <span className="text-primary">84% FULL</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: '84%' }}></div>
          </div>
        </div>
      </aside>

      {/* Main Grid */}
      <section className="flex-1 flex flex-col bg-background-dark/30">
        <div className="h-12 border-b border-primary/10 flex items-center justify-between px-6 bg-void-black/20">
          <div className="flex items-center gap-2 text-[10px] font-terminal text-primary/60 uppercase">
            <span>ROOT</span>
            <span className="material-icons-round text-xs">chevron_right</span>
            <span>PROJECTS</span>
            <span className="material-icons-round text-xs">chevron_right</span>
            <span className="text-primary font-bold">PROTOCOL_X</span>
          </div>
          <button className="bg-primary text-black text-[10px] font-bold px-4 py-1.5 flex items-center gap-2 uppercase tracking-widest hover:bg-white transition-all">
            <span className="material-icons-round text-sm">upload_file</span>
            UPLOAD_ASSET
          </button>
        </div>

        <div className="flex-1 p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 auto-rows-max">
          {files.map((file) => (
            <div 
              key={file.name}
              onClick={() => setSelectedFile(file.name)}
              className={`brutalist-card p-4 flex flex-col cursor-pointer transition-all ${selectedFile === file.name ? 'border-primary ring-1 ring-primary/30 bg-primary/5' : 'bg-surface-dark/40 border-primary/10'}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="material-icons-round text-primary">{file.icon}</span>
                </div>
                {file.isPrivate && <span className="px-2 py-0.5 border border-primary text-[8px] font-terminal text-primary uppercase">Private</span>}
              </div>
              <h3 className="text-sm font-bold font-terminal text-white mb-1 truncate">{file.name}</h3>
              <p className="text-[10px] font-terminal text-primary/40 uppercase tracking-tighter">{file.type} / {file.size}</p>
              <div className="mt-6 pt-4 border-t border-primary/5 space-y-2">
                <div className="flex justify-between items-center text-[9px] font-terminal">
                  <span className="text-slate-500 uppercase">Modified:</span>
                  <span className="text-slate-300">{file.modified}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Metadata Inspector */}
      <aside className="w-80 border-l border-primary/10 bg-surface-dark/50 flex flex-col">
        <div className="p-4 border-b border-primary/10">
          <span className="text-[10px] font-terminal font-bold text-primary uppercase tracking-widest">Metadata_Inspector</span>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="aspect-video bg-void-black border border-primary/10 flex items-center justify-center relative group overflow-hidden">
            <img src={`https://picsum.photos/seed/${selectedFile}/400/225`} className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
            <span className="absolute material-icons-round text-primary/20 text-4xl group-hover:scale-110 transition-transform">visibility</span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white font-terminal truncate mb-1">{selectedFile}</h2>
            <p className="text-[10px] font-terminal text-primary/50 uppercase tracking-widest">UID: FAF-VAULT-2023-X99</p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-icons-round text-sm text-primary">history</span>
              <span className="text-[10px] font-bold font-terminal text-primary uppercase tracking-widest">Version_History</span>
            </div>
            <div className="space-y-4 relative ml-2">
              <div className="absolute left-0 top-1 bottom-1 w-[1px] bg-primary/10"></div>
              <div className="relative pl-6">
                <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20"></div>
                <div className="text-xs font-terminal font-bold">v1.0.4 - LATEST</div>
                <div className="text-[9px] font-terminal text-primary/40">Commit [A8F2] • 2023.11.24</div>
                <p className="text-[10px] text-slate-500 mt-2 italic">Optimization of neural routing protocols.</p>
              </div>
              <div className="relative pl-6 opacity-40">
                <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-slate-700"></div>
                <div className="text-xs font-terminal font-bold">v1.0.3</div>
                <div className="text-[9px] font-terminal text-primary/40">Commit [B22C] • 2023.11.15</div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-primary/10 grid grid-cols-2 gap-2">
          <button className="border border-primary/20 hover:bg-primary/10 text-primary py-2 text-[10px] font-terminal font-bold uppercase tracking-widest transition-all">Download</button>
          <button className="border border-accent-magenta/20 hover:bg-accent-magenta/10 text-accent-magenta py-2 text-[10px] font-terminal font-bold uppercase tracking-widest transition-all">Archive</button>
        </div>
      </aside>
    </div>
  );
};

export default VaultView;
