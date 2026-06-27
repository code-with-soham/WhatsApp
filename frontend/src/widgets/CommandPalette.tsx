import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, MessageSquare, Settings, Sparkles } from 'lucide-react';

export const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
        
        {/* Palette Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.15 }}
          className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-xl shadow-2xl overflow-hidden border border-gray-200 dark:border-zinc-800"
        >
          {/* Search Input */}
          <div className="flex items-center px-4 border-b border-gray-200 dark:border-zinc-800">
            <Search className="text-gray-400" size={20} />
            <input 
              autoFocus
              type="text"
              className="w-full bg-transparent border-0 focus:ring-0 text-gray-900 dark:text-white placeholder-gray-500 py-4 px-4 text-lg"
              placeholder="Search chats, users, or type an AI command..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span className="text-xs text-gray-400 font-mono bg-gray-100 dark:bg-zinc-800 px-2 py-1 rounded">ESC</span>
          </div>

          {/* Results List */}
          <div className="max-h-[60vh] overflow-y-auto p-2">
            
            {/* Section: AI Commands */}
            <div className="px-3 py-2 text-xs font-semibold text-indigo-500 uppercase tracking-wider">AI Commands</div>
            <button className="w-full flex items-center gap-3 px-3 py-3 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-left rounded-lg transition-colors group">
              <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600">
                <Sparkles size={16} />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Summarize unread messages</div>
                <div className="text-xs text-gray-500">Gemini AI will read your active chat</div>
              </div>
            </button>

            {/* Section: Recent Chats */}
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-2">Recent Chats</div>
            <button className="w-full flex items-center gap-3 px-3 py-3 hover:bg-gray-100 dark:hover:bg-zinc-800 text-left rounded-lg transition-colors group">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                T
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">Team Engineering</div>
                <div className="text-xs text-gray-500">Group Chat • 3 Members</div>
              </div>
            </button>

            {/* Section: Settings */}
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-2">Navigation</div>
            <button className="w-full flex items-center gap-3 px-3 py-3 hover:bg-gray-100 dark:hover:bg-zinc-800 text-left rounded-lg transition-colors group">
              <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-zinc-700 flex items-center justify-center text-gray-600 dark:text-zinc-300">
                <Settings size={16} />
              </div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">Open Settings</div>
            </button>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
