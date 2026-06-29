import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, UserPlus } from 'lucide-react';
import { useSearchUsersQuery } from '../api/user.query';
import { useAccessChatMutation } from '../api/chat.query';
import { useChatStore } from '../store/chat.store';

interface NewChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NewChatModal = ({ isOpen, onClose }: NewChatModalProps) => {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  
  // Debounce effect
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  const { data: searchResults, isLoading } = useSearchUsersQuery(debouncedSearch);
  const { mutate: accessChat, isPending } = useAccessChatMutation();
  const setActiveChatId = useChatStore((state) => state.setActiveChatId);

  if (!isOpen) return null;

  const handleCreateChat = (userId: string) => {
    accessChat(userId, {
      onSuccess: (chat) => {
        setActiveChatId(chat.id);
        setSearch('');
        onClose();
      }
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />
        
        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-zinc-800 flex flex-col"
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Start New Chat
            </h2>
            <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-4 border-b border-gray-200 dark:border-zinc-800">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                autoFocus
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-zinc-800 border-transparent rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-950 focus:ring-0 transition-colors"
              />
            </div>
          </div>

          <div className="p-2 min-h-[300px] max-h-[60vh] overflow-y-auto custom-scrollbar">
            {isLoading && debouncedSearch && (
              <div className="flex justify-center p-4">
                <div className="animate-spin w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full"></div>
              </div>
            )}
            
            {!isLoading && searchResults?.length === 0 && debouncedSearch && (
              <div className="text-center p-8 text-gray-500 dark:text-zinc-400 text-sm">
                No users found matching "{debouncedSearch}"
              </div>
            )}

            {!isLoading && searchResults?.map((user: any) => (
              <div 
                key={user.id}
                onClick={() => !isPending && handleCreateChat(user.id)}
                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors hover:bg-gray-100 dark:hover:bg-zinc-800 border border-transparent ${isPending ? 'opacity-50 pointer-events-none' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                  </div>
                </div>
                <button className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-full transition-colors">
                  <UserPlus size={18} />
                </button>
              </div>
            ))}

            {!search && (
              <div className="text-center p-8 text-gray-500 dark:text-zinc-500 text-sm flex flex-col items-center">
                <Search size={32} className="mb-2 opacity-20" />
                Type a name or email to search for a user
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
