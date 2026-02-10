
import React, { useState } from 'react';
import ObservationModal from '../components/ObservationModal';

const LabView: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeProtocol, setActiveProtocol] = useState<string | undefined>(undefined);

  const experiments = [
    { 
      title: 'Neural Synapse v2', 
      status: 'Running', 
      desc: 'Biological-inspired recursive neural architecture focused on long-term memory persistence.', 
      tags: ['PYTHON', 'TENSORFLOW', 'GPT-4'],
      code: 'import tensorflow as tf\ndef process_node(data):\n  return tf.nn.relu(data)\n// Training epoch: 452/1000'
    },
    { 
      title: 'Procedural Terrain Gen', 
      status: 'Paused', 
      desc: 'Infinite isometric landscape generator using multi-octave simplex noise.', 
      tags: ['C++', 'VULKAN'],
      image: 'https://picsum.photos/seed/terrain/400/200'
    },
    { 
      title: 'LLM Sentiment Crawler', 
      status: 'Idea', 
      desc: 'Real-time mass ingestion of social protocols to map emotional trajectories.', 
      tags: ['RUST', 'WASM'],
      image: 'https://picsum.photos/seed/llm/400/200'
    },
    { 
      title: 'EGO_KILLER.AI', 
      status: 'Terminated', 
      desc: 'Unsupervised feedback loop designed to identify human bias. Project halted due to unethical recursion.', 
      tags: ['CRITICAL', 'ETHICS'],
      isDead: true
    },
  ];

  const handleOpenDetails = (title: string) => {
    setActiveProtocol(title.toUpperCase());
    setIsModalOpen(true);
  };

  return (
    <div className="p-8 space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-primary/10 pb-6">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter italic flex items-center gap-2">
            <span className="text-primary">LAB</span>
            <span className="opacity-50">Experiments</span>
          </h1>
          <p className="text-[10px] font-terminal text-primary/60 uppercase tracking-widest mt-1">FAFVERSE_OS // CORE_VERSION_4.2.0</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {['All 24', 'Running 8', 'Idea 12', 'Paused 2'].map((btn, i) => (
            <button key={i} className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${i === 0 ? 'bg-primary text-black border-primary' : 'border-primary/20 text-primary hover:border-primary'}`}>
              {btn}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experiments.map((exp, i) => (
          <div key={i} className={`brutalist-card bg-surface-dark/60 rounded-lg overflow-hidden flex flex-col ${exp.isDead ? 'opacity-60 grayscale' : ''}`}>
            <div className="relative h-40 bg-void-black/40 overflow-hidden flex flex-col">
              <div className="absolute top-3 right-3 z-10">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-widest ${exp.status === 'Running' ? 'bg-primary/10 border-primary text-primary' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
                  {exp.status}
                </span>
              </div>
              {exp.image ? (
                <img src={exp.image} alt={exp.title} className="w-full h-full object-cover opacity-50" />
              ) : exp.code ? (
                <pre className="p-4 font-terminal text-[10px] text-primary/60 leading-relaxed overflow-hidden">
                  {exp.code}
                </pre>
              ) : (
                <div className="flex-1 flex items-center justify-center border-b border-primary/5">
                  <span className="material-icons-round text-primary/20 text-6xl">science</span>
                </div>
              )}
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className={`text-lg font-bold mb-2 uppercase ${exp.isDead ? 'line-through text-slate-500' : 'text-white'}`}>{exp.title}</h3>
              <p className="text-sm text-slate-400 font-light italic mb-4 leading-relaxed">"{exp.desc}"</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {exp.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 border border-primary/20 text-[9px] font-terminal text-primary rounded">{tag}</span>
                ))}
              </div>
              <div className="mt-auto flex gap-3">
                <button 
                  onClick={() => handleOpenDetails(exp.title)}
                  className="flex-1 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-black text-[10px] font-bold uppercase transition-all border border-primary/20"
                >
                  Details
                </button>
                <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-white text-[10px] font-bold uppercase transition-all">Demo</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Observation Modal */}
      <ObservationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        protocolName={activeProtocol ? `PROTOCOL ${activeProtocol}: EMERGENT PATTERN` : undefined}
      />
    </div>
  );
};

export default LabView;
