import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Upload, Check } from 'lucide-react';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateGroupModal = ({ isOpen, onClose }: CreateGroupModalProps) => {
  const [groupName, setGroupName] = useState('');
  const [step, setStep] = useState(1);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  // Mock users
  const availableUsers = [
    { id: '1', name: 'Alice Smith', email: 'alice@example.com' },
    { id: '2', name: 'Bob Johnson', email: 'bob@example.com' },
    { id: '3', name: 'Charlie Davis', email: 'charlie@example.com' },
  ];

  if (!isOpen) return null;

  const toggleUser = (id: string) => {
    setSelectedUsers(prev => 
      prev.includes(id) ? prev.filter(u => u !== id) : [...prev, id]
    );
  };

  const handleNext = () => {
    if (step === 1 && groupName.trim()) setStep(2);
    else if (step === 2) {
      // API Call to create group goes here
      console.log('Creating group:', { name: groupName, members: selectedUsers });
      onClose();
      setStep(1);
      setGroupName('');
      setSelectedUsers([]);
    }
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
              {step === 1 ? 'New Group' : 'Add Members'}
            </h2>
            <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-6">
            {step === 1 ? (
              <div className="flex flex-col items-center gap-6">
                <button className="w-24 h-24 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border-2 border-dashed border-indigo-200 dark:border-indigo-800 flex flex-col items-center justify-center text-indigo-500 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors cursor-pointer">
                  <Upload size={24} className="mb-2" />
                  <span className="text-xs font-medium">Avatar</span>
                </button>
                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 dark:text-zinc-300 mb-1">Group Name</label>
                  <input 
                    type="text" 
                    autoFocus
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    placeholder="e.g. Project Apollo" 
                    className="w-full px-4 py-2 bg-gray-100 dark:bg-zinc-800 border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-zinc-950 focus:ring-0 rounded-lg text-gray-900 dark:text-white transition-colors"
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2 max-h-60 overflow-y-auto custom-scrollbar">
                {availableUsers.map(u => {
                  const isSelected = selectedUsers.includes(u.id);
                  return (
                    <div 
                      key={u.id}
                      onClick={() => toggleUser(u.id)}
                      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                        isSelected 
                          ? 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800/50' 
                          : 'hover:bg-gray-100 dark:hover:bg-zinc-800 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</div>
                          <div className="text-xs text-gray-500">{u.email}</div>
                        </div>
                      </div>
                      {isSelected && <Check size={20} className="text-indigo-600 dark:text-indigo-400" />}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-200 dark:border-zinc-800 flex justify-end gap-3 bg-gray-50 dark:bg-zinc-950">
            {step === 2 && (
              <button 
                onClick={() => setStep(1)}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-800 rounded-lg transition-colors"
              >
                Back
              </button>
            )}
            <button 
              onClick={handleNext}
              disabled={step === 1 && !groupName.trim()}
              className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors shadow-sm"
            >
              {step === 1 ? 'Next' : 'Create Group'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
