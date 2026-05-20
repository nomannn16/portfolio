import React from 'react';
import { motion } from 'framer-motion';
import { Video, Scissors, Film, Palette, Globe, BarChart } from 'lucide-react';

const Services = () => {
  const services = [
    { 
      title: 'Video Editing', 
      desc: 'High-end professional editing for YouTube, documentaries, and corporate videos.',
      icon: <Video className="text-primary" size={32} />
    },
    { 
      title: 'Shorts & Reels', 
      desc: 'Engaging, fast-paced vertical content designed for virality and high retention.',
      icon: <Scissors className="text-primary" size={32} />
    },
    { 
      title: 'Motion Graphics', 
      desc: 'Dynamic text animations, custom transitions, and cinematic title sequences.',
      icon: <Film className="text-primary" size={32} />
    },
    { 
      title: 'Graphic Design', 
      desc: 'Eye-catching thumbnails, social media kits, and brand identity design in Canva.',
      icon: <Palette className="text-primary" size={32} />
    },
    { 
      title: 'Web Development', 
      desc: 'Modern, responsive websites and landing pages for digital professionals.',
      icon: <Globe className="text-primary" size={32} />
    },
    { 
      title: 'Data Analytics', 
      desc: 'Insightful data visualization and support using Tableau and Excel.',
      icon: <BarChart className="text-primary" size={32} />
    },
  ];

  return (
    <section id="services" className="py-24 bg-surface/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Expert <span className="text-primary italic">Services</span></h2>
          <p className="text-secondary max-w-2xl mx-auto">Comprehensive creative solutions to elevate your digital presence and tell your story more effectively.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass p-10 rounded-3xl border-white/5 hover:border-primary/40 transition-all flex flex-col group"
            >
              <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit group-hover:bg-primary/10 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-secondary leading-relaxed mb-8 flex-grow">{service.desc}</p>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="h-full bg-primary" 
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
