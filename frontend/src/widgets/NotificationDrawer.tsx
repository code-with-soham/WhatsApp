import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, UserPlus, Heart, MessageSquare } from 'lucide-react';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer = ({ isOpen, onClose }: NotificationDrawerProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-80 bg-white dark:bg-zinc-900 border-l border-gray-200 dark:border-zinc-800 shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Bell size={20} className="text-gray-900 dark:text-white" />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h2>
              </div>
              <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 custom-scrollbar">
              {/* Notification Item */}
              <div className="flex items-start gap-3 p-3 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100 dark:border-indigo-900/30">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
                  <UserPlus size={16} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-white">
                    <span className="font-semibold">Alice</span> invited you to <span className="font-semibold">Team Engineering</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                  <div className="flex gap-2 mt-2">
                    <button className="px-3 py-1.5 text-xs font-medium bg-indigo-600 text-white rounded-lg">Accept</button>
                    <button className="px-3 py-1.5 text-xs font-medium bg-gray-200 dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 rounded-lg">Decline</button>
                  </div>
                </div>
              </div>

              {/* Notification Item */}
              <div className="flex items-start gap-3 p-3 hover:bg-gray-50 dark:hover:bg-zinc-800/50 rounded-xl transition-colors">
                <div className="w-8 h-8 rounded-full bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center shrink-0">
                  <Heart size={16} className="text-pink-600 dark:text-pink-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-white">
                    <span className="font-semibold">Bob</span> reacted to your message
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Yesterday</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-200 dark:border-zinc-800">
              <button className="w-full py-2 text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                Mark all as read
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
