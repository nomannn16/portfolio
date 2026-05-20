import React from 'react';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    { title: 'Discover & Strategy', icon: '01', desc: 'Understanding your vision, target audience, and goals for the project.' },
    { title: 'Creative Production', icon: '02', desc: 'The editing phase—transforming raw footage into a compelling story.' },
    { title: 'Review & Revisions', icon: '03', desc: 'Perfecting the result with feedback-driven refinements and tweaks.' },
    { title: 'Final Delivery', icon: '04', desc: 'Delivering the high-quality files ready for distribution and impact.' },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Workflow <span className="text-primary italic">Process</span></h2>
          <p className="text-secondary">A transparent and efficient path from raw vision to final masterpiece.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2 z-0" />
          
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full glass border-white/10 flex items-center justify-center text-primary font-bold text-2xl mb-8 group hover:border-primary transition-all duration-300 shadow-xl">
                <span className="text-glow">{step.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-secondary text-sm leading-relaxed px-4">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
