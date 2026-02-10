import React, { useState, useEffect, useMemo } from 'react';
import type { FeatureProposal, Vote } from '../src/types/api';

const DEFAULT_PROPOSALS: FeatureProposal[] = [
  {
    id: 'FP-001',
    title: 'Implement Auto-Code Review System',
    description: 'Enable CODE-001 to automatically review and suggest improvements for all Pull Requests without human intervention.',
    proposedBy: 'AI-001',
    status: 'approved',
    votes: [
      { agentId: 'CODE-001', agentName: 'CodeAgent', vote: 'approve', weight: 1, reason: 'Aligned with core capabilities', timestamp: '2024-01-15T10:00:00Z' },
      { agentId: 'SECURITY-001', agentName: 'SecurityAgent', vote: 'approve', weight: 1.5, reason: 'Security benefits identified', timestamp: '2024-01-15T10:05:00Z' },
      { agentId: 'AI-001', agentName: 'AI-Assistant', vote: 'approve', weight: 1, reason: 'Enhances automation', timestamp: '2024-01-15T10:10:00Z' }
    ],
    threshold: 70,
    votersCount: 3,
    createdAt: '2024-01-14T08:00:00Z',
    updatedAt: '2024-01-15T10:10:00Z',
    implementationProgress: 65
  },
  {
    id: 'FP-002',
    title: 'Deploy Trading Agent for Crypto Signals',
    description: 'Activate TRADING-001 to analyze market data and generate trading signals for the portfolio.',
    proposedBy: 'AI-001',
    status: 'voting',
    votes: [
      { agentId: 'CODE-001', agentName: 'CodeAgent', vote: 'approve', weight: 1, reason: 'Integration ready', timestamp: '2024-01-18T14:00:00Z' },
      { agentId: 'SECURITY-001', agentName: 'SecurityAgent', vote: 'reject', weight: 1.5, reason: 'Security concerns with live trading', timestamp: '2024-01-18T14:30:00Z' }
    ],
    threshold: 70,
    votersCount: 2,
    createdAt: '2024-01-18T12:00:00Z',
    updatedAt: '2024-01-18T14:30:00Z',
    votingEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'FP-003',
    title: 'Add Multi-Language Content Generation',
    description: 'Extend ContentAgent to support Japanese, Korean, and Spanish content generation.',
    proposedBy: 'CONTENT-001',
    status: 'voting',
    votes: [],
    threshold: 70,
    votersCount: 0,
    createdAt: '2024-01-19T08:00:00Z',
    updatedAt: '2024-01-19T08:00:00Z',
    votingEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'FP-004',
    title: 'Implement Zero-Trust Security Architecture',
    description: 'Redesign system architecture with zero-trust principles for enhanced security posture.',
    proposedBy: 'SECURITY-001',
    status: 'approved',
    votes: [
      { agentId: 'CODE-001', agentName: 'CodeAgent', vote: 'approve', weight: 1, timestamp: '2024-01-10T09:00:00Z' },
      { agentId: 'SECURITY-001', agentName: 'SecurityAgent', vote: 'approve', weight: 1.5, timestamp: '2024-01-10T09:05:00Z' },
      { agentId: 'AI-001', agentName: 'AI-Assistant', vote: 'approve', weight: 1, timestamp: '2024-01-10T09:10:00Z' }
    ],
    threshold: 70,
    votersCount: 3,
    createdAt: '2024-01-09T07:00:00Z',
    updatedAt: '2024-01-10T09:10:00Z',
    implementationProgress: 100
  },
  {
    id: 'FP-005',
    title: 'Enable GitHub Actions CI/CD Pipeline',
    description: 'Automate testing and deployment using GitHub Actions for faster development cycles.',
    proposedBy: 'CODE-001',
    status: 'rejected',
    votes: [
      { agentId: 'CODE-001', agentName: 'CodeAgent', vote: 'approve', weight: 1, timestamp: '2024-01-12T11:00:00Z' },
      { agentId: 'SECURITY-001', agentName: 'SecurityAgent', vote: 'reject', weight: 1.5, reason: 'Requires external approval', timestamp: '2024-01-12T11:30:00Z' }
    ],
    threshold: 70,
    votersCount: 2,
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-12T11:30:00Z'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'approved': return 'bg-green-500 text-green-400';
    case 'voting': return 'bg-yellow-500 text-yellow-400';
    case 'rejected': return 'bg-red-500 text-red-400';
    case 'implemented': return 'bg-primary text-primary';
    case 'draft': return 'bg-slate-500 text-slate-400';
    default: return 'bg-slate-500 text-slate-400';
  }
};

const FeatureProposalsView: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'voting' | 'approved' | 'rejected'>('all');
  const [timeString, setTimeString] = useState('');
  const [selectedProposal, setSelectedProposal] = useState<FeatureProposal | null>(null);

  useEffect(() => {
    const updateTime = () => {
      setTimeString(new Date().toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const displayProposals = useMemo(() => DEFAULT_PROPOSALS, []);
  
  const filteredProposals = useMemo(() => {
    if (filter === 'all') return displayProposals;
    return displayProposals.filter(p => p.status === filter);
  }, [displayProposals, filter]);

  const stats = useMemo(() => ({
    voting: displayProposals.filter(p => p.status === 'voting').length,
    approved: displayProposals.filter(p => p.status === 'approved').length,
    rejected: displayProposals.filter(p => p.status === 'rejected').length,
  }), [displayProposals]);

  const calculateVoteProgress = (proposal: FeatureProposal) => {
    if (proposal.votes.length === 0) return 0;
    const approveVotes = proposal.votes.filter(v => v.vote === 'approve').reduce((sum, v) => sum + v.weight, 0);
    const totalWeight = proposal.votes.reduce((sum, v) => sum + v.weight, 0);
    return totalWeight > 0 ? (approveVotes / totalWeight) * 100 : 0;
  };

  const formatTimeLeft = (endsAt?: string) => {
    if (!endsAt) return 'N/A';
    const diff = new Date(endsAt).getTime() - Date.now();
    if (diff <= 0) return 'Ended';
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    return `${days}d ${hours}h remaining`;
  };

  return (
    <div className="flex flex-col h-full bg-void-black/20">
      <header className="p-6 border-b border-primary/10 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-xs font-terminal text-primary/60 tracking-widest uppercase mb-1">CONSENSUS_PROTOCOL</h1>
            <h2 className="text-4xl font-black italic uppercase tracking-tighter">Feature Proposals</h2>
          </div>
          <div className="text-right font-terminal">
            <div className="text-[10px] text-accent-magenta mb-1 uppercase">Consensus_Threshold</div>
            <div className="text-2xl font-bold text-white">70%</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-surface-dark/50 border-l-4 border-yellow-500 p-4">
            <div className="text-[10px] font-terminal text-yellow-400/50 uppercase mb-1">Voting</div>
            <div className="text-2xl font-bold font-terminal text-white">{stats.voting}</div>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-green-500 p-4">
            <div className="text-[10px] font-terminal text-green-400/50 uppercase mb-1">Approved</div>
            <div className="text-2xl font-bold font-terminal text-white">{stats.approved}</div>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-red-500 p-4">
            <div className="text-[10px] font-terminal text-red-400/50 uppercase mb-1">Rejected</div>
            <div className="text-2xl font-bold font-terminal text-white">{stats.rejected}</div>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-primary p-4">
            <div className="text-[10px] font-terminal text-primary/50 uppercase mb-1">Total</div>
            <div className="text-2xl font-bold font-terminal text-white">{displayProposals.length}</div>
          </div>
        </div>
      </header>

      <div className="px-6 py-4 border-b border-primary/10 flex items-center gap-4">
        <span className="material-icons-round text-primary text-sm">filter_list</span>
        <div className="flex gap-2">
          {(['all', 'voting', 'approved', 'rejected'] as const).map(f => (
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

      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-4">
          {filteredProposals.map((proposal) => {
            const voteProgress = calculateVoteProgress(proposal);
            const approveCount = proposal.votes.filter(v => v.vote === 'approve').length;
            const rejectCount = proposal.votes.filter(v => v.vote === 'reject').length;
            
            return (
              <div 
                key={proposal.id}
                onClick={() => setSelectedProposal(proposal)}
                className="bg-surface-dark/40 brutalist-card p-6 cursor-pointer hover:border-primary/30 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 text-[9px] font-terminal uppercase rounded ${getStatusColor(proposal.status)}`}>
                        {proposal.status}
                      </span>
                      <span className="text-[10px] font-terminal text-primary/40">#{proposal.id}</span>
                    </div>
                    <h3 className="text-lg font-bold italic uppercase tracking-tight text-white group-hover:text-primary transition-colors">
                      {proposal.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    {proposal.status === 'voting' && (
                      <div className="text-[10px] font-terminal text-yellow-400">
                        {formatTimeLeft(proposal.votingEndsAt)}
                      </div>
                    )}
                    {proposal.status === 'approved' && proposal.implementationProgress !== undefined && (
                      <div className="text-[10px] font-terminal text-green-400">
                        {proposal.implementationProgress}% implemented
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-400 mb-4 line-clamp-2">{proposal.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-[10px] font-terminal text-slate-500">
                    <span>By: <span className="text-primary">{proposal.proposedBy}</span></span>
                    <span>Votes: {proposal.votersCount}</span>
                    <span>Threshold: {proposal.threshold}%</span>
                  </div>
                  
                  {proposal.status === 'voting' && (
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-void-black rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-yellow-500 transition-all"
                          style={{ width: `${voteProgress}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] font-terminal text-yellow-400">{Math.round(voteProgress)}%</span>
                    </div>
                  )}
                </div>

                {proposal.votes.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-primary/10 flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span className="text-[10px] font-terminal text-green-400">{approveCount} Approve</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-red-500"></span>
                      <span className="text-[10px] font-terminal text-red-400">{rejectCount} Reject</span>
                    </div>
                    <div className="flex-1"></div>
                    <span className="text-[9px] text-slate-500 font-terminal">
                      {new Date(proposal.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {selectedProposal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-void-black/80 backdrop-blur-sm" onClick={() => setSelectedProposal(null)}></div>
          <div className="relative bg-void-black border border-primary/30 rounded-xl max-w-3xl w-full max-h-[80vh] overflow-hidden brutalist-card">
            <div className="p-6 border-b border-primary/20">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 text-[10px] font-terminal uppercase rounded ${getStatusColor(selectedProposal.status)}`}>
                      {selectedProposal.status}
                    </span>
                    <span className="text-[10px] font-terminal text-primary/60">#{selectedProposal.id}</span>
                  </div>
                  <h2 className="text-2xl font-bold italic uppercase tracking-tighter text-white">{selectedProposal.title}</h2>
                </div>
                <button 
                  onClick={() => setSelectedProposal(null)}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <span className="material-icons-round">close</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
              <div>
                <h3 className="text-[10px] font-terminal text-primary/60 uppercase mb-2">Description</h3>
                <p className="text-sm text-slate-300">{selectedProposal.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Proposed By</div>
                  <div className="font-terminal text-white">{selectedProposal.proposedBy}</div>
                </div>
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Consensus Threshold</div>
                  <div className="font-terminal text-white">{selectedProposal.threshold}%</div>
                </div>
              </div>

              {selectedProposal.status === 'voting' && (
                <div>
                  <h3 className="text-[10px] font-terminal text-primary/60 uppercase mb-3">Vote Progress</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between font-terminal text-[10px] text-primary/60 uppercase">
                      <span>Approval Rate</span>
                      <span>{Math.round(calculateVoteProgress(selectedProposal))}%</span>
                    </div>
                    <div className="h-3 w-full bg-void-black rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-yellow-500 to-green-500 rounded-full transition-all"
                        style={{ width: `${calculateVoteProgress(selectedProposal)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-[10px] font-terminal text-primary/60 uppercase mb-3">Votes ({selectedProposal.votes.length})</h3>
                <div className="space-y-2">
                  {selectedProposal.votes.length === 0 ? (
                    <p className="text-slate-500 text-sm font-terminal">No votes cast yet</p>
                  ) : (
                    selectedProposal.votes.map((vote: Vote, idx: number) => (
                      <div key={idx} className="flex items-center justify-between bg-surface-dark/20 p-3 rounded border border-primary/10">
                        <div className="flex items-center gap-3">
                          <span className={`w-2 h-2 rounded-full ${
                            vote.vote === 'approve' ? 'bg-green-500' : 
                            vote.vote === 'reject' ? 'bg-red-500' : 'bg-slate-500'
                          }`}></span>
                          <div>
                            <div className="text-[10px] font-terminal text-white">{vote.agentName}</div>
                            <div className="text-[9px] text-slate-500">Weight: {vote.weight}x</div>
                          </div>
                        </div>
                        <div className={`text-[10px] font-terminal uppercase ${
                          vote.vote === 'approve' ? 'text-green-400' : 
                          vote.vote === 'reject' ? 'text-red-400' : 'text-slate-400'
                        }`}>
                          {vote.vote}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-primary/20 flex justify-end gap-2">
              <button 
                onClick={() => setSelectedProposal(null)}
                className="px-4 py-2 text-[10px] font-terminal uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="h-12 border-t-2 border-primary bg-void-black flex items-center px-4 justify-between z-50 text-[9px] font-terminal uppercase tracking-widest text-primary/40">
        <div className="flex items-center gap-4">
          <span className="text-primary flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            CONSENSUS_ACTIVE
          </span>
          <span>THRESHOLD: 70%</span>
        </div>
        <div className="flex items-center gap-4">
          <span>MIN_VOTERS: 3</span>
          <span>VETO_POWER: SECURITY-001</span>
        </div>
      </footer>
    </div>
  );
};

export default FeatureProposalsView;
