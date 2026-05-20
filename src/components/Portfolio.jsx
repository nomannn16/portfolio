import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ExternalLink, Maximize2 } from 'lucide-react';
import VideoModal from './VideoModal';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const categories = ['All', 'YouTube', 'Reels', 'Shorts', 'Cinematic', 'AI Content'];

  const projects = [
    { 
      title: 'Global Branding Campaign', 
      category: 'YouTube', 
      videoUrl: 'https://youtu.be/LSYqpgw8syc',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-videographer-filming-a-man-in-a-forest-41135-preview.mp4',
      img: 'https://img.youtube.com/vi/LSYqpgw8syc/maxresdefault.jpg' 
    },
    { 
      title: 'High-End Cinematic Story', 
      category: 'YouTube', 
      videoUrl: 'https://youtu.be/yCJpbKAevPI',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-travel-vlog-intro-2882-preview.mp4',
      img: 'https://img.youtube.com/vi/yCJpbKAevPI/maxresdefault.jpg' 
    },
    { 
      title: 'Premium Brand Story', 
      category: 'Reels', 
      videoUrl: 'https://www.instagram.com/reel/DTpyOyrkkCy/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-fashion-model-on-a-yellow-background-40502-preview.mp4',
      img: 'https://images.unsplash.com/photo-1537832816519-689ad163238b?auto=format&fit=crop&q=80&w=600' 
    },
    { 
      title: 'Abstract Visual Edit', 
      category: 'Shorts', 
      videoUrl: 'https://www.instagram.com/reel/DTu7zzUDMJb/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-digital-animation-of-a-technological-circuit-41132-preview.mp4',
      img: 'https://images.unsplash.com/photo-1461151304267-38535e770d71?auto=format&fit=crop&q=80&w=600' 
    },
    { 
      title: 'Creative Content Strategy', 
      category: 'AI Content', 
      videoUrl: 'https://www.instagram.com/reel/DRXWflGkv5v/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-working-with-a-laptop-and-a-tablet-4048-preview.mp4',
      img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=600' 
    },
    { 
      title: 'Cinematic Narrative', 
      category: 'Cinematic', 
      videoUrl: 'https://www.instagram.com/reel/DOT1i1xjAUP/',
      previewUrl: 'https://assets.mixkit.io/videos/preview/mixkit-young-woman-dancing-and-singing-to-music-40503-preview.mp4',
      img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600' 
    },
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category.includes(filter));

  return (
    <section id="work" className="py-24 bg-surface/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured <span className="text-primary italic">Work</span></h2>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === cat ? 'bg-primary text-white' : 'glass hover:bg-white/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <PortfolioCard 
                key={project.title} 
                project={project} 
                onClick={() => setSelectedVideo(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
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

const PortfolioCard = ({ project, onClick }) => {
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
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="group relative rounded-3xl overflow-hidden glass border-white/5 cursor-pointer shadow-2xl"
    >
      <div className="aspect-[16/9] overflow-hidden relative">
        {/* Placeholder / Thumbnail */}
        <img 
          src={project.img} 
          alt={project.title}
          className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}
        />
        
        {/* Hover Video Preview */}
        <video
          ref={videoRef}
          src={project.previewUrl}
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Global Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className={`w-16 h-16 rounded-full bg-primary flex items-center justify-center transform transition-all duration-500 ${isHovered ? 'scale-110 rotate-0' : 'scale-0 rotate-12'}`}>
            <Play className="text-white fill-white ml-1" size={24} />
          </div>
        </div>

        {/* Cinematic Maximize Icon */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="p-2 glass rounded-lg text-white">
            <Maximize2 size={18} />
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">{project.category}</span>
          <ExternalLink size={16} className="text-secondary group-hover:text-white transition-colors" />
        </div>
        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
      </div>
    </motion.div>
  );
};

export default Portfolio;
