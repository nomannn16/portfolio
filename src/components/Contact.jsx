import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Camera, User, MessageCircle, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      // Using real EmailJS IDs provided
      const SERVICE_ID = "service_fszjwt8";
      const TEMPLATE_ID = "template_qbt219e";
      const PUBLIC_KEY = "vYAWnLeTh6zTofc6g";

      await window.emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'nomanmohammad805@gmail.com'
        },
        PUBLIC_KEY
      );

      setStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus({ type: 'error', message: 'Something went wrong. Please try again later or reach out via email.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Let's <span className="text-primary italic">Connect</span></h2>
            <p className="text-secondary mb-12 text-lg">
              Ready to take your content to the next level? Fill out the form or reach out directly via my socials. I'm always open to new projects and creative collaborations.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center space-x-6 group">
                <div className="w-12 h-12 rounded-2xl glass border-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-secondary text-xs uppercase tracking-widest font-bold">Email Me</p>
                  <p className="text-xl font-bold">nomanmohammad805@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-12 h-12 rounded-2xl glass border-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-secondary text-xs uppercase tracking-widest font-bold">Call Me</p>
                  <p className="text-xl font-bold">+91 7620707687</p>
                </div>
              </div>

              <div className="flex items-center space-x-6 group">
                <div className="w-12 h-12 rounded-2xl glass border-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-secondary text-xs uppercase tracking-widest font-bold">Location</p>
                  <p className="text-xl font-bold">Pusad, Maharashtra, India</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <a href="https://www.instagram.com/nomannn16" className="w-12 h-12 rounded-full glass border-white/5 flex items-center justify-center hover:text-primary hover:border-primary/50 transition-all"><Camera size={20} /></a>
              <a href="https://www.linkedin.com/in/mohammad-noman-8570a5317" className="w-12 h-12 rounded-full glass border-white/5 flex items-center justify-center hover:text-primary hover:border-primary/50 transition-all"><User size={20} /></a>
              <a href="https://wa.me/917620707687" className="w-12 h-12 rounded-full glass border-white/5 flex items-center justify-center hover:text-primary hover:border-primary/50 transition-all"><MessageCircle size={20} /></a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-dark p-10 rounded-3xl border-white/5 shadow-2xl relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-secondary text-xs font-bold uppercase tracking-widest mb-3">Your Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all placeholder:text-secondary/30"
                  />
                </div>
                <div>
                  <label className="block text-secondary text-xs font-bold uppercase tracking-widest mb-3">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all placeholder:text-secondary/30"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-secondary text-xs font-bold uppercase tracking-widest mb-3">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all placeholder:text-secondary/30"
                />
              </div>

              <div>
                <label className="block text-secondary text-xs font-bold uppercase tracking-widest mb-3">Message</label>
                <textarea 
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..." 
                  rows="4"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-primary outline-none transition-all placeholder:text-secondary/30"
                />
              </div>

              <button 
                disabled={loading}
                className="btn-primary w-full py-4 flex items-center justify-center space-x-3 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin text-white" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>

              <AnimatePresence>
                {status.message && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`mt-4 p-4 rounded-xl flex items-center space-x-3 ${status.type === 'success' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}
                  >
                    {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                    <span className="text-sm font-medium">{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
