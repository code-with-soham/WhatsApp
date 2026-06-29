import { useQuery } from '@tanstack/react-query';
import apiClient from '../../../shared/api/apiClient';

export const userKeys = {
  search: (keyword: string) => ['users', 'search', keyword] as const,
};

export const useSearchUsersQuery = (keyword: string) => {
  return useQuery({
    queryKey: userKeys.search(keyword),
    queryFn: async () => {
      if (!keyword.trim()) return [];
      const response: any = await apiClient.get(`/users/search?q=${encodeURIComponent(keyword)}`);
      return response.data || [];
    },
    enabled: keyword.trim().length > 0,
  });
};
