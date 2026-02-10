import React, { useState, useEffect, useMemo } from 'react';
import type { SystemStatus } from '../src/types/api';

const CoreDashboard: React.FC = () => {
  const [currentTime, setCurrentTime] = useState('');
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    status: 'healthy',
    uptime: 86400,
    version: '4.0.1',
    agents: { total: 6, online: 3, offline: 0, standby: 3 },
    tasks: { total: 12, pending: 3, inProgress: 2, completed: 7 },
    proposals: { total: 5, voting: 2, approved: 2 },
    memory: { used: 1024, total: 4096, percentage: 0.25 },
    latency: 14,
    lastCheck: new Date().toISOString()
  });

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'healthy': return 'text-green-400';
      case 'degraded': return 'text-yellow-400';
      case 'critical': return 'text-red-400';
      default: return 'text-primary';
    }
  };

  const getStatusBg = (s: string) => {
    switch (s) {
      case 'healthy': return 'bg-green-500';
      case 'degraded': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-primary';
    }
  };

  const uptimeString = useMemo(() => {
    const hours = Math.floor(systemStatus.uptime / 3600);
    const minutes = Math.floor((systemStatus.uptime % 3600) / 60);
    return `${hours}h ${minutes}m`;
  }, [systemStatus.uptime]);

  const memoryPercent = useMemo(() => {
    return Math.round(systemStatus.memory.percentage * 100);
  }, [systemStatus.memory.percentage]);

  return (
    <div className="max-w-[1600px] mx-auto p-8 space-y-12">
      <header className="relative py-12 border-l-2 border-primary/30 pl-8 overflow-hidden">
        <div className="absolute -top-10 -right-10 opacity-10 pointer-events-none select-none">
          <span className="font-terminal text-[15rem] leading-none text-primary/20">CORE</span>
        </div>
        <div className="relative z-10 max-w-4xl">
          <p className="font-terminal text-primary text-sm mb-4 tracking-[0.3em] uppercase">
            [ SYSTEM STATUS: {systemStatus.status.toUpperCase()} ]
          </p>
          <h1 className="font-terminal text-5xl md:text-7xl font-bold text-white leading-none mb-8">
            WE ARE THE <span className="text-primary">GHOST</span> IN THE MACHINE.
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-light leading-relaxed max-w-2xl">
            Forging bridges between carbon-based logic and silicon-driven intuition. FAFVERSE is a playground for autonomous development.
          </p>
          <div className="mt-12 flex space-x-4">
            <button className="bg-primary text-void-black font-terminal font-bold px-8 py-3 rounded-sm hover:bg-primary/90 transition-all uppercase text-sm tracking-widest flex items-center cursor-pointer">
              Refresh Status <span className="material-icons-round ml-2 text-sm">refresh</span>
            </button>
            <button className="border border-primary/30 text-primary font-terminal px-8 py-3 rounded-sm hover:bg-primary/5 transition-all uppercase text-sm tracking-widest cursor-pointer">
              View Schema
            </button>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-10 gap-8">
        <div className="lg:col-span-6 bg-surface-dark/40 brutalist-card rounded-xl p-6 min-h-[500px] relative overflow-hidden group">
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <h3 className="font-terminal text-primary text-lg font-bold">SKILL_GRAPH.exe</h3>
              <p className="font-terminal text-primary/40 text-xs">
                Nodes: {systemStatus.agents.total} | Connections: {systemStatus.tasks.total} | Cluster: Neural_UI
              </p>
            </div>
            <div className="flex space-x-2">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="h-2 w-2 rounded-full bg-accent-magenta opacity-50"></span>
            </div>
          </div>
          
          <div className="w-full h-[400px] relative flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 800 500">
              <g stroke="#00f6ff" strokeWidth="1" strokeDasharray="4" opacity="0.3">
                <line x1="400" y1="250" x2="250" y2="150" />
                <line x1="400" y1="250" x2="550" y2="150" />
                <line x1="400" y1="250" x2="400" y2="400" stroke="#ff00ff" />
                <line x1="250" y1="150" x2="100" y2="200" />
                <line x1="550" y1="150" x2="700" y2="200" />
              </g>
              <circle cx="400" cy="250" r="12" fill="#00f6ff" className="hover:scale-125 transition-transform" />
              <text x="400" y="280" fill="#00f6ff" fontSize="12" textAnchor="middle" className="font-terminal">CORE_IDENTITY</text>
              
              <circle cx="250" cy="150" r="8" fill="#00f6ff" fillOpacity="0.8" />
              <text x="250" y="130" fill="#00f6ff" fontSize="10" textAnchor="middle" className="font-terminal">CODE_AGENT</text>
              
              <circle cx="550" cy="150" r="8" fill="#00f6ff" fillOpacity="0.8" />
              <text x="550" y="130" fill="#00f6ff" fontSize="10" textAnchor="middle" className="font-terminal">SECURITY</text>
              
              <circle cx="400" cy="400" r="6" fill="#ff00ff" fillOpacity="0.6" />
              <text x="400" y="425" fill="#ff00ff" fontSize="10" textAnchor="middle" className="font-terminal">AI_CORE</text>
            </svg>
            
            <div className="absolute bottom-4 right-4 bg-void-black/90 border border-primary/20 p-3 rounded-md text-[10px] font-terminal space-y-1">
              <p className="text-primary font-bold">NODE_INFO:</p>
              <p>ID: META_ORCHESTRATOR</p>
              <p>POWER: {memoryPercent}%</p>
              <p className={getStatusColor(systemStatus.status)}>STATUS: {systemStatus.status.toUpperCase()}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col space-y-8">
          <div className="bg-primary/5 brutalist-card rounded-xl p-6 relative overflow-hidden">
            <h2 className="font-terminal text-primary text-xs uppercase tracking-[0.2em] mb-4 flex items-center">
              <span className={`w-2 h-2 rounded-full mr-2 ${getStatusBg(systemStatus.status)} animate-pulse`}></span> 
              System Health
            </h2>
            <h4 className="font-terminal text-2xl font-bold text-white mb-2 tracking-tight">
              System {systemStatus.status.toUpperCase()}
            </h4>
            <p className="text-sm text-slate-400 font-light mb-4">
              Running FAFVERSE v{systemStatus.version}
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-void-black/50 p-3 rounded border border-primary/10">
                <div className="text-[10px] text-primary/50 uppercase">Uptime</div>
                <div className="font-terminal text-lg">{uptimeString}</div>
              </div>
              <div className="bg-void-black/50 p-3 rounded border border-primary/10">
                <div className="text-[10px] text-primary/50 uppercase">Latency</div>
                <div className="font-terminal text-lg">{systemStatus.latency}ms</div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between font-terminal text-[10px] text-primary/60 uppercase">
                <span>Memory Usage</span>
                <span>{memoryPercent}%</span>
              </div>
              <div className="h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500" 
                  style={{ width: `${memoryPercent}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="p-2 bg-void-black/40 rounded border border-white/5 font-terminal text-[10px]">
                <span className="text-primary/40 mr-2">{currentTime}</span> 
                System heartbeat: OK
              </div>
              <div className="p-2 bg-void-black/40 rounded border border-white/5 font-terminal text-[10px]">
                <span className="text-primary/40 mr-2">{currentTime}</span> 
                Agents online: {systemStatus.agents.online}/{systemStatus.agents.total}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-void-black brutalist-card p-4 rounded-xl flex flex-col justify-between h-24">
              <span className="font-terminal text-[10px] text-primary/60">SYSTEM_UPTIME</span>
              <span className="font-terminal text-2xl text-white">
                {Math.floor(systemStatus.uptime / 3600)}
                <span className="text-xs text-primary">HRS</span>
              </span>
            </div>
            <div className="bg-void-black brutalist-card p-4 rounded-xl flex flex-col justify-between h-24">
              <span className="font-terminal text-[10px] text-accent-magenta/60">THREAT_LEVEL</span>
              <span className={`font-terminal text-xl ${systemStatus.status === 'healthy' ? 'text-green-400' : 'text-yellow-400'}`}>
                {systemStatus.status === 'healthy' ? 'MINIMAL' : 'ELEVATED'}
              </span>
            </div>
          </div>

          <div className="bg-surface-dark/30 brutalist-card rounded-xl p-4">
            <h3 className="font-terminal text-primary text-xs uppercase tracking-[0.2em] mb-3">Quick Stats</h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-void-black/50 rounded">
                <div className="text-lg font-bold text-white">{systemStatus.agents.online}</div>
                <div className="text-[8px] text-primary/50 uppercase">Agents</div>
              </div>
              <div className="p-2 bg-void-black/50 rounded">
                <div className="text-lg font-bold text-white">{systemStatus.tasks.inProgress}</div>
                <div className="text-[8px] text-primary/50 uppercase">Tasks</div>
              </div>
              <div className="p-2 bg-void-black/50 rounded">
                <div className="text-lg font-bold text-white">{systemStatus.proposals.voting}</div>
                <div className="text-[8px] text-primary/50 uppercase">Voting</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-8 pt-12 border-t border-primary/10">
        <h3 className="font-terminal text-white text-xl uppercase tracking-[0.2em]">System Logs</h3>
        <div className="space-y-4">
          {[
            { v: 'v4.0.1', title: 'SYSTEM_STATUS_SYNC', time: currentTime, desc: 'Real-time status integration with Meta-Agent Orchestrator.' },
            { v: 'v4.0.0', title: 'AUTONOMOUS_ARCHITECTURE', time: '00:00:00', desc: 'Initial autonomous agent system deployment.' },
            { v: 'v3.8.5', title: 'NEURAL_SYNC_BETA', time: '08:45:12', desc: 'Integration of autonomous agent routines.' }
          ].map((log, i) => (
            <div key={i} className="relative pl-8 border-l border-primary/20">
              <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-primary rounded-full ring-4 ring-void-black"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h4 className="font-terminal text-lg text-white font-bold">{log.v} - {log.title}</h4>
                <span className="font-terminal text-[10px] text-primary/60">TIMESTAMP: {log.time}</span>
              </div>
              <p className="text-sm text-slate-500 max-w-2xl">{log.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CoreDashboard;
