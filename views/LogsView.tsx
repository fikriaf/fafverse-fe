
import React from 'react';

const LogsView: React.FC = () => {
  const posts = [
    { 
      date: '04.22.2024 — 11:45 UTC', 
      title: 'Quantizing the Aesthetic: How noise shapes UI.', 
      desc: 'The intersection of digital noise and brutalist architecture creates a vacuum where minimalism thrives. Exploring how to render invisible data patterns as decorative UI elements.',
      tags: ['Research', 'Lab-02']
    },
    { 
      date: '04.18.2024 — 09:12 UTC', 
      title: 'The Ghost in the Vector: LLM Latent Spaces.', 
      desc: 'Mapping the manifold of human thought through high-dimensional vectors reveals startling clusters of concepts. It is not just math; it is a mirror.',
      tags: ['Theory'],
      img: 'https://picsum.photos/seed/vector/800/400'
    },
    { 
      date: '04.15.2024 — 23:59 UTC', 
      title: 'Defragmenting the Void Core.', 
      desc: 'Optimizing the portfolio engine for ultra-low latency response times. The brutalist design doesn’t just look fast; it is fast.',
      tags: ['Update', 'Infrastructure']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="flex-1">
          <h1 className="font-serif text-8xl md:text-9xl italic font-light leading-none tracking-tighter text-white">Logs.</h1>
          <p className="mt-6 text-slate-500 max-w-md font-light leading-relaxed">
            A stream of technical consciousness, AI iterations, and philosophical drift recorded in the FAFVERSE core.
          </p>
        </div>
        
        <div className="bg-primary/10 border border-primary/20 p-6 rounded-xl max-w-sm w-full">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-terminal text-primary uppercase font-bold tracking-tighter">Delta Indicator</span>
            <span className="h-px flex-grow bg-primary/20"></span>
          </div>
          <p className="font-serif text-xl italic font-medium leading-tight">"Migrated neural weights to the Lab-04 environment. Added 12 new entry nodes."</p>
          <div className="mt-4 text-[9px] font-terminal text-slate-500">LAST SYNC: 2024.05.21_14:32:01</div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Feed */}
        <div className="lg:col-span-8 space-y-16">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="p-8 border border-primary/10 rounded-2xl bg-surface-dark/20 hover:bg-primary/5 transition-all duration-500">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                  <span className="font-terminal text-[10px] text-primary bg-primary/10 px-3 py-1 rounded-full">{post.date}</span>
                  <div className="flex gap-2">
                    {post.tags.map(tag => (
                      <span key={tag} className="bg-slate-800 text-[9px] text-slate-400 px-3 py-1 rounded-full uppercase tracking-widest font-bold">{tag}</span>
                    ))}
                  </div>
                </div>
                <h2 className="font-serif text-4xl md:text-6xl group-hover:text-primary transition-colors leading-tight mb-4">{post.title}</h2>
                <p className="text-slate-400 font-light text-lg leading-relaxed mb-6">{post.desc}</p>
                {post.img && (
                  <div className="mb-6 rounded-xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 h-64 border border-white/5">
                    <img src={post.img} className="w-full h-full object-cover opacity-60" alt="" />
                  </div>
                )}
                <div className="flex items-center gap-2 text-[10px] font-terminal text-slate-600">
                  <span>REF_SYSTEM:</span> <span className="text-primary/60 hover:underline">EXT-04_NOISE_GEN</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-12">
          <div className="p-8 rounded-2xl bg-primary/5 border border-primary/10">
            <h3 className="font-serif text-3xl italic mb-8">Related Experiments</h3>
            <div className="space-y-8">
              {['Neural Gradient Map', 'Instrument Type Engine', 'Void Shader V2'].map((exp, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="text-[10px] font-terminal text-primary mb-1 uppercase tracking-widest">LAB_00{i+1}</div>
                  <h4 className="font-bold uppercase tracking-tighter group-hover:text-primary transition-colors">{exp}</h4>
                  <p className="text-xs text-slate-500 mt-2 font-light italic leading-snug line-clamp-2">Real-time visualization of processing power across the cluster.</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 border border-primary/30 py-3 rounded-full text-[10px] font-terminal uppercase tracking-widest hover:bg-primary hover:text-black transition-all">
              Enter the Lab
            </button>
          </div>

          <div className="p-8 border border-white/5 rounded-2xl">
            <h3 className="font-serif text-3xl mb-6">Archive</h3>
            <ul className="space-y-4 text-sm font-medium">
              {['May 2024', 'April 2024', 'March 2024'].map((mo, i) => (
                <li key={i} className="flex justify-between items-center group cursor-pointer text-slate-400 hover:text-white">
                  <span className="font-light">{mo}</span>
                  <span className="font-terminal text-[10px] group-hover:text-primary">({12 + i * 5})</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default LogsView;
