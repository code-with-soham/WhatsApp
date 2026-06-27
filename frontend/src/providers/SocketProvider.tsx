import React, { createContext, useContext, useEffect } from 'react';
import { socketClient } from '../shared/socket/SocketClient';
import { useAuthStore } from '../features/auth/store/auth.store'; // We will create this next

interface SocketContextType {
  emit: (event: string, data: any) => void;
  subscribe: (event: string, callback: (...args: any[]) => void) => void;
  unsubscribe: (event: string, callback?: (...args: any[]) => void) => void;
}

const SocketContext = createContext<SocketContextType | null>(null);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

interface SocketProviderProps {
  children: React.ReactNode;
}

export const SocketProvider = ({ children }: SocketProviderProps) => {
  // Assuming authStore keeps track of the JWT
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (token) {
      socketClient.connect(token);
    } else {
      socketClient.disconnect();
    }

    return () => {
      // Disconnect on unmount (though this provider usually sits at the root)
      // socketClient.disconnect();
    };
  }, [token]);

  const value = {
    emit: socketClient.emit.bind(socketClient),
    subscribe: socketClient.subscribe.bind(socketClient),
    unsubscribe: socketClient.unsubscribe.bind(socketClient),
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};
