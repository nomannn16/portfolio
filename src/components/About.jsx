import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, CheckCircle } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Projects Delivered', value: '100+', icon: <CheckCircle className="text-primary" /> },
    { label: 'Global Clients', value: '20+', icon: <Users className="text-primary" /> },
    { label: 'Industry Awards', value: '5', icon: <Trophy className="text-primary" /> },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Side: Professional Profile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex justify-center items-center"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/40 transition-all duration-700 opacity-50" />
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full p-2 glass neon-glow-orange overflow-hidden"
              >
                <motion.img 
                  src="/src/assets/noman-profile.jpg" 
                  alt="Mohammad Noman"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover rounded-full grayscale-[20%] hover:grayscale-0 transition-all duration-700 shadow-2xl"
                />
              </motion.div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-4 -right-4 bg-primary px-6 py-2 rounded-full font-bold text-sm glow-orange z-10">
                CREATOR
              </div>
            </div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Turning Raw Footage <br />
              Into <span className="text-primary italic">Pure Art</span>
            </h2>
            
            <p className="text-secondary text-lg mb-8 leading-relaxed">
              My name is Mohammad Noman, and I am a passionate video editor and content creator specializing in YouTube videos, Instagram Reels, Shorts, cinematic edits, storytelling, and audience engagement.
            </p>
            
            <p className="text-secondary text-lg mb-12 leading-relaxed">
              I also work with AI tools, Canva, and web technologies to create modern and impactful digital experiences. My goal is to help creators and brands stand out in the digital noise.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="glass p-6 rounded-2xl hover:border-primary/50 transition-all group"
                >
                  <div className="mb-4 transform group-hover:scale-110 transition-transform">{stat.icon}</div>
                  <h4 className="text-3xl font-bold mb-1">{stat.value}</h4>
                  <p className="text-secondary text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
