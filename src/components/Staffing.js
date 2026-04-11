'use client';
import { motion } from 'framer-motion';
import { Search, Zap, Handshake, TrendingUp, CheckCircle } from 'lucide-react';
import Image from 'next/image';

const steps = [
  {
    title: 'Needs Analysis',
    desc: 'Deep-dive into project requirements and culture.',
    icon: <Search className="text-blue-500" />
  },
  {
    title: 'Speed-to-Hire',
    desc: 'AI-driven matching finds talent in record time.',
    icon: <Zap className="text-yellow-500" />
  },
  {
    title: 'Rigorous Vetting',
    desc: 'Technical and behavioral assessments by experts.',
    icon: <TrendingUp className="text-green-500" />
  },
  {
    title: 'Success Managed',
    desc: 'Ongoing support for long-term professional growth.',
    icon: <Handshake className="text-red-500" />
  }
];

export default function Staffing() {
  return (
    <section id="staffing" className="section-padding relative bg-[#020202]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end mb-24">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter">
              Elite <span className="gradient-text">Talent</span> <br/> Acquisitions.
            </h2>
            <p className="text-xl text-slate-400 max-w-lg">
              We bridge the gap between global opportunity and local expertise, 
              delivering high-performing teams for the digital age.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 border-white/5 h-full"
              >
                <div className="mb-4">{step.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-white">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-tight">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="glass overflow-hidden min-h-[500px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
            <div className="relative w-full h-full min-h-[400px]">
              <Image 
                src="/images/staffing.png" 
                alt="Our Team" 
                fill 
                style={{ objectFit: 'cover' }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#020202]/80 to-transparent"></div>
            </div>

            
            <div className="p-12 lg:p-20 space-y-8 flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-bold">Join Our Elite Talent Cloud</h3>
              <p className="text-slate-400 text-lg">
                Are you a top-tier creative, developer, or consultant? 
                Work with the world's most innovative brands on high-impact projects.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Remote-First Culture',
                  'Global Compensation',
                  'Enterprise Projects',
                  'Career Growth Paths'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle className="text-green-500 w-4 h-4" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <a href="#contact" className="btn-primary">Apply to Network</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

