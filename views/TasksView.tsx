import React, { useState, useEffect, useMemo } from 'react';
import type { Task } from '../src/types/api';

const DEFAULT_TASKS: Task[] = [
  {
    id: 'TASK-001',
    title: 'Implement User Authentication API',
    description: 'Create secure authentication endpoints with JWT tokens and refresh token rotation.',
    status: 'in_progress',
    priority: 'high',
    assignedAgent: 'CODE-001',
    createdBy: 'AI-001',
    createdAt: '2024-01-19T08:00:00Z',
    updatedAt: '2024-01-19T14:00:00Z'
  },
  {
    id: 'TASK-002',
    title: 'Security Audit: Database Queries',
    description: 'Scan all database queries for potential SQL injection vulnerabilities.',
    status: 'completed',
    priority: 'critical',
    assignedAgent: 'SECURITY-001',
    createdBy: 'AI-001',
    createdAt: '2024-01-18T10:00:00Z',
    updatedAt: '2024-01-18T16:00:00Z',
    completedAt: '2024-01-18T16:00:00Z',
    result: 'No vulnerabilities found. All queries parameterized correctly.'
  },
  {
    id: 'TASK-003',
    title: 'Generate API Documentation',
    description: 'Auto-generate OpenAPI documentation from route handlers.',
    status: 'pending',
    priority: 'medium',
    assignedAgent: 'CODE-001',
    createdBy: 'AI-001',
    createdAt: '2024-01-19T09:00:00Z',
    updatedAt: '2024-01-19T09:00:00Z'
  },
  {
    id: 'TASK-004',
    title: 'Performance Optimization Review',
    description: 'Analyze system performance and identify bottlenecks.',
    status: 'in_progress',
    priority: 'high',
    assignedAgent: 'AI-001',
    createdBy: 'SYSTEM',
    createdAt: '2024-01-19T07:00:00Z',
    updatedAt: '2024-01-19T12:00:00Z'
  },
  {
    id: 'TASK-005',
    title: 'Update Dependencies',
    description: 'Update all npm packages to latest secure versions.',
    status: 'pending',
    priority: 'low',
    assignedAgent: 'CODE-001',
    createdBy: 'AI-001',
    createdAt: '2024-01-19T06:00:00Z',
    updatedAt: '2024-01-19T06:00:00Z'
  },
  {
    id: 'TASK-006',
    title: 'Configure CI/CD Pipeline',
    description: 'Set up automated testing and deployment pipeline.',
    status: 'failed',
    priority: 'high',
    assignedAgent: 'CODE-001',
    createdBy: 'AI-001',
    createdAt: '2024-01-17T14:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
    result: 'Pipeline configuration failed: Insufficient permissions for GitHub Actions.'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed': return 'bg-green-500 text-green-400';
    case 'in_progress': return 'bg-yellow-500 text-yellow-400';
    case 'pending': return 'bg-slate-500 text-slate-400';
    case 'failed': return 'bg-red-500 text-red-400';
    default: return 'bg-slate-500 text-slate-400';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical': return 'text-red-400 border-red-500/30';
    case 'high': return 'text-orange-400 border-orange-500/30';
    case 'medium': return 'text-yellow-400 border-yellow-500/30';
    case 'low': return 'text-green-400 border-green-500/30';
    default: return 'text-slate-400 border-slate-500/30';
  }
};

const getPriorityBg = (priority: string) => {
  switch (priority) {
    case 'critical': return 'bg-red-500/20';
    case 'high': return 'bg-orange-500/20';
    case 'medium': return 'bg-yellow-500/20';
    case 'low': return 'bg-green-500/20';
    default: return 'bg-slate-500/20';
  }
};

const TasksView: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'completed'>('all');
  const [timeString, setTimeString] = useState('');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    const updateTime = () => {
      setTimeString(new Date().toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const displayTasks = useMemo(() => DEFAULT_TASKS, []);
  
  const filteredTasks = useMemo(() => {
    if (filter === 'all') return displayTasks;
    return displayTasks.filter(t => t.status === filter);
  }, [displayTasks, filter]);

  const stats = useMemo(() => ({
    inProgress: displayTasks.filter(t => t.status === 'in_progress').length,
    pending: displayTasks.filter(t => t.status === 'pending').length,
    completed: displayTasks.filter(t => t.status === 'completed').length,
    failed: displayTasks.filter(t => t.status === 'failed').length,
  }), [displayTasks]);

  return (
    <div className="flex flex-col h-full bg-void-black/20">
      <header className="p-6 border-b border-primary/10 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-xs font-terminal text-primary/60 tracking-widest uppercase mb-1">TASK_MANAGEMENT</h1>
            <h2 className="text-4xl font-black italic uppercase tracking-tighter">Task Queue</h2>
          </div>
          <div className="text-right font-terminal">
            <div className="text-[10px] text-accent-magenta mb-1 uppercase">Active_Agents</div>
            <div className="text-2xl font-bold text-white">{stats.inProgress}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-surface-dark/50 border-l-4 border-yellow-500 p-4">
            <div className="text-[10px] font-terminal text-yellow-400/50 uppercase mb-1">In Progress</div>
            <div className="text-2xl font-bold font-terminal text-white">{stats.inProgress}</div>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-slate-500 p-4">
            <div className="text-[10px] font-terminal text-slate-400/50 uppercase mb-1">Pending</div>
            <div className="text-2xl font-bold font-terminal text-white">{stats.pending}</div>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-green-500 p-4">
            <div className="text-[10px] font-terminal text-green-400/50 uppercase mb-1">Completed</div>
            <div className="text-2xl font-bold font-terminal text-white">{stats.completed}</div>
          </div>
          <div className="bg-surface-dark/50 border-l-4 border-red-500 p-4">
            <div className="text-[10px] font-terminal text-red-400/50 uppercase mb-1">Failed</div>
            <div className="text-2xl font-bold font-terminal text-white">{stats.failed}</div>
          </div>
        </div>
      </header>

      <div className="px-6 py-4 border-b border-primary/10 flex items-center gap-4">
        <span className="material-icons-round text-primary text-sm">filter_list</span>
        <div className="flex gap-2">
          {(['all', 'pending', 'in_progress', 'completed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-[10px] font-terminal uppercase tracking-wider rounded transition-all cursor-pointer ${
                filter === f 
                  ? 'bg-primary text-void-black' 
                  : 'bg-surface-dark/30 text-slate-400 hover:bg-primary/10'
              }`}
            >
              {f.replace('_', ' ')}
            </button>
          ))}
        </div>
        <button className="ml-auto px-3 py-1 text-[10px] font-terminal font-bold uppercase tracking-wider bg-primary text-void-black hover:bg-primary/90 transition-all cursor-pointer flex items-center gap-2">
          <span className="material-icons-round text-xs">add</span>
          New Task
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="bg-surface-dark/20 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-surface-dark/50 border-b border-primary/20">
              <tr>
                <th className="text-left p-4 text-[10px] font-terminal text-primary/60 uppercase tracking-wider">Task</th>
                <th className="text-left p-4 text-[10px] font-terminal text-primary/60 uppercase tracking-wider">Priority</th>
                <th className="text-left p-4 text-[10px] font-terminal text-primary/60 uppercase tracking-wider">Agent</th>
                <th className="text-left p-4 text-[10px] font-terminal text-primary/60 uppercase tracking-wider">Status</th>
                <th className="text-left p-4 text-[10px] font-terminal text-primary/60 uppercase tracking-wider">Created</th>
                <th className="text-left p-4 text-[10px] font-terminal text-primary/60 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/10">
              {filteredTasks.map((task) => (
                <tr 
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className="hover:bg-primary/5 transition-colors cursor-pointer group"
                >
                  <td className="p-4">
                    <div className="flex items-start gap-3">
                      <span className="material-icons-round text-primary/30 mt-0.5">task</span>
                      <div>
                        <div className="font-bold text-white group-hover:text-primary transition-colors">{task.title}</div>
                        <div className="text-[10px] text-slate-500 font-terminal mt-1">#{task.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-[9px] font-terminal uppercase border rounded ${getPriorityColor(task.priority)} ${getPriorityBg(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-[10px] font-terminal text-primary">{task.assignedAgent}</span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-[9px] font-terminal uppercase rounded ${getStatusColor(task.status)}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-[10px] font-terminal text-slate-500">
                      {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="p-4">
                    <button className="p-2 hover:bg-primary/10 rounded transition-colors cursor-pointer">
                      <span className="material-icons-round text-sm text-slate-400">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedTask && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-void-black/80 backdrop-blur-sm" onClick={() => setSelectedTask(null)}></div>
          <div className="relative bg-void-black border border-primary/30 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-hidden brutalist-card">
            <div className="p-6 border-b border-primary/20">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 text-[10px] font-terminal uppercase rounded ${getStatusColor(selectedTask.status)}`}>
                      {selectedTask.status.replace('_', ' ')}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] font-terminal uppercase border rounded ${getPriorityColor(selectedTask.priority)}`}>
                      {selectedTask.priority}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold italic uppercase tracking-tighter text-white">{selectedTask.title}</h2>
                  <p className="text-[10px] font-terminal text-primary/60 mt-1">#{selectedTask.id}</p>
                </div>
                <button 
                  onClick={() => setSelectedTask(null)}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <span className="material-icons-round">close</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
              <div>
                <h3 className="text-[10px] font-terminal text-primary/60 uppercase mb-2">Description</h3>
                <p className="text-sm text-slate-300">{selectedTask.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Assigned Agent</div>
                  <div className="font-terminal text-white">{selectedTask.assignedAgent}</div>
                </div>
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Created By</div>
                  <div className="font-terminal text-white">{selectedTask.createdBy}</div>
                </div>
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Created</div>
                  <div className="font-terminal text-white">{new Date(selectedTask.createdAt).toLocaleString()}</div>
                </div>
                <div className="bg-surface-dark/30 p-4 rounded border border-primary/10">
                  <div className="text-[10px] text-primary/50 uppercase mb-1">Last Updated</div>
                  <div className="font-terminal text-white">{new Date(selectedTask.updatedAt).toLocaleString()}</div>
                </div>
              </div>

              {selectedTask.result && (
                <div>
                  <h3 className="text-[10px] font-terminal text-primary/60 uppercase mb-2">Result</h3>
                  <div className="bg-surface-dark/30 p-4 rounded border border-primary/10 font-mono text-xs text-slate-300">
                    {selectedTask.result}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-primary/20 flex justify-end gap-2">
              <button 
                onClick={() => setSelectedTask(null)}
                className="px-4 py-2 text-[10px] font-terminal uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
              {selectedTask.status === 'pending' && (
                <button className="px-4 py-2 text-[10px] font-terminal font-bold uppercase tracking-wider bg-primary text-void-black hover:bg-primary/90 transition-all cursor-pointer">
                  Start Task
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <footer className="h-12 border-t-2 border-primary bg-void-black flex items-center px-4 justify-between z-50 text-[9px] font-terminal uppercase tracking-widest text-primary/40">
        <div className="flex items-center gap-4">
          <span className="text-primary flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            QUEUE_ACTIVE
          </span>
          <span>TOTAL: {displayTasks.length}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>PRIORITY: CRITICAL &gt; HIGH &gt; MEDIUM &gt; LOW</span>
        </div>
      </footer>
    </div>
  );
};

export default TasksView;
