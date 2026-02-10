import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
  Agent,
  Task,
  FeatureProposal,
  SystemStatus,
  KnowledgeEntry,
  AgentLog,
  ApiResponse,
  PaginatedResponse
} from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // System Status
  async getSystemStatus(): Promise<ApiResponse<SystemStatus>> {
    const response = await this.client.get('/system/status');
    return response.data;
  }

  async getHealth(): Promise<ApiResponse<{ status: string }>> {
    const response = await this.client.get('/system/health');
    return response.data;
  }

  // Agents
  async getAgents(): Promise<ApiResponse<Agent[]>> {
    const response = await this.client.get('/meta-agent/agents');
    return response.data;
  }

  async getAgent(id: string): Promise<ApiResponse<Agent>> {
    const response = await this.client.get(`/meta-agent/agents/${id}`);
    return response.data;
  }

  async createAgent(agent: Partial<Agent>): Promise<ApiResponse<Agent>> {
    const response = await this.client.post('/meta-agent/agents', agent);
    return response.data;
  }

  async updateAgent(id: string, updates: Partial<Agent>): Promise<ApiResponse<Agent>> {
    const response = await this.client.patch(`/meta-agent/agents/${id}`, updates);
    return response.data;
  }

  async deleteAgent(id: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete(`/meta-agent/agents/${id}`);
    return response.data;
  }

  // Tasks
  async getTasks(filters?: { status?: string; agentId?: string }): Promise<ApiResponse<Task[]>> {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.agentId) params.append('agentId', filters.agentId);
    
    const response = await this.client.get(`/meta-agent/tasks?${params.toString()}`);
    return response.data;
  }

  async getTask(id: string): Promise<ApiResponse<Task>> {
    const response = await this.client.get(`/meta-agent/tasks/${id}`);
    return response.data;
  }

  async createTask(task: Partial<Task>): Promise<ApiResponse<Task>> {
    const response = await this.client.post('/meta-agent/tasks', task);
    return response.data;
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<ApiResponse<Task>> {
    const response = await this.client.patch(`/meta-agent/tasks/${id}`, updates);
    return response.data;
  }

  async deleteTask(id: string): Promise<ApiResponse<void>> {
    const response = await this.client.delete(`/meta-agent/tasks/${id}`);
    return response.data;
  }

  // Feature Proposals
  async getFeatureProposals(): Promise<ApiResponse<FeatureProposal[]>> {
    const response = await this.client.get('/meta-agent/features');
    return response.data;
  }

  async getFeatureProposal(id: string): Promise<ApiResponse<FeatureProposal>> {
    const response = await this.client.get(`/meta-agent/features/${id}`);
    return response.data;
  }

  async createFeatureProposal(proposal: Partial<FeatureProposal>): Promise<ApiResponse<FeatureProposal>> {
    const response = await this.client.post('/meta-agent/features', proposal);
    return response.data;
  }

  async voteOnProposal(proposalId: string, vote: { vote: 'approve' | 'reject'; reason?: string }): Promise<ApiResponse<FeatureProposal>> {
    const response = await this.client.post(`/meta-agent/features/${proposalId}/vote`, vote);
    return response.data;
  }

  // Consensus
  async getConsensus(proposalId: string): Promise<ApiResponse<{ status: string; votes: number; threshold: number }>> {
    const response = await this.client.get(`/meta-agent/consensus/${proposalId}`);
    return response.data;
  }

  // Knowledge Base
  async getKnowledgeEntries(category?: string): Promise<ApiResponse<KnowledgeEntry[]>> {
    const params = category ? `?category=${category}` : '';
    const response = await this.client.get(`/knowledge${params}`);
    return response.data;
  }

  async getKnowledgeEntry(id: string): Promise<ApiResponse<KnowledgeEntry>> {
    const response = await this.client.get(`/knowledge/${id}`);
    return response.data;
  }

  async createKnowledgeEntry(entry: Partial<KnowledgeEntry>): Promise<ApiResponse<KnowledgeEntry>> {
    const response = await this.client.post('/knowledge', entry);
    return response.data;
  }

  // Logs
  async getLogs(filters?: { agentId?: string; level?: string; limit?: number }): Promise<ApiResponse<AgentLog[]>> {
    const params = new URLSearchParams();
    if (filters?.agentId) params.append('agentId', filters.agentId);
    if (filters?.level) params.append('level', filters.level);
    if (filters?.limit) params.append('limit', filters.limit.toString());
    
    const response = await this.client.get(`/meta-agent/logs?${params.toString()}`);
    return response.data;
  }

  // WebSocket connection for real-time updates
  connectWebSocket(callback: (event: string, data: unknown) => void): () => void {
    const wsUrl = API_BASE_URL.replace('/api/v1', '').replace('http', 'ws');
    const ws = new WebSocket(`${wsUrl}/ws`);
    
    ws.onopen = () => {
      console.log('WebSocket connected');
    };
    
    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        callback(message.type, message.data);
      } catch (error) {
        console.error('WebSocket message parse error:', error);
      }
    };
    
    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    ws.onclose = () => {
      console.log('WebSocket disconnected');
    };
    
    return () => ws.close();
  }
}

export const api = new ApiClient();
export default api;
