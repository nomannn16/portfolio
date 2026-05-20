import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const client = {
    name: "college_vibes.17",
    role: "Content Creator",
    text: "Working with Mohammad Noman was an amazing experience. His editing style, transitions, and cinematic visuals helped our content look more professional and engaging. Highly recommended for creative video editing projects.",
    stars: 5,
    img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=200" // Professional creator style placeholder
  };

  return (
    <section className="py-24 relative overflow-hidden bg-surface/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <Quote className="text-primary/20 mb-6" size={60} />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Client <span className="text-primary italic">Feedback</span></h2>
          <p className="text-secondary max-w-2xl">A true reflection of my commitment to cinematic quality and storytelling.</p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group relative"
          >
            {/* Animated Glow Backdrop */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-600 rounded-[3rem] blur opacity-25 group-hover:opacity-40 transition duration-1000" />
            
            <div className="relative glass p-10 md:p-14 rounded-[3rem] border-white/5 flex flex-col items-center text-center shadow-2xl">
              <div className="flex space-x-1 mb-8">
                {[...Array(client.stars)].map((_, i) => (
                  <Star key={i} size={20} className="text-primary fill-primary" />
                ))}
              </div>
              
              <p className="text-xl md:text-2xl leading-relaxed mb-12 italic font-medium text-white/90">
                "{client.text}"
              </p>
              
              <div className="flex flex-col items-center">
                <div className="relative mb-4 group-hover:scale-105 transition-transform duration-500">
                  <div className="absolute -inset-1 bg-primary rounded-full blur-sm opacity-50" />
                  <img 
                    src={client.img} 
                    alt={client.name}
                    className="relative w-20 h-20 rounded-full object-cover border-2 border-white/10"
                  />
                </div>
                <h4 className="font-bold text-2xl mb-1 text-white">{client.name}</h4>
                <p className="text-primary text-sm uppercase tracking-widest font-bold">{client.role}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
