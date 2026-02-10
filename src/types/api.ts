// API Types for FAFVERSE Backend

export interface Agent {
  id: string;
  name: string;
  type: string;
  status: 'online' | 'offline' | 'standby' | 'busy' | 'error';
  capabilities: string[];
  currentTask?: string;
  uptime: number;
  lastActive: string;
  performance: number;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedAgent: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  result?: string;
  metadata?: Record<string, unknown>;
}

export interface FeatureProposal {
  id: string;
  title: string;
  description: string;
  proposedBy: string;
  status: 'draft' | 'voting' | 'approved' | 'rejected' | 'implemented';
  votes: Vote[];
  threshold: number;
  votersCount: number;
  createdAt: string;
  updatedAt: string;
  votingEndsAt?: string;
  implementationProgress?: number;
}

export interface Vote {
  agentId: string;
  agentName: string;
  vote: 'approve' | 'reject' | 'abstain';
  weight: number;
  reason?: string;
  timestamp: string;
}

export interface SystemStatus {
  status: 'healthy' | 'degraded' | 'critical';
  uptime: number;
  version: string;
  agents: {
    total: number;
    online: number;
    offline: number;
    standby: number;
  };
  tasks: {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
  };
  proposals: {
    total: number;
    voting: number;
    approved: number;
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
  latency: number;
  lastCheck: string;
}

export interface KnowledgeEntry {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AgentLog {
  id: string;
  agentId: string;
  agentName: string;
  level: 'info' | 'warning' | 'error' | 'debug';
  message: string;
  metadata?: Record<string, unknown>;
  timestamp: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
