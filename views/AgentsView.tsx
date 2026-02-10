import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { Agent } from '../src/types/api';

const DEFAULT_AGENTS: Agent[] = [
  {
    id: 'CODE-001',
    name: 'CodeAgent',
    type: 'CODE',
    status: 'online',
    capabilities: ['generate_code', 'refactor', 'write_tests', 'create_pr'],
    currentTask: 'Implementing new API endpoints',
    uptime: 86400,
    lastActive: new Date().toISOString(),
    performance: 94.5,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'SECURITY-001',
    name: 'SecurityAgent',
    type: 'SECURITY',
    status: 'online',
    capabilities: ['vulnerability_scan', 'penetration_test', 'security_audit'],
    currentTask: 'Scanning codebase for vulnerabilities',
    uptime: 86400,
    lastActive: new Date().toISOString(),
    performance: 98.2,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'AI-001',
    name: 'AI-Assistant',
    type: 'AI',
    status: 'online',
    capabilities: ['text_generation', 'analysis', 'summarization'],
    currentTask: 'Processing user requests',
    uptime: 86400,
    lastActive: new Date().toISOString(),
    performance: 91.8,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'CONTENT-001',
    name: 'ContentAgent',
    type: 'CONTENT',
    status: 'standby',
    capabilities: ['write_blog', 'seo_optimize', 'translate'],
    currentTask: undefined,
    uptime: 43200,
    lastActive: new Date(Date.now() - 3600000).toISOString(),
    performance: 88.5,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'DESIGN-001',
    name: 'DesignAgent',
    type: 'DESIGN',
    status: 'standby',
    capabilities: ['ui_design', 'create_components'],
    currentTask: undefined,
    uptime: 21600,
    lastActive: new Date(Date.now() - 7200000).toISOString(),
    performance: 85.2,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'TRADING-001',
    name: 'TradingAgent',
    type: 'TRADING',
    status: 'standby',
    capabilities: ['market_analysis', 'generate_signals'],
    currentTask: undefined,
    uptime: 0,
    lastActive: new Date(Date.now() - 86400000).toISOString(),
    performance: 0,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: new Date().toISOString()
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return 'bg-green-500';
    case 'busy': return 'bg-yellow-500';
    case 'standby': return 'bg-accent-magenta';
    case 'offline': return 'bg-slate-500';
    case 'error': return 'bg-red-500';
    default: return 'bg-primary';
  }
};

const getStatusTextColor = (status: string) => {
  switch (status) {
    case 'online': return 'text-green-400';
    case 'busy': return 'text-yellow-400';
    case 'standby': return 'text-accent-magenta';
    case 'offline': return 'text-slate-400';
    case 'error': return 'text-red-400';
    default: return 'text-primary';
  }
};

const AgentsView: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [filter, setFilter] = useState<'all' | 'online' | 'standby'>('all');
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      setTimeString(new Date().toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const displayAgents = useMemo(() => DEFAULT_AGENTS, []);

  const filteredAgents = useMemo(() => {
    if (filter === 'all') return displayAgents;
    return displayAgents.filter(agent => agent.status === filter);
  }, [displayAgents, filter]);

  const stats = useMemo(() => ({
    online: displayAgents.filter(a => a.status === 'online').length,
    busy: displayAgents.filter(a => a.status === 'busy').length,
    standby: displayAgents.filter(a => a.status === 'standby').length,
    offline: displayAgents.filter(a => a.status === 'offline').length,
  }), [displayAgents]);

  const handleAgentClick = useCallback((agent: Agent) => {
    setSelectedAgent(agent);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedAgent(null);
  }, []);

  return (
    <div className="flex flex-col h-full bg-void-black/20">
      <header className="p-6 border-b border-primary/10 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-xs font-terminal text-primary/60 tracking-widest uppercase mb-1">CORE_PROTOCOL_V.4.2</h1>
            <h2 className="text-4xl font-black italic uppercase tracking-tighter">Agents Dashboard</h2>
          </div>
          <div className="text-right font-terminal">
            <div className="text-[10px] text-accent-magenta mb-1 uppercase">Local_Time</div>
            <div className="text-2xl font-bold">{timeString}</div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-surface-dark/50 border-l-4 border-green-500 p-4 flex justify-between items-center">
            <div>
              <div className="text-[10px] font-terminal text-green-400/50 uppercase">Online</div>
              <div className="text-2xl font-bold font-terminal text-white">{stats.online}</div>
            </div>
            <span className="material-icons-round text-green-500/30 text-3xl">check_circle</span>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-yellow-500 p-4 flex justify-between items-center">
            <div>
              <div className="text-[10px] font-terminal text-yellow-400/50 uppercase">Busy</div>
              <div className="text-2xl font-bold font-terminal text-white">{stats.busy}</div>
            </div>
            <span className="material-icons-round text-yellow-500/30 text-3xl">pending</span>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-accent-magenta p-4 flex justify-between items-center">
            <div>
              <div className="text-[10px] font-terminal text-accent-magenta/50 uppercase">Standby</div>
              <div className="text-2xl font-bold font-terminal text-white">{stats.standby}</div>
            </div>
            <span className="material-icons-round text-accent-magenta/30 text-3xl">schedule</span>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-slate-500 p-4 flex justify-between items-center">
            <div>
              <div className="text-[10px] font-terminal text-slate-400/50 uppercase">Offline</div>
              <div className="text-2xl font-bold font-terminal text-white">{stats.offline}</div>
            </div>
            <span className="material-icons-round text-slate-500/30 text-3xl">cancel</span>
          </div>
        </div>
      </header>

      <div className="px-6 py-4 border-b border-primary/10 flex items-center gap-4">
        <span className="material-icons-round text-primary text-sm">filter_list</span>
        <div className="flex gap-2">
          {(['all', 'online', 'standby'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-[10px] font-terminal uppercase tracking-wider rounded transition-all cursor-pointer ${
                filter === f 
                  ? 'bg-primary text-void-black' 
                  : 'bg-surface-dark/30 text-slate-400 hover:bg-primary/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAgents.map((agent) => (
            <div 
              key={agent.id}
              onClick={() => handleAgentClick(agent)}
              className={`brutalist-card bg-surface-dark/80 p-1 group transition-all duration-300 cursor-pointer hover:border-primary/30 ${
                selectedAgent?.id === agent.id ? 'border-primary/50' : ''
              }`}
            >
              <div className="relative aspect-square mb-4 overflow-hidden border-b border-primary/20">
                <div className={`absolute inset-0 bg-gradient-to-br from-primary/20 to-accent-magenta/10 ${
                  agent.status === 'online' ? 'opacity-100' : 
                  agent.status === 'standby' ? 'opacity-50' : 'opacity-30'
                }`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-icons-round text-6xl text-primary/20">
                    {agent.type === 'CODE' ? 'code' : 
                     agent.type === 'SECURITY' ? 'security' :
                     agent.type === 'AI' ? 'psychology' :
                     agent.type === 'CONTENT' ? 'article' :
                     agent.type === 'DESIGN' ? 'palette' :
                     agent.type === 'TRADING' ? 'trending_up' : 'memory'}
                  </span>
                </div>
                <div className="absolute top-3 left-3 flex items-center gap-2 bg-void-black/80 px-2 py-1 rounded text-[10px] font-terminal">
                  <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${getStatusColor(agent.status)}`}></div>
                  <span className={getStatusTextColor(agent.status)}>{agent.status.toUpperCase()}</span>
                </div>
                <div className="absolute bottom-2 right-2 text-[8px] font-terminal text-primary/40">SIG_ID: {agent.id}</div>
                
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-void-black/50">
                  <div 
                    className={`h-full ${agent.performance >= 90 ? 'bg-green-500' : agent.performance >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${agent.performance}%` }}
                  ></div>
                </div>
              </div>
              <div className="p-3">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold italic uppercase tracking-tighter text-white">{agent.name}</h3>
                  <span className="text-[10px] font-terminal text-primary/60">{agent.performance}%</span>
                </div>
                <p className="text-[10px] font-terminal text-slate-400 mb-4 h-8 overflow-hidden line-clamp-2 leading-tight">
                  {agent.currentTask || 'No active task'}
                </p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {agent.capabilities.slice(0, 3).map(cap => (
                    <span key={cap} className="px-1.5 py-0.5 border border-primary/20 text-[8px] font-terminal text-primary uppercase truncate max-w-[80px]">
                      {cap.replace('_', ' ')}
                    </span>
                  ))}
                  {agent.capabilities.length > 3 && (
                    <span className="px-1.5 py-0.5 border border-primary/20 text-[8px] font-terminal text-primary/60 uppercase">
                      +{agent.capabilities.length - 3}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-slate-500 font-terminal">
                    Uptime: {Math.floor(agent.uptime / 3600)}h
                  </span>
                  <button className={`font-terminal font-bold py-1.5 px-3 text-xs uppercase tracking-widest transition-all ${
                    agent.status === 'online' 
                      ? 'bg-primary text-void-black hover:bg-white' 
                      : agent.status === 'standby'
                      ? 'border border-primary/30 text-primary hover:bg-primary/10'
                      : 'border border-slate-700 text-slate-600 cursor-not-allowed'
                  }`}
                  disabled={agent.status !== 'online' && agent.status !== 'standby'}
                  >
                    {agent.status === 'online' ? 'INTERACT' : agent.status === 'standby' ? 'ACTIVATE' : 'OFFLINE'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedAgent && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-void-black/80 backdrop-blur-sm" onClick={handleCloseModal}></div>
          <div className="relative bg-void-black border border-primary/30 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-hidden brutalist-card">
            <div className="p-6 border-b border-primary/20">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`w-2 h-2 rounded-full ${getStatusColor(selectedAgent.status)} animate-pulse`}></span>
                    <span className={`text-[10px] font-terminal uppercase ${getStatusTextColor(selectedAgent.status)}`}>
                      {selectedAgent.status}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold italic uppercase tracking-tighter text-white">{selectedAgent.name}</h2>
                  <p className="text-[10px] font-terminal text-primary/60 mt-1">ID: {selectedAgent.id} | Type: {selectedAgent.type}</p>
                </div>
                <button 
                  onClick={handleCloseModal}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <span className="material-icons-round">close</span>
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10 text-center">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Performance</div>
                  <div className="text-2xl font-bold font-terminal text-white">{selectedAgent.performance}%</div>
                </div>
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10 text-center">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Uptime</div>
                  <div className="text-2xl font-bold font-terminal text-white">{Math.floor(selectedAgent.uptime / 3600)}h</div>
                </div>
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10 text-center">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Tasks</div>
                  <div className="text-2xl font-bold font-terminal text-white">--</div>
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-terminal text-primary/60 uppercase mb-2">Current Task</h3>
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10">
                  <p className="text-sm text-white font-terminal">
                    {selectedAgent.currentTask || 'No active task - Agent is idle'}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-terminal text-primary/60 uppercase mb-2">Capabilities</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedAgent.capabilities.map(cap => (
                    <span 
                      key={cap} 
                      className="px-3 py-1.5 border border-primary/20 bg-primary/5 rounded text-[10px] font-terminal text-primary uppercase"
                    >
                      {cap.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-terminal text-primary/60 uppercase mb-2">Activity</h3>
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10 font-mono text-xs text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Last Active:</span>
                    <span className="text-white">{new Date(selectedAgent.lastActive).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Created:</span>
                    <span className="text-white">{new Date(selectedAgent.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-primary/20 flex justify-end gap-2">
              <button 
                onClick={handleCloseModal}
                className="px-4 py-2 text-[10px] font-terminal uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
              <button className="px-4 py-2 text-[10px] font-terminal font-bold uppercase tracking-wider bg-primary text-void-black hover:bg-primary/90 transition-all cursor-pointer">
                Send Task
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="h-40 border-t-2 border-primary bg-void-black flex flex-col">
        <div className="bg-primary text-void-black px-4 py-1 text-[10px] font-bold uppercase flex justify-between">
          <span>Live_System_Log_v2.0</span>
          <span className="font-terminal opacity-60">Status: Connected_to_Grid</span>
        </div>
        <div className="flex-1 p-4 font-terminal text-[11px] space-y-1 overflow-hidden opacity-80">
          <div className="flex gap-4">
            <span className="text-primary/40">[{timeString}]</span>
            <span className="text-primary">INF_AGENT_SYS:</span>
            <span>Broadcasting handshake... SUCCESS</span>
          </div>
          <div className="flex gap-4 text-accent-magenta opacity-80">
            <span className="text-accent-magenta/40">[{timeString}]</span>
            <span>WRN_SEC_CORE:</span>
            <span>Monitoring network traffic... OK</span>
          </div>
          <div className="flex gap-4">
            <span className="text-primary/40">[{timeString}]</span>
            <span className="text-primary">DATA_STRM:</span>
            <span>Syncing agent states...</span>
          </div>
          <div className="flex gap-4">
            <span className="text-primary/40">[{timeString}]</span>
            <span className="text-primary">META_AGENT:</span>
            <span>Consensus check passed (85% approval)</span>
          </div>
          <div className="flex gap-4 animate-pulse">
            <span className="text-primary/40">[{timeString}]</span>
            <span className="text-primary">INF_SYS:</span>
            <span>READY_FOR_COMMAND_INPUT_</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AgentsView;
