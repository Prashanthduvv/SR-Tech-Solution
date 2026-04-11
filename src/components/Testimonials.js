'use client';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const testimonials = [
  {
    quote: "SR Tech transformed our legacy systems into a modern cloud architecture. Their expertise saved us months of development time and significantly reduced our operational costs.",
    name: "Michael Chen",
    role: "CTO, FinTech Innovators",
    rating: 5,
  },
  {
    quote: "The quality of talent we acquired through their staffing solutions was exceptional. They understood our culture and technical needs perfectly.",
    name: "Sarah Jenkins",
    role: "VP of Engineering, HealthSync",
    rating: 5,
  },
  {
    quote: "From initial consultation to final deployment, their team felt like an extension of our own. Highly recommend for any enterprise software needs.",
    name: "David Rodriguez",
    role: "Director of IT, Global Logistics",
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-[#020202] relative">
      <div className="container relative z-10">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Client <span className="gradient-text">Success Stories</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Don't just take our word for it. Here's what our global partners have to say about working with SR Tech Solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass p-8 relative group"
            >
              <div className="absolute top-6 right-6 text-white/5 group-hover:text-blue-500/10 transition-colors">
                <Quote size={60} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, index) => (
                  <Star key={index} fill="currentColor" className="w-5 h-5 text-yellow-500" />
                ))}
              </div>
              
              <p className="text-gray-300 relative z-10 mb-8 italic leading-relaxed text-lg">
                "{t.quote}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full glass-heavy flex items-center justify-center text-xl font-bold text-white bg-gradient-to-br from-blue-500/20 to-purple-500/20">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-semibold">{t.name}</h4>
                  <p className="text-sm text-blue-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
