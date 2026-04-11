'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 origin-left z-[60]"
        style={{ scaleX }}
      />
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}
      >
      <div className="container">
        <div className={`glass px-8 flex justify-between items-center transition-all duration-300 ${scrolled ? 'py-3' : 'py-4'} bg-opacity-40 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl`}>
          <Link href="/" className="text-2xl font-bold flex items-center gap-2 z-50">
            <span className="gradient-text">SR</span>
            <span className="text-white">Tech Solutions</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="#services" className="hover:text-blue-400 transition-colors">Services</Link>
            <Link href="#staffing" className="hover:text-blue-400 transition-colors">Staffing</Link>
            <Link href="#about" className="hover:text-blue-400 transition-colors">About Us</Link>
            <Link href="#contact" className="btn-primary py-2 px-6 shadow-lg shadow-blue-500/20">Contact Us</Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 p-4 md:hidden"
          >
            <div className="glass rounded-2xl p-6 flex flex-col gap-4 bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/10 shadow-2xl">
              <Link href="#services" onClick={() => setIsOpen(false)} className="text-lg font-medium p-2 hover:bg-white/5 rounded-lg transition-colors">Services</Link>
              <Link href="#staffing" onClick={() => setIsOpen(false)} className="text-lg font-medium p-2 hover:bg-white/5 rounded-lg transition-colors">Staffing</Link>
              <Link href="#about" onClick={() => setIsOpen(false)} className="text-lg font-medium p-2 hover:bg-white/5 rounded-lg transition-colors">About Us</Link>
              <Link href="#contact" onClick={() => setIsOpen(false)} className="btn-primary py-3 px-6 mt-4 w-full justify-center">Contact Us</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.nav>
    </>
  );
}
