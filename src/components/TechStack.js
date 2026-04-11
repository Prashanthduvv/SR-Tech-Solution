'use client';
import { motion } from 'framer-motion';

const technologies = [
  { name: 'React', color: 'text-blue-400' },
  { name: 'Next.js', color: 'text-white' },
  { name: 'Node.js', color: 'text-green-500' },
  { name: 'AWS', color: 'text-orange-400' },
  { name: 'Azure', color: 'text-blue-500' },
  { name: 'Docker', color: 'text-blue-300' },
  { name: 'Kubernetes', color: 'text-blue-600' },
  { name: 'Python', color: 'text-yellow-400' },
  { name: 'TypeScript', color: 'text-blue-400' },
  { name: 'GraphQL', color: 'text-pink-500' },
  { name: 'Tailwind CSS', color: 'text-teal-400' },
  { name: 'MongoDB', color: 'text-green-400' },
];

export default function TechStack() {
  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden border-y border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-blue-500/20 blur-[120px] rounded-full"></div>
      </div>
      
      <div className="container relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold">Powered by <span className="gradient-text">Modern Tech</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We leverage industry-leading frameworks and cloud infrastructure to build scalable, future-proof solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 100 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="glass p-6 flex items-center justify-center text-center cursor-default bg-gradient-to-b from-white/5 to-transparent hover:border-white/20 transition-all shadow-lg"
            >
              <span className={`font-semibold text-lg tracking-wide ${tech.color}`}>{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
