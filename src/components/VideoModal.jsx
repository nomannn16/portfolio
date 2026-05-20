import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const VideoModal = ({ isOpen, onClose, videoUrl, title }) => {
  if (!isOpen) return null;

  const getEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const id = url.includes('v=') ? url.split('v=')[1].split('&')[0] : url.split('/').pop().split('?')[0];
      return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (url.includes('instagram.com')) {
      const parts = url.includes('/reel/') ? url.split('/reel/') : url.split('/p/');
      const id = parts[1]?.split('/')[0].split('?')[0];
      return `https://www.instagram.com/reel/${id}/embed`;
    }
    return url;
  };

  const isInstagram = videoUrl?.includes('instagram.com');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
        >
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose} />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-5xl z-10 glass-dark rounded-3xl overflow-hidden shadow-2xl border-white/10 ${isInstagram ? 'max-w-[400px] aspect-[9/16]' : 'aspect-video'}`}
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-black/80 rounded-full transition-colors text-white"
            >
              <X size={24} />
            </button>

            <iframe
              src={getEmbedUrl(videoUrl)}
              className="w-full h-full border-none"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              title={title}
            ></iframe>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VideoModal;
