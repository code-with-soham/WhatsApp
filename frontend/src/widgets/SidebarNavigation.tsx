import React from 'react';
import { useAuthStore } from '../features/auth/store/auth.store';
import { useTheme } from '../../providers/ThemeProvider';
import { LogOut, MessageSquare, Users, Settings, Moon, Sun, Terminal } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SettingsModal } from './SettingsModal';

const SidebarNavigation = () => {
  const { user, logout } = useAuthStore();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const [settingsOpen, setSettingsOpen] = React.useState(false);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const navItems = [
    { icon: MessageSquare, path: '/', label: 'Chats' },
    { icon: Users, path: '/contacts', label: 'Contacts' },
    { icon: Settings, action: () => setSettingsOpen(true), label: 'Settings' },
    { icon: Terminal, path: '/dev', label: 'Developer Mode' },
  ];

  return (
    <div className="w-16 flex flex-col items-center py-4 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 transition-colors">
      <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold mb-8 shadow-sm">
        {user?.name?.charAt(0).toUpperCase() || 'N'}
      </div>

      <nav className="flex-1 flex flex-col gap-4 w-full px-2">
        {navItems.map((item, idx) => {
          const isActive = item.path ? location.pathname === item.path : false;
          
          const content = (
            <div
              className={`p-3 flex items-center justify-center rounded-xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400'
                  : 'text-gray-500 hover:bg-gray-100 dark:text-zinc-400 dark:hover:bg-zinc-800/50 hover:text-gray-900 dark:hover:text-zinc-100'
              }`}
            >
              <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            </div>
          );

          if (item.action) {
            return (
              <button key={idx} onClick={item.action} title={item.label} className="w-full">
                {content}
              </button>
            );
          }

          return (
            <Link key={idx} to={item.path!} title={item.label}>
              {content}
            </Link>
          );
        })}
      </nav>

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <div className="mt-auto flex flex-col gap-4 w-full px-2">
        <button
          onClick={toggleTheme}
          title="Toggle Theme"
          className="p-3 flex items-center justify-center text-gray-500 hover:bg-gray-100 dark:text-zinc-400 dark:hover:bg-zinc-800/50 rounded-xl transition-all"
        >
          {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
        </button>

        <button
          onClick={logout}
          title="Logout"
          className="p-3 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-red-900/20 dark:hover:text-red-400 rounded-xl transition-all"
        >
          <LogOut size={22} />
        </button>
      </div>
    </div>
  );
};

export default SidebarNavigation;
