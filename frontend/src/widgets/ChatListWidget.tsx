import React, { useState } from 'react';
import { Search, Plus, Bell } from 'lucide-react';
import { CreateGroupModal } from '../features/chat/components/CreateGroupModal';

interface ChatListWidgetProps {
  onOpenNotifications?: () => void;
}

const ChatListWidget = ({ onOpenNotifications }: ChatListWidgetProps) => {
  const [createGroupOpen, setCreateGroupOpen] = useState(false);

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
                onClick={() => setCreateGroupOpen(true)}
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
          {/* Mock Chat Item */}
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-200 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors bg-white dark:bg-zinc-800/20 shadow-sm border border-gray-100 dark:border-zinc-800">
            <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-semibold relative shrink-0">
              T
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-zinc-900 rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">Team Engineering</h3>
                <span className="text-xs text-indigo-500 dark:text-indigo-400 font-medium">12:30 PM</span>
              </div>
              <p className="text-sm text-gray-500 dark:text-zinc-400 truncate mt-0.5">Soham: We need to deploy the new EventBus...</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0"></div>
          </div>
        </div>
      </div>

      <CreateGroupModal 
        isOpen={createGroupOpen} 
        onClose={() => setCreateGroupOpen(false)} 
      />
    </>
  );
};

export default ChatListWidget;
