import React, { useState } from 'react';
import { Search, Plus, Bell } from 'lucide-react';
import { NewChatModal } from '../features/chat/components/NewChatModal';
import { useChatsQuery } from '../features/chat/api/chat.query';
import { useChatStore } from '../features/chat/store/chat.store';
import { useAuthStore } from '../features/auth/store/auth.store';

interface ChatListWidgetProps {
  onOpenNotifications?: () => void;
}

const ChatListWidget = ({ onOpenNotifications }: ChatListWidgetProps) => {
  const [createChatOpen, setCreateChatOpen] = useState(false);
  const { data: chats, isLoading } = useChatsQuery();
  const activeChatId = useChatStore((state) => state.activeChatId);
  const setActiveChatId = useChatStore((state) => state.setActiveChatId);
  const { user } = useAuthStore();

  const getChatName = (chat: any) => {
    if (chat.isGroupChat) return chat.chatName;
    const otherUser = chat.users.find((u: any) => u.id !== user?.id);
    return otherUser ? otherUser.name : 'Unknown User';
  };

  const getChatAvatar = (chat: any) => {
    if (chat.isGroupChat) return 'G';
    const otherUser = chat.users.find((u: any) => u.id !== user?.id);
    return otherUser ? otherUser.name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <>
      <div className="w-80 flex flex-col bg-gray-50 dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 transition-colors">
        <div className="p-4 border-b border-gray-200 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Messages</h2>
            <div className="flex items-center gap-2">
              <button 
                onClick={onOpenNotifications}
                className="p-2 bg-gray-200 dark:bg-zinc-800 rounded-full text-gray-600 dark:text-zinc-300 hover:bg-gray-300 dark:hover:bg-zinc-700 transition-colors relative"
              >
                <Bell size={20} />
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-gray-50 dark:border-zinc-900 rounded-full"></div>
              </button>
              <button 
                onClick={() => setCreateChatOpen(true)}
                className="p-2 bg-gray-200 dark:bg-zinc-800 rounded-full text-gray-600 dark:text-zinc-300 hover:bg-gray-300 dark:hover:bg-zinc-700 transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search or start new chat"
              className="w-full pl-10 pr-4 py-2 bg-gray-200 dark:bg-zinc-800 border-transparent rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-zinc-400 focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-950 focus:ring-0 transition-colors"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
          {isLoading && (
            <div className="flex justify-center p-4">
              <div className="animate-spin w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full"></div>
            </div>
          )}

          {!isLoading && chats?.map((chat: any) => {
            const isActive = activeChatId === chat.id;
            return (
              <div 
                key={chat.id}
                onClick={() => setActiveChatId(chat.id)}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors shadow-sm border ${
                  isActive 
                    ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800/50' 
                    : 'bg-white dark:bg-zinc-800/20 border-gray-100 dark:border-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-800/50'
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-semibold relative shrink-0">
                  {getChatAvatar(chat)}
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-zinc-900 rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-sm font-semibold truncate ${isActive ? 'text-indigo-900 dark:text-indigo-100' : 'text-gray-900 dark:text-white'}`}>
                      {getChatName(chat)}
                    </h3>
                    <span className="text-xs text-gray-500 dark:text-zinc-500 font-medium">
                      {chat.latestMessage ? new Date(chat.latestMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-zinc-400 truncate mt-0.5">
                    {chat.latestMessage ? chat.latestMessage.content : 'No messages yet'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <NewChatModal 
        isOpen={createChatOpen} 
        onClose={() => setCreateChatOpen(false)} 
      />
    </>
  );
};

export default ChatListWidget;
