import React, { useState } from 'react';
import SidebarNavigation from '../../widgets/SidebarNavigation';
import ChatListWidget from '../../widgets/ChatListWidget';
import ChatWindowWidget from '../../widgets/ChatWindowWidget';
import { MediaViewer } from '../../widgets/MediaViewer';
import { NotificationDrawer } from '../../widgets/NotificationDrawer';

const HomePage = () => {
  const [mediaViewerOpen, setMediaViewerOpen] = useState(false);
  const [activeMedia, setActiveMedia] = useState<string | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // We will pass the toggle function to the Sidebar or ChatList as needed.
  // For now, let's expose it globally or via prop.

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 overflow-hidden font-sans relative">
      <SidebarNavigation />
      <ChatListWidget onOpenNotifications={() => setNotificationsOpen(true)} />
      <ChatWindowWidget />
      
      <MediaViewer 
        isOpen={mediaViewerOpen}
        onClose={() => setMediaViewerOpen(false)}
        mediaUrl={activeMedia}
      />

      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </div>
  );
};

export default HomePage;
