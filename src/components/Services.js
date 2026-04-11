'use client';
import { motion } from 'framer-motion';
import { Code2, Users, Cloud, Rocket, BarChart, Shield } from 'lucide-react';

const services = [
  {
    title: 'IT Consulting',
    desc: 'Strategic technology roadmaps to align IT with your business goals.',
    icon: <BarChart />,
    color: 'from-blue-500/20'
  },
  {
    title: 'Staffing Solutions',
    desc: 'Connecting you with the top 1% of tech talent globally.',
    icon: <Users />,
    color: 'from-purple-500/20'
  },
  {
    title: 'Cloud Transformation',
    desc: 'Seamless migration and optimization for AWS, Azure, and GCP.',
    icon: <Cloud />,
    color: 'from-cyan-500/20'
  },
  {
    title: 'Software Development',
    desc: 'Custom enterprise applications built with modern stacks.',
    icon: <Code2 />,
    color: 'from-red-500/20'
  },
  {
    title: 'Cyber Security',
    desc: 'Robust protection for your digital assets and infrastructure.',
    icon: <Shield />,
    color: 'from-green-500/20'
  },
  {
    title: 'Digital Innovation',
    desc: 'Driving growth through AI, IoT, and Next-Gen technologies.',
    icon: <Rocket />,
    color: 'from-orange-500/20'
  }
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[#080808]">
      <div className="container">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Solutions We <span className="gradient-text">Deliver</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive services tailored to the unique needs of scaling enterprises 
            and modern startups.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-8 glass bg-gradient-to-br ${s.color} to-transparent border-white/5 hover:border-white/20 transition-all duration-500 group`}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600/20 transition-transform">
                {s.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white">{s.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
