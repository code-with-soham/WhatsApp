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
      const response: any = await apiClient.get('/chats');
      // response.data contains { items: [...], meta: {...} } due to pagination format
      return response.data?.items || [];
    },
  });
};

export const useMessagesQuery = (chatId: string) => {
  return useQuery({
    queryKey: chatKeys.messages(chatId),
    queryFn: async () => {
      if (!chatId) return [];
      const response: any = await apiClient.get(`/messages/${chatId}`);
      // response.data contains { messages: [...], nextCursor: ... }
      return response.data?.messages || [];
    },
    enabled: !!chatId,
  });
};

import { useOfflineStore } from '../store/offline.store';
import { useAuthStore } from '../../auth/store/auth.store';

export const useSendMessageMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ chatId, content }: { chatId: string; content: string }) => {
      const response = await apiClient.post('/messages', { chatId, content });
      return response.data;
    },
    onMutate: async ({ chatId, content }) => {
      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: chatKeys.messages(chatId) });

      // Snapshot the previous value
      const previousMessages = queryClient.getQueryData(chatKeys.messages(chatId));

      // Create optimistic message
      const currentUser = useAuthStore.getState().user;
      const optimisticMessage = {
        id: `optimistic-${Math.random().toString(36).substr(2, 9)}`,
        content,
        chat: chatId,
        sender: currentUser,
        createdAt: new Date().toISOString(),
        isOptimistic: true, // We can use this to style pending messages
        status: 'pending',
      };

      // Optimistically update to the new value
      queryClient.setQueryData(chatKeys.messages(chatId), (old: any) => {
        // Since getMessagesByChatId sorts by createdAt: -1, the newest is at the front
        // so we prepend the optimistic message (or append, depending on how Virtuoso reads it)
        // Let's assume old is [newest, ..., oldest]
        return old ? [optimisticMessage, ...old] : [optimisticMessage];
      });

      return { previousMessages, optimisticMessage };
    },
    onError: (err, newTodo, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousMessages) {
        queryClient.setQueryData(chatKeys.messages(newTodo.chatId), context.previousMessages);
      }
      
      // Add to offline queue
      if (context?.optimisticMessage) {
        useOfflineStore.getState().addMessageToQueue({
          id: context.optimisticMessage.id,
          chatId: newTodo.chatId,
          content: newTodo.content,
          timestamp: Date.now(),
        });
      }
    },
    onSettled: (data, error, variables) => {
      // Always refetch after error or success to sync with server
      queryClient.invalidateQueries({ queryKey: chatKeys.messages(variables.chatId) });
      queryClient.invalidateQueries({ queryKey: chatKeys.all });
    },
  });
};
export const useAccessChatMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: string) => {
      const response = await apiClient.post('/chats/private', { userId });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: chatKeys.all });
    },
  });
};
