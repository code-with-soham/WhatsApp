import React, { useState, useEffect, useCallback } from 'react';
import { Paperclip, Smile, Send, MoreVertical, Phone, Video } from 'lucide-react';
import { Virtuoso } from 'react-virtuoso';
import { MessageRenderer } from '../features/chat/components/MessageRenderer';
import { useAuthStore } from '../features/auth/store/auth.store';

// Mock Data
const MOCK_MESSAGES = Array.from({ length: 100 }, (_, i) => ({
  _id: `msg-${i}`,
  content: `This is message number ${i}`,
  sender: {
    _id: i % 2 === 0 ? 'me' : 'them',
    name: i % 2 === 0 ? 'Soham' : 'Alice',
  },
  createdAt: new Date().toISOString(),
}));

const ChatWindowWidget = () => {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const newMessage = {
      _id: `msg-new-${Date.now()}`,
      content: inputText,
      sender: { _id: user?._id || 'me', name: user?.name || 'Me' },
      createdAt: new Date().toISOString(),
    };
    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-zinc-950 transition-colors h-full">
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
            T
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900 dark:text-white">Team Engineering</h2>
            <p className="text-xs text-green-500 font-medium">3 Online</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-gray-500 dark:text-zinc-400">
          <button className="hover:text-indigo-500 transition-colors"><Phone size={20} /></button>
          <button className="hover:text-indigo-500 transition-colors"><Video size={20} /></button>
          <div className="w-px h-6 bg-gray-300 dark:bg-zinc-700 mx-2"></div>
          <button className="hover:text-gray-900 dark:hover:text-white transition-colors"><MoreVertical size={20} /></button>
        </div>
      </div>

      {/* Message List Area (Virtualized) */}
      <div className="flex-1 bg-gray-50/50 dark:bg-zinc-950 min-h-0">
        <Virtuoso
          className="h-full w-full custom-scrollbar"
          data={messages}
          initialTopMostItemIndex={messages.length - 1}
          itemContent={(index, message) => {
            const isOwn = message.sender._id === (user?._id || 'me');
            return (
              <div className="px-6 py-2">
                <MessageRenderer message={message} isOwn={isOwn} />
              </div>
            );
          }}
        />
      </div>

      {/* Message Composer */}
      <div className="p-4 bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800 shrink-0">
        <div className="flex items-end gap-2 bg-gray-100 dark:bg-zinc-800 rounded-xl p-2 transition-colors">
          <button className="p-2 text-gray-500 hover:text-indigo-500 transition-colors rounded-lg">
            <Paperclip size={20} />
          </button>
          
          <textarea 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-0 focus:ring-0 resize-none max-h-32 min-h-[40px] py-2 text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-zinc-400"
            rows={1}
          />

          <button className="p-2 text-gray-500 hover:text-indigo-500 transition-colors rounded-lg">
            <Smile size={20} />
          </button>
          <button 
            onClick={handleSendMessage}
            className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white transition-colors rounded-lg shadow-sm"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindowWidget;
