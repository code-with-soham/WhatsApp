import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Moon, Sun, Bell, Shield, Key } from 'lucide-react';
import { useTheme } from '../../providers/ThemeProvider';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
  const { theme, setTheme } = useTheme();

  if (!isOpen) return null;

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
          className="relative w-full max-w-2xl h-[70vh] bg-white dark:bg-zinc-900 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-zinc-800 flex"
        >
          {/* Settings Sidebar */}
          <div className="w-48 bg-gray-50 dark:bg-zinc-950 border-r border-gray-200 dark:border-zinc-800 p-4 flex flex-col gap-2">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 px-2">Settings</h2>
            
            <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg transition-colors text-left">
              <Sun size={18} />
              Appearance
            </button>
            <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-800 rounded-lg transition-colors text-left">
              <Bell size={18} />
              Notifications
            </button>
            <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-800 rounded-lg transition-colors text-left">
              <Shield size={18} />
              Privacy
            </button>
            <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-800 rounded-lg transition-colors text-left">
              <Key size={18} />
              Security
            </button>
          </div>

          {/* Settings Content */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-zinc-800">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Appearance</h3>
              <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              <div className="mb-8">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Theme Preference</h4>
                <div className="grid grid-cols-3 gap-4">
                  {/* Light Theme Button */}
                  <button 
                    onClick={() => setTheme('light')}
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-colors ${theme === 'light' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/10' : 'border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                      <Sun size={24} />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Light</span>
                  </button>

                  {/* Dark Theme Button */}
                  <button 
                    onClick={() => setTheme('dark')}
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-colors ${theme === 'dark' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/10' : 'border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300">
                      <Moon size={24} />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Dark</span>
                  </button>

                  {/* System Theme Button */}
                  <button 
                    onClick={() => setTheme('system')}
                    className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-colors ${theme === 'system' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/10' : 'border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700'}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-zinc-800 flex items-center justify-center text-white">
                      <Sun size={12} className="absolute -translate-x-2 -translate-y-2" />
                      <Moon size={12} className="absolute translate-x-2 translate-y-2" />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">System</span>
                  </button>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-4">Accent Color</h4>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 ring-2 ring-offset-2 ring-indigo-500 ring-offset-white dark:ring-offset-zinc-900 cursor-pointer"></div>
                  <div className="w-8 h-8 rounded-full bg-blue-500 cursor-pointer hover:scale-110 transition-transform"></div>
                  <div className="w-8 h-8 rounded-full bg-green-500 cursor-pointer hover:scale-110 transition-transform"></div>
                  <div className="w-8 h-8 rounded-full bg-rose-500 cursor-pointer hover:scale-110 transition-transform"></div>
                  <div className="w-8 h-8 rounded-full bg-orange-500 cursor-pointer hover:scale-110 transition-transform"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
