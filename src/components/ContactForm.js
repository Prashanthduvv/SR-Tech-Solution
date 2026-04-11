'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle, sending, success

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (resp.ok) {
        setStatus('success');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Failed');
      }
    } catch (err) {
      alert('Something went wrong. Please try again.');
      setStatus('idle');
    }
  };


  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="container relative z-10">
        <div className="max-w-5xl mx-auto glass grid grid-cols-1 md:grid-cols-2 overflow-hidden border-white/5 shadow-2xl">
          <div className="p-12 gradient-bg flex flex-col justify-center text-white space-y-8">
            <h2 className="text-4xl font-bold">Ready to Start Your <br/>Journey?</h2>
            <p className="text-white/80 text-lg">
              Contact us today for a free consultation on how we can accelerate 
              your tech initiatives.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <span>Free Strategy Consultation</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <span>Fast Response Time</span>
              </li>
            </ul>
          </div>
          
          <div className="p-12 bg-[#0c0c0c]">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-gray-400">We will get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form 
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Full Name</label>
                    <input 
                      name="name"
                      type="text" 
                      required
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-blue-500 transition-colors outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Email Address</label>
                    <input 
                      name="email"
                      type="email" 
                      required
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-blue-500 transition-colors outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Message</label>
                    <textarea 
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell us about your needs..."
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-blue-500 transition-colors outline-none resize-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    disabled={status === 'sending'}
                    className="w-full btn-primary justify-center text-lg py-4"
                  >
                    {status === 'sending' ? 'Sending...' : (
                      <>Send Message <Send size={20} /></>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
