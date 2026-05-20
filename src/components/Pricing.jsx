import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Standard',
      price: '₹1499',
      period: '/project',
      desc: 'Ideal for simple YouTube edits and social media reels.',
      features: ['Up to 5 min duration', 'Basic transitions', 'Standard CC', '2 Revisions', '3 Day delivery'],
      popular: false
    },
    {
      name: 'Premium',
      price: '₹4999',
      period: '/project',
      desc: 'Perfect for cinematic vlogs and high-end branded content.',
      features: ['Up to 15 min duration', 'Advanced Motion Graphics', 'Premium Music & SFX', 'Unlimited Revisions', '5 Day delivery', 'Priority Support'],
      popular: true
    },
    {
      name: 'Custom',
      price: 'Contact Me',
      period: '',
      desc: 'Tailored solutions for long-form content or monthly retainers.',
      features: ['Custom duration', 'Full Creative Direction', 'Brand Strategy', 'Dedicated Editor', 'Flexible delivery'],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-surface/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple <span className="text-primary italic">Pricing</span></h2>
          <p className="text-secondary">Transparent rates for professional results. No hidden fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative glass-dark p-10 rounded-3xl border-white/5 transition-all duration-500 hover:border-primary/30 flex flex-col ${plan.popular ? 'md:scale-110 z-10 border-primary/20 shadow-2xl' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-secondary text-sm">{plan.desc}</p>
              </div>

              <div className="mb-10">
                {plan.price.includes('₹') && (
                  <p className="text-primary text-[10px] uppercase font-bold tracking-[0.2em] mb-1">Starting From</p>
                )}
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-secondary ml-1">{plan.period}</span>
              </div>

              <div className="flex-grow space-y-4 mb-10 text-sm">
                {plan.features.map(f => (
                  <div key={f} className="flex items-center space-x-3">
                    <Check size={16} className="text-primary" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className={plan.popular ? 'btn-primary w-full py-4 text-center block' : 'btn-secondary w-full py-4 px-0 text-center block'}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
