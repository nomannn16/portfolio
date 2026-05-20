import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, Play, Maximize2 } from 'lucide-react';
import VideoModal from './VideoModal';

const InstagramReels = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const reels = [
    { 
      title: 'Creative Story Edit', 
      handle: '@nomannn16', 
      videoUrl: 'https://www.instagram.com/reel/DTu7zzUDMJb/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-taking-photos-from-a-balcony-at-night-40455-preview.mp4',
      img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      title: 'Cinematic Movement', 
      handle: '@nomannn16', 
      videoUrl: 'https://www.instagram.com/reel/DRXWflGkv5v/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-close-up-of-a-person-with-a-camera-40453-preview.mp4',
      img: 'https://images.unsplash.com/photo-1485846234645-a62644ef7467?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      title: 'High Engagement Reel', 
      handle: '@nomannn16', 
      videoUrl: 'https://www.instagram.com/reel/DOT1i1xjAUP/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-man-working-with-a-multi-monitor-setup-40452-preview.mp4',
      img: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      title: 'Premium Brand Film', 
      handle: '@nomannn16', 
      videoUrl: 'https://www.instagram.com/reel/DTpyOyrkkCy/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-fashion-model-on-a-yellow-background-40502-preview.mp4',
      img: 'https://images.unsplash.com/photo-1537832816519-689ad163238b?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      title: 'Dynamic Storytelling', 
      handle: '@nomannn16', 
      videoUrl: 'https://www.instagram.com/reel/DRC2bbsEqVg/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-person-filming-a-video-with-a-mobile-phone-40450-preview.mp4',
      img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      title: 'Visual Masterpiece', 
      handle: '@nomannn16', 
      videoUrl: 'https://www.instagram.com/reel/DYhtVqRRIvg/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-digital-animation-of-a-technological-circuit-41132-preview.mp4',
      img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      title: 'Next-Gen Editing', 
      handle: '@nomannn16', 
      videoUrl: 'https://www.instagram.com/reel/DXrRLLQjF3I/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-videographer-filming-a-man-in-a-forest-41135-preview.mp4',
      img: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=400' 
    },
    { 
      title: 'Premium Content', 
      handle: '@nomannn16', 
      videoUrl: 'https://www.instagram.com/reel/DMXnZjsyh9f/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-young-woman-dancing-and-singing-to-music-40503-preview.mp4',
      img: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=400' 
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center space-x-3 text-primary font-bold mb-4">
              <Camera size={20} />
              <span className="tracking-[0.3em] uppercase text-xs">Instagram Showcase</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">The <span className="text-primary italic">Reel</span> Movement</h2>
          </div>
          <div className="flex space-x-6">
            <div className="text-right">
              <p className="text-2xl font-bold text-glow">50K+</p>
              <p className="text-secondary text-xs uppercase tracking-widest">Total Views</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-glow">2K+</p>
              <p className="text-secondary text-xs uppercase tracking-widest">Followers</p>
            </div>
          </div>
        </div>

        <div className="flex overflow-x-auto pb-12 gap-6 no-scrollbar snap-x cursor-grab active:cursor-grabbing">
          {reels.map((reel, i) => (
            <ReelCard 
              key={i} 
              reel={reel} 
              index={i} 
              onClick={() => setSelectedVideo(reel)} 
            />
          ))}
        </div>
        
        <div className="flex justify-center mt-8">
          <a href="https://www.instagram.com/nomannn16" target="_blank" rel="noreferrer" className="btn-secondary py-3 px-10 flex items-center space-x-3 group">
            <Camera size={20} className="group-hover:text-primary transition-colors" />
            <span>Follow on Instagram</span>
          </a>
        </div>
      </div>

      <VideoModal 
        isOpen={!!selectedVideo} 
        onClose={() => setSelectedVideo(null)} 
        videoUrl={selectedVideo?.videoUrl}
        title={selectedVideo?.title}
      />
    </section>
  );
};

const ReelCard = ({ reel, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    videoRef.current?.play().catch(e => console.log("Autoplay blocked"));
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    videoRef.current?.pause();
    if (videoRef.current) videoRef.current.currentTime = 0;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="flex-shrink-0 w-72 md:w-80 snap-center group cursor-pointer"
    >
      <div className="relative aspect-[9/16] rounded-3xl overflow-hidden glass border-white/10 mb-6 shadow-2xl">
        {/* Placeholder / Thumbnail */}
        <img 
          src={reel.img} 
          alt={reel.title}
          className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}
        />
        
        {/* Hover Video Preview */}
        <video
          ref={videoRef}
          src={reel.previewUrl}
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Global Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-16 h-16 rounded-full border-2 border-primary flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-500 bg-black/20 backdrop-blur-sm">
            <Play className="text-primary fill-primary ml-1" />
          </div>
        </div>

        {/* Maximize Icon */}
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="p-2 glass rounded-lg text-white">
            <Maximize2 size={18} />
          </div>
        </div>

        <div className="absolute bottom-6 left-6">
          <p className="text-white font-bold text-lg mb-1 group-hover:text-primary transition-colors">{reel.title}</p>
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
              <Camera size={10} className="text-primary" />
            </div>
            <p className="text-primary text-xs font-medium tracking-wider">{reel.handle}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default InstagramReels;
