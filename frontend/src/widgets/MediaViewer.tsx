import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, Download, Maximize } from 'lucide-react';

interface MediaViewerProps {
  isOpen: boolean;
  onClose: () => void;
  mediaUrl: string | null;
  type?: 'image' | 'video';
}

export const MediaViewer = ({ isOpen, onClose, mediaUrl, type = 'image' }: MediaViewerProps) => {
  const [scale, setScale] = useState(1);

  if (!isOpen || !mediaUrl) return null;

  const handleZoomIn = () => setScale(s => Math.min(s + 0.25, 3));
  const handleZoomOut = () => setScale(s => Math.max(s - 0.25, 0.5));
  
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = mediaUrl;
    a.download = 'nexus_media_download';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm">
        {/* Controls Overlay */}
        <div className="absolute top-0 inset-x-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/50 to-transparent">
          <div className="text-white text-sm font-medium">Media Viewer</div>
          <div className="flex items-center gap-4">
            <button onClick={handleZoomOut} className="text-white/70 hover:text-white transition-colors"><ZoomOut size={24} /></button>
            <button onClick={handleZoomIn} className="text-white/70 hover:text-white transition-colors"><ZoomIn size={24} /></button>
            <button onClick={handleDownload} className="text-white/70 hover:text-white transition-colors"><Download size={24} /></button>
            <div className="w-px h-6 bg-white/20"></div>
            <button onClick={onClose} className="text-white/70 hover:text-white transition-colors"><X size={28} /></button>
          </div>
        </div>

        {/* Media Canvas */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full h-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"
        >
          <motion.div
            drag
            dragConstraints={{ left: -500, right: 500, top: -500, bottom: 500 }}
            style={{ scale }}
            className="flex items-center justify-center"
          >
            {type === 'image' ? (
              <img src={mediaUrl} alt="Fullscreen Media" className="max-w-[90vw] max-h-[90vh] object-contain pointer-events-none" />
            ) : (
              <video src={mediaUrl} controls className="max-w-[90vw] max-h-[90vh]" />
            )}
          </motion.div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
