import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    { name: 'Video Editing', level: 95 },
    { name: 'Motion Graphics', level: 90 },
    { name: 'Color Grading', level: 85 },
    { name: 'Storytelling', level: 98 },
    { name: 'Canva Design', level: 92 },
    { name: 'Web Dev (React)', level: 80 },
    { name: 'AI Workflows', level: 88 },
    { name: 'Data Visualization', level: 85 },
  ];

  const tools = [
    'Premiere Pro', 'After Effects', 'Davinci Resolve', 'CapCut', 'Canva', 'VS Code', 'Tableau', 'Excel', 'Midjourney', 'ChatGPT'
  ];

  return (
    <section className="py-24 bg-surface/20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Technical <span className="text-primary italic">Arsenal</span></h2>
            <p className="text-secondary mb-12 leading-relaxed">
              Equipped with the latest industry-standard tools and a diverse skill set spanning from cinematic storytelling to data-driven creative strategies.
            </p>
            
            <div className="space-y-8">
              {skills.map((skill, i) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-sm tracking-widest uppercase">{skill.name}</span>
                    <span className="text-primary font-bold text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-orange-400 glow-orange"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-[100px] -z-10" />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {tools.map((tool, i) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -5, borderColor: 'rgba(255, 107, 0, 0.4)' }}
                  className="glass p-6 rounded-2xl border-white/5 text-center flex items-center justify-center font-bold text-sm transition-all"
                >
                  {tool}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
