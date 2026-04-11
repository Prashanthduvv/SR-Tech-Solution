'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      <motion.div
        animate={{
          x: mousePosition.x - 400,
          y: mousePosition.y - 400,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 2 }}
        className="absolute w-[800px] h-[800px] rounded-full bg-blue-600/5 blur-[120px]"
      />
      <motion.div
        animate={{
          x: window.innerWidth - mousePosition.x - 300,
          y: window.innerHeight - mousePosition.y - 300,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 3 }}
        className="absolute w-[600px] h-[600px] rounded-full bg-purple-600/5 blur-[120px]"
      />
    </div>
  );
}
