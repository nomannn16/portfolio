import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { 
      question: "What file formats do you accept?", 
      answer: "I accept all major video formats including MP4, MOV, and high-quality raw footage from any camera setup." 
    },
    { 
      question: "How long does a project take?", 
      answer: "Project timelines vary depending on complexity. A typical Reel might take 24-48 hours, while a complex YouTube edit could take 3-7 business days." 
    },
    { 
      question: "Do you offer revisions?", 
      answer: "Yes! Every package includes a set number of revisions (and unlimited for Premium) to ensure you are 100% satisfied with the final result." 
    },
    { 
      question: "Can you work with existing footage?", 
      answer: "Absolutely. I can take your raw archives and repurpose them into fresh, engaging content for any platform." 
    },
    { 
      question: "Do you offer monthly editing packages?", 
      answer: "Yes, I offer monthly retainer packages for creators who need consistent, high-quality content output." 
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Frequently <span className="text-primary italic">Asked</span></h2>
          <p className="text-secondary">Answers to common questions about my workflow and services.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl border-white/5 overflow-hidden"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-lg">{faq.question}</span>
                <ChevronDown className={`text-primary transition-transform duration-300 ${activeIndex === i ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-secondary leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
