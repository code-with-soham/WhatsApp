import { useEffect, useState } from 'react';
import { useOfflineStore } from '../../features/chat/store/offline.store';
import apiClient from '../api/apiClient';
import { useQueryClient } from '@tanstack/react-query';
import { chatKeys } from '../../features/chat/api/chat.query';

export const useNetworkSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const queuedMessages = useOfflineStore((state) => state.queuedMessages);
  const removeMessageFromQueue = useOfflineStore((state) => state.removeMessageFromQueue);
  const queryClient = useQueryClient();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (isOnline && queuedMessages.length > 0) {
      // Create a function to process queue sequentially
      const processQueue = async () => {
        for (const msg of queuedMessages) {
          try {
            await apiClient.post('/messages', {
              chatId: msg.chatId,
              content: msg.content,
            });
            removeMessageFromQueue(msg.id);
            // Invalidate queries to get real message
            queryClient.invalidateQueries({ queryKey: chatKeys.messages(msg.chatId) });
          } catch (error) {
            console.error('Failed to sync queued message:', msg, error);
            // If one fails, stop processing to preserve order. We'll try again later.
            break; 
          }
        }
        queryClient.invalidateQueries({ queryKey: chatKeys.all });
      };

      processQueue();
    }
  }, [isOnline, queuedMessages, removeMessageFromQueue, queryClient]);

  return isOnline;
};
