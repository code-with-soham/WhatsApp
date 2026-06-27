import React from 'react';
import { Activity, Database, Server, Terminal as TerminalIcon, Wifi } from 'lucide-react';
import SidebarNavigation from '../../widgets/SidebarNavigation';

const DevDashboardPage = () => {
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 overflow-hidden font-sans">
      <SidebarNavigation />
      
      <div className="flex-1 flex flex-col p-8 overflow-y-auto">
        <div className="flex items-center gap-3 mb-8">
          <TerminalIcon size={32} className="text-indigo-500" />
          <h1 className="text-3xl font-bold">Developer Observability</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Status Cards */}
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-500 dark:text-zinc-400">WebSocket</h3>
              <Wifi className="text-green-500" />
            </div>
            <p className="text-2xl font-bold">Connected</p>
            <p className="text-sm text-green-500 mt-1">Ping: 12ms</p>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-500 dark:text-zinc-400">REST API</h3>
              <Server className="text-green-500" />
            </div>
            <p className="text-2xl font-bold">Online</p>
            <p className="text-sm text-green-500 mt-1">Avg Latency: 45ms</p>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-500 dark:text-zinc-400">Query Cache</h3>
              <Database className="text-indigo-500" />
            </div>
            <p className="text-2xl font-bold">4 Active</p>
            <p className="text-sm text-gray-500 mt-1">2 Stale</p>
          </div>

          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-500 dark:text-zinc-400">Memory</h3>
              <Activity className="text-amber-500" />
            </div>
            <p className="text-2xl font-bold">42 MB</p>
            <p className="text-sm text-gray-500 mt-1">JS Heap</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 flex-1 min-h-0">
          
          {/* Feature Flags */}
          <div className="lg:col-span-1 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-zinc-800">
              <h3 className="font-semibold">Feature Flags (Local)</h3>
            </div>
            <div className="p-4 flex flex-col gap-4 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">AI_WORKSPACE_ENABLED</span>
                <div className="w-10 h-6 bg-indigo-500 rounded-full flex items-center p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full translate-x-4"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">E2EE_ENCRYPTION</span>
                <div className="w-10 h-6 bg-gray-300 dark:bg-zinc-700 rounded-full flex items-center p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">VOICE_CALLS</span>
                <div className="w-10 h-6 bg-gray-300 dark:bg-zinc-700 rounded-full flex items-center p-1 cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Event Log */}
          <div className="lg:col-span-2 bg-gray-900 rounded-2xl border border-zinc-800 overflow-hidden flex flex-col shadow-sm">
            <div className="bg-zinc-950 p-4 border-b border-zinc-800 flex justify-between items-center">
              <h3 className="font-mono text-sm text-zinc-400 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                Live Socket Event Inspector
              </h3>
              <button className="text-xs text-zinc-500 hover:text-white transition-colors">Clear</button>
            </div>
            <div className="p-4 font-mono text-sm text-green-400 flex-1 overflow-y-auto space-y-2">
              <div><span className="text-zinc-500">[10:14:02]</span> &gt; CONNECTED: Transport websocket</div>
              <div><span className="text-zinc-500">[10:14:05]</span> &lt; AUTH_SUCCESS: Token validated</div>
              <div><span className="text-zinc-500">[10:14:12]</span> &gt; SUB: room_64a...</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DevDashboardPage;
