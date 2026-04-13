import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { propertyApi, agentApi, statsApi } from '../utils/api';

export const useProperties = (params) => useQuery({
  queryKey: ['properties', params],
  queryFn: () => propertyApi.search(params),
  keepPreviousData: true,
});

export const useFeaturedProperties = () => useQuery({
  queryKey: ['properties-featured'],
  queryFn: propertyApi.getFeatured,
  staleTime: 5 * 60 * 1000,
});

export const useProperty = (slug) => useQuery({
  queryKey: ['property', slug],
  queryFn: () => propertyApi.getBySlug(slug),
  enabled: !!slug,
});

export const useAgents = () => useQuery({
  queryKey: ['agents'],
  queryFn: agentApi.getAll,
  staleTime: 10 * 60 * 1000,
});

export const useFeaturedAgents = () => useQuery({
  queryKey: ['agents-featured'],
  queryFn: agentApi.getFeatured,
  staleTime: 10 * 60 * 1000,
});

export const useAgent = (slug) => useQuery({
  queryKey: ['agent', slug],
  queryFn: () => agentApi.getBySlug(slug),
  enabled: !!slug,
});

export const useStats = () => useQuery({
  queryKey: ['stats'],
  queryFn: statsApi.get,
  staleTime: 5 * 60 * 1000,
});

export const useAgentProperties = (agentId, params) => useQuery({
  queryKey: ['agent-properties', agentId, params],
  queryFn: () => propertyApi.getByAgent(agentId, params),
  enabled: !!agentId,
});

export function useDocumentTitle(title) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} | PropView` : 'PropView – UK Property Portal';
    return () => { document.title = prev; };
  }, [title]);
}
