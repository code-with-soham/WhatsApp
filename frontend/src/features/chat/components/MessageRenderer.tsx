import React, { useState } from 'react';
import { MessageContextMenu } from './MessageContextMenu';

// Sub-components for the registry
const TextMessage = ({ content, isOwn }: { content: string, isOwn: boolean }) => (
  <div className={`${isOwn ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-gray-800 dark:text-zinc-200'} p-3 rounded-2xl ${isOwn ? 'rounded-br-sm' : 'rounded-bl-sm'} shadow-sm text-sm break-words`}>
    {content}
  </div>
);

const ImageMessage = ({ url, isOwn }: { url: string, isOwn: boolean }) => (
  <div className={`p-1 rounded-2xl ${isOwn ? 'bg-indigo-600 rounded-br-sm' : 'bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-bl-sm'} shadow-sm max-w-sm`}>
    <img src={url} alt="Attachment" className="rounded-xl w-full h-auto object-cover" loading="lazy" />
  </div>
);

const SystemMessage = ({ content }: { content: string }) => (
  <div className="w-full flex justify-center my-4">
    <span className="bg-gray-200 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 text-xs px-3 py-1 rounded-full">
      {content}
    </span>
  </div>
);

export const MessageRenderer = ({ message, isOwn }: { message: any, isOwn: boolean }) => {
  const [contextMenu, setContextMenu] = useState<{ x: number, y: number } | null>(null);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  // If it's a system message
  if (message.isSystem) {
    return <SystemMessage content={message.content} />;
  }

  // Wrapper for standard messages
  return (
    <>
      <div 
        className={`flex items-end gap-2 max-w-[70%] ${isOwn ? 'ml-auto' : ''} group cursor-pointer`}
        onContextMenu={handleContextMenu}
      >
        {!isOwn && (
          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex-shrink-0 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-xs font-bold shadow-sm">
            {message.sender?.name?.charAt(0) || 'U'}
          </div>
        )}
        
        <div className="flex flex-col gap-1 w-full relative">
          {!isOwn && <span className="text-xs text-gray-500 ml-1">{message.sender?.name}</span>}
          
          <div className="relative">
            {/* Registry Selection */}
            {message.attachments && message.attachments.length > 0 ? (
              <ImageMessage url={message.attachments[0].url} isOwn={isOwn} />
            ) : (
              <TextMessage content={message.content} isOwn={isOwn} />
            )}
            
            {/* Quick Actions Hover Reveal (Optional, for desktop) */}
            <div className={`absolute top-1/2 -translate-y-1/2 ${isOwn ? '-left-12' : '-right-12'} opacity-0 group-hover:opacity-100 transition-opacity`}>
              <button 
                className="p-1 text-gray-400 hover:text-indigo-500 bg-white dark:bg-zinc-800 rounded-full shadow-sm"
                onClick={handleContextMenu}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <MessageContextMenu
        isOpen={contextMenu !== null}
        position={contextMenu || { x: 0, y: 0 }}
        onClose={() => setContextMenu(null)}
        messageId={message._id || 'mock-id'}
        isOwn={isOwn}
      />
    </>
  );
};
