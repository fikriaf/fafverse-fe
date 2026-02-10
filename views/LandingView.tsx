
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingView: React.FC = () => {
  const navigate = useNavigate();

  const cards = [
    { id: '001', title: 'Core', desc: 'Central intelligence hub and primary processing unit.', color: 'text-primary', borderColor: 'border-primary/40', status: 'Active', path: '/core' },
    { id: '002', title: 'Lab', desc: 'Experimental playground for testing new AI architectures.', color: 'text-accent-magenta', borderColor: 'border-accent-magenta/40', status: '14 Nodes', path: '/lab' },
    { id: '003', title: 'Agents', desc: 'Management and coordination of autonomous entities.', color: 'text-primary', borderColor: 'border-primary/40', status: '04 Units', path: '/agents' },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 text-center">
        <div className="inline-block mb-6">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-[10px] uppercase tracking-[0.2em] font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span>Neural Link Established</span>
          </div>
        </div>
        
        <h1 className="font-terminal text-7xl md:text-9xl font-bold text-white mb-4 glow-text tracking-tighter">
          FAF<span className="text-primary">VERSE</span>
        </h1>
        
        <p className="font-terminal text-lg md:text-xl text-primary/80 mb-12 uppercase tracking-[0.3em]">
          Personal AI Development Universe
        </p>
        
        <div className="flex justify-center items-center">
          <button 
            onClick={() => navigate('/core')}
            className="group relative px-12 py-4 bg-primary text-background-dark font-mono font-bold text-lg rounded-full hover:bg-white transition-all duration-300 glow-border active:scale-95"
          >
            ENTER VOID
            <div className="absolute -inset-1 rounded-full bg-primary/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div 
            key={card.id}
            onClick={() => navigate(card.path)}
            className="brutalist-card bg-surface-dark p-8 group relative overflow-hidden cursor-pointer"
          >
            <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-primary/30">{card.id}</div>
            <div className="mb-6">
              <div className={`w-12 h-12 flex items-center justify-center border ${card.borderColor} ${card.color}`}>
                <span className="material-icons-round">
                  {card.title === 'Core' ? 'security' : card.title === 'Lab' ? 'science' : 'psychology'}
                </span>
              </div>
            </div>
            <h3 className="font-terminal text-2xl font-bold text-white mb-2 uppercase tracking-tight">{card.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{card.desc}</p>
            <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center">
              <span className={`text-[10px] font-mono ${card.color} uppercase tracking-widest`}>STATUS: {card.status}</span>
              <span className={`material-icons-round text-sm ${card.color} group-hover:translate-x-1 transition-transform`}>arrow_forward</span>
            </div>
          </div>
        ))}
      </section>

      {/* Footer Meta */}
      <footer className="border-t border-primary/10 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
            © 2024 FAFVERSE SYSTEMS // NO RIGHTS RESERVED
          </div>
          <div className="flex items-center space-x-6 text-slate-400">
            <a href="#" className="hover:text-primary font-mono text-[10px] tracking-widest uppercase">Github</a>
            <a href="#" className="hover:text-primary font-mono text-[10px] tracking-widest uppercase">Twitter</a>
            <a href="#" className="hover:text-primary font-mono text-[10px] tracking-widest uppercase">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingView;
