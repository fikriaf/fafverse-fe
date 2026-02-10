import { useState, useEffect, useCallback, useRef } from 'react';
import api from '../services/api';
import type { ApiResponse } from '../types/api';

export function useApi<T>(
  fetchFn: () => Promise<ApiResponse<T>>,
  deps: unknown[] = [],
  immediate: boolean = false
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState<string | null>(null);
  const isMounted = useRef(true);
  const hasFetched = useRef(false);

  const refetch = useCallback(async () => {
    if (hasFetched.current && !immediate) return;
    
    hasFetched.current = true;
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetchFn();
      if (isMounted.current) {
        if (response.success && response.data) {
          setData(response.data);
        } else {
          setError(response.error || 'Unknown error');
        }
      }
    } catch (err) {
      if (isMounted.current) {
        setError(err instanceof Error ? err.message : 'Request failed');
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  }, [fetchFn, immediate]);

  useEffect(() => {
    isMounted.current = true;
    if (immediate) {
      refetch();
    }
    return () => {
      isMounted.current = false;
    };
  }, [...deps, refetch, immediate]);

  return { data, loading, error, refetch };
}

export function useSystemStatus() {
  return useApi(() => api.getSystemStatus());
}

export function useAgents() {
  return useApi(() => api.getAgents());
}

export function useTasks(filters?: { status?: string; agentId?: string }) {
  return useApi(() => api.getTasks(filters));
}

export function useFeatureProposals() {
  return useApi(() => api.getFeatureProposals());
}

export function useLogs(filters?: { agentId?: string; level?: string; limit?: number }) {
  return useApi(() => api.getLogs(filters));
}
