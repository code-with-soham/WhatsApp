import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../../shared/api/apiClient';

export const chatKeys = {
  all: ['chats'] as const,
  messages: (chatId: string) => ['chats', chatId, 'messages'] as const,
};

export const useChatsQuery = () => {
  return useQuery({
    queryKey: chatKeys.all,
    queryFn: async () => {
      const response = await apiClient.get('/chats');
      return response.data;
    },
  });
};

export const useMessagesQuery = (chatId: string) => {
  return useQuery({
    queryKey: chatKeys.messages(chatId),
    queryFn: async () => {
      if (!chatId) return [];
      const response = await apiClient.get(`/messages/${chatId}`);
      return response.data;
    },
    enabled: !!chatId,
  });
};

export const useSendMessageMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ chatId, content }: { chatId: string; content: string }) => {
      const response = await apiClient.post('/messages', { chatId, content });
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Optimistic update or invalidation
      queryClient.invalidateQueries({ queryKey: chatKeys.messages(variables.chatId) });
      queryClient.invalidateQueries({ queryKey: chatKeys.all });
    },
  });
};
