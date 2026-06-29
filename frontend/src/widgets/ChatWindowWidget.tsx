import React, { useState, useEffect, useRef } from 'react';
import { Paperclip, Smile, Send, MoreVertical, Phone, Video } from 'lucide-react';
import { Virtuoso, VirtuosoHandle } from 'react-virtuoso';
import { MessageRenderer } from '../features/chat/components/MessageRenderer';
import { useAuthStore } from '../features/auth/store/auth.store';
import { useChatStore } from '../features/chat/store/chat.store';
import { useQueryClient } from '@tanstack/react-query';
import { useMessagesQuery, useSendMessageMutation, useChatsQuery, chatKeys } from '../features/chat/api/chat.query';
import { useSocket } from '../providers/SocketProvider';

const ChatWindowWidget = () => {
  const queryClient = useQueryClient();
  const { emit, subscribe, unsubscribe } = useSocket();
  const { user } = useAuthStore();
  const activeChatId = useChatStore((state) => state.activeChatId);
  const { data: chats } = useChatsQuery();
  const { data: messages = [], isLoading } = useMessagesQuery(activeChatId || '');
  const { mutate: sendMessage, isPending } = useSendMessageMutation();
  
  const displayMessages = React.useMemo(() => [...messages].reverse(), [messages]);
  
  const [inputText, setInputText] = useState('');
  const virtuosoRef = useRef<VirtuosoHandle>(null);

  // Auto-scroll on new message
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        virtuosoRef.current?.scrollToIndex({ index: messages.length - 1, align: 'end', behavior: 'smooth' });
      }, 100);
    }
  }, [messages.length]);

  // Join Socket Room
  useEffect(() => {
    if (activeChatId) {
      emit('join chat', activeChatId);
    }
  }, [activeChatId, emit]);

  // Listen for real-time messages
  useEffect(() => {
    const handleNewMessage = (newMessageReceived: any) => {
      // If the message is for the active chat, invalidate the messages query
      if (activeChatId === (newMessageReceived.chat.id || newMessageReceived.chat)) {
        queryClient.invalidateQueries({ queryKey: chatKeys.messages(activeChatId) });
      }
      // Invalidate the chat list to update the latest message
      queryClient.invalidateQueries({ queryKey: chatKeys.all });
    };

    subscribe('receive_message', handleNewMessage);
    return () => {
      unsubscribe('receive_message', handleNewMessage);
    };
  }, [activeChatId, queryClient, subscribe, unsubscribe]);

  if (!activeChatId) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-white dark:bg-zinc-950 transition-colors h-full">
        <div className="w-20 h-20 bg-gray-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-4">
          <MessageRenderer message={{isSystem: true, content: 'Select a chat'}} isOwn={false} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your Messages</h2>
        <p className="text-gray-500 dark:text-zinc-400 mt-2 text-sm max-w-sm text-center">
          Send private photos and messages to a friend or group.
        </p>
      </div>
    );
  }

  const activeChat = chats?.find((c: any) => c.id === activeChatId);
  const chatName = activeChat?.isGroupChat 
    ? activeChat.chatName 
    : activeChat?.users?.find((u: any) => u.id !== user?.id)?.name || 'Unknown';

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    sendMessage({ chatId: activeChatId, content: inputText });
    setInputText('');
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-zinc-950 transition-colors h-full">
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
            {chatName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-sm font-bold text-gray-900 dark:text-white">{chatName}</h2>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-gray-500 dark:text-zinc-400">
          <button className="hover:text-indigo-500 transition-colors"><Phone size={20} /></button>
          <button className="hover:text-indigo-500 transition-colors"><Video size={20} /></button>
          <div className="w-px h-6 bg-gray-300 dark:bg-zinc-700 mx-2"></div>
          <button className="hover:text-gray-900 dark:hover:text-white transition-colors"><MoreVertical size={20} /></button>
        </div>
      </div>

      {/* Message List Area */}
      <div className="flex-1 bg-gray-50/50 dark:bg-zinc-950 min-h-0">
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <div className="animate-spin w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <Virtuoso
            ref={virtuosoRef}
            className="h-full w-full custom-scrollbar"
            data={displayMessages}
            initialTopMostItemIndex={displayMessages.length > 0 ? displayMessages.length - 1 : 0}
            itemContent={(index, message: any) => {
              const isOwn = message.sender?.id === user?.id;
              return (
                <div className="px-6 py-2">
                  <MessageRenderer message={message} isOwn={isOwn} />
                </div>
              );
            }}
          />
        )}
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
            disabled={isPending}
          />

          <button className="p-2 text-gray-500 hover:text-indigo-500 transition-colors rounded-lg">
            <Smile size={20} />
          </button>
          <button 
            onClick={handleSendMessage}
            disabled={isPending || !inputText.trim()}
            className="p-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white transition-colors rounded-lg shadow-sm"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindowWidget;
