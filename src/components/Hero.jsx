import React from 'react';
import { motion } from 'framer-motion';
import { Play, Calendar, Camera, User, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass border-primary/20 text-primary text-xs font-bold mb-6 tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span>Available for Freelance</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Editing Stories That <br />
            <span className="text-primary italic">Inspire</span> Audiences
          </h1>
          
          <p className="text-secondary text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Transforming ideas into cinematic visuals for creators, brands, and digital platforms. Specialist in YouTube, Reels, and Cinematic storytelling.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <a href="#contact" className="btn-primary flex items-center justify-center space-x-2">
              <Calendar size={18} />
              <span>Get Free Strategy Call</span>
            </a>
            <a href="#work" className="btn-secondary flex items-center justify-center space-x-2">
              <Play size={18} />
              <span>View Portfolio</span>
            </a>
          </div>

          <div className="flex items-center space-x-6 text-secondary">
            <a href="https://www.instagram.com/nomannn16" className="hover:text-primary transition-colors"><Camera size={24} /></a>
            <a href="https://www.linkedin.com/in/mohammad-noman-8570a5317" className="hover:text-primary transition-colors"><User size={24} /></a>
            <a href="https://wa.me/917620707687" className="hover:text-primary transition-colors"><MessageCircle size={24} /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex justify-center items-center"
        >
          <div className="relative group">
            {/* Glassmorphism Frame / Glow */}
            <div className="absolute -inset-4 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/40 transition-all duration-700 opacity-50" />
            
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] rounded-full p-2 glass neon-glow-orange overflow-hidden shadow-[0_0_50px_rgba(255,107,0,0.2)]"
            >
              <motion.img 
                src="/src/assets/noman-profile.jpg" 
                alt="Mohammad Noman"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                whileHover={{ scale: 1.05 }}
                className="w-full h-full object-cover rounded-full transition-all duration-700 grayscale-[20%] hover:grayscale-0"
              />
            </motion.div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 glass-dark p-3 md:p-4 rounded-2xl border-primary/30 flex items-center space-x-3 z-20"
            >
              <div className="bg-primary/20 p-2 rounded-lg"><Play size={18} className="text-primary" /></div>
              <div>
                <p className="text-[9px] text-secondary uppercase font-bold tracking-widest">Projects</p>
                <p className="text-xs md:text-sm font-bold">500+ Content</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0], x: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 glass-dark p-3 md:p-4 rounded-2xl border-primary/30 flex items-center space-x-3 z-20"
            >
              <div className="bg-orange-500/20 p-2 rounded-lg text-orange-500 font-bold text-xs">AI</div>
              <div>
                <p className="text-[9px] text-secondary uppercase font-bold tracking-widest">Focus</p>
                <p className="text-xs md:text-sm font-bold">High Engagement</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
