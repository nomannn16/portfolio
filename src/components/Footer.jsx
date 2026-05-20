import React from 'react';
import { Camera, User, MessageCircle, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-2xl font-bold tracking-tighter">
            NEXTGEN <span className="text-primary">AI</span>
          </div>
          
          <div className="flex space-x-12">
            <a href="#about" className="text-secondary hover:text-primary transition-colors text-sm font-medium">About</a>
            <a href="#work" className="text-secondary hover:text-primary transition-colors text-sm font-medium">Work</a>
            <a href="#services" className="text-secondary hover:text-primary transition-colors text-sm font-medium">Services</a>
            <a href="#contact" className="text-secondary hover:text-primary transition-colors text-sm font-medium">Contact</a>
          </div>

          <div className="flex space-x-6">
            <a href="https://www.instagram.com/nomannn16" className="text-secondary hover:text-primary transition-colors"><Camera size={20} /></a>
            <a href="https://www.linkedin.com/in/mohammad-noman-8570a5317" className="text-secondary hover:text-primary transition-colors"><User size={20} /></a>
            <a href="https://wa.me/917620707687" className="text-secondary hover:text-primary transition-colors"><MessageCircle size={20} /></a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5">
          <p className="text-secondary text-xs uppercase tracking-widest">
            © 2024 NEXTGEN AI. Created by Mohammad Noman.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full glass border-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all group"
          >
            <ArrowUp size={18} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
