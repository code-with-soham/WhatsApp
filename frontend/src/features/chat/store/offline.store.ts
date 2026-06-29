import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface QueuedMessage {
  id: string; // Temporary UUID for optimistic UI tracking
  chatId: string;
  content: string;
  timestamp: number;
}

interface OfflineStore {
  queuedMessages: QueuedMessage[];
  addMessageToQueue: (message: QueuedMessage) => void;
  removeMessageFromQueue: (messageId: string) => void;
  clearQueue: () => void;
}

export const useOfflineStore = create<OfflineStore>()(
  persist(
    (set) => ({
      queuedMessages: [],
      addMessageToQueue: (message) => set((state) => ({ queuedMessages: [...state.queuedMessages, message] })),
      removeMessageFromQueue: (messageId) => set((state) => ({
        queuedMessages: state.queuedMessages.filter((m) => m.id !== messageId),
      })),
      clearQueue: () => set({ queuedMessages: [] }),
    }),
    {
      name: 'nexuschat-offline-storage', // name of the item in the storage (must be unique)
    }
  )
);
