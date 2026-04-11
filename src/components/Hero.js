'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Zap } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-blue-600/5 z-10"></div>
        <Image 
          src="/images/hero.png" 
          alt="Tech Consulting Hero" 
          fill 
          style={{ objectFit: 'cover', opacity: 0.15 }}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202] via-[#020202]/60 to-[#020202] z-20"></div>
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass-heavy text-sm font-bold tracking-widest uppercase text-blue-400"
            >
              <Globe size={18} className="animate-spin-slow" />
              <span>Global IT Consulting Excellence</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-extrabold tracking-tighter"
            >
              Elevate Your <br/>
              <span className="gradient-text">Enterprise</span> <br/>
              with SR Tech.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-slate-400 max-w-xl leading-relaxed"
            >
              We bridge the gap between complex technology and business success 
              through strategic consulting and elite staffing solutions.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap items-center gap-6"
            >
              <a href="#services" className="btn-primary">
                Explore Solutions <ArrowRight />
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <Zap className="text-yellow-500" />
                <span className="font-semibold">500+ Experts Managed</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="hidden lg:block relative"
          >
            <div className="absolute inset-0 bg-blue-600/20 blur-[120px] rounded-full animate-pulse"></div>
            <div className="relative glass p-4 rounded-[40px] border-white/10 shadow-3xl">
              <div className="rounded-[30px] overflow-hidden aspect-[4/5] relative">
                <Image 
                  src="/images/hero.png" 
                  alt="Tech Innovation" 
                  fill 
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

