import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Reply, Forward, Edit2, Trash2, Pin, Star, Copy } from 'lucide-react';

interface MessageContextMenuProps {
  isOpen: boolean;
  position: { x: number; y: number };
  onClose: () => void;
  messageId: string;
  isOwn: boolean;
}

export const MessageContextMenu = ({ isOpen, position, onClose, messageId, isOwn }: MessageContextMenuProps) => {
  if (!isOpen) return null;

  const aiActions = [
    { label: 'Explain Message', icon: Sparkles },
    { label: 'Translate', icon: Sparkles },
    { label: 'Suggest Reply', icon: Sparkles },
    ...(isOwn ? [{ label: 'Rewrite Professionally', icon: Sparkles }] : []),
  ];

  const standardActions = [
    { label: 'Reply', icon: Reply },
    { label: 'Forward', icon: Forward },
    { label: 'Copy Text', icon: Copy },
    { label: 'Pin Message', icon: Pin },
    { label: 'Star Message', icon: Star },
    ...(isOwn ? [{ label: 'Edit', icon: Edit2 }] : []),
    ...(isOwn ? [{ label: 'Delete', icon: Trash2, danger: true }] : []),
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-40" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.1 }}
          style={{ top: position.y, left: position.x }}
          className="absolute z-50 w-56 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-xl overflow-hidden text-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-1">
            {/* AI Actions */}
            <div className="px-2 py-1.5 text-xs font-semibold text-indigo-500 uppercase tracking-wider mb-1">
              AI Actions
            </div>
            {aiActions.map((action, idx) => (
              <button key={idx} className="w-full flex items-center gap-2 px-3 py-2 text-gray-700 dark:text-zinc-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg transition-colors text-left">
                <action.icon size={16} />
                {action.label}
              </button>
            ))}

            <div className="h-px bg-gray-200 dark:bg-zinc-800 my-1 mx-2" />

            {/* Standard Actions */}
            {standardActions.map((action, idx) => (
              <button 
                key={idx} 
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-left ${
                  action.danger 
                    ? 'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30' 
                    : 'text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
                }`}
              >
                <action.icon size={16} />
                {action.label}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
