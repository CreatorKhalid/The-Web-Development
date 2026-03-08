'use client';

import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Vanguard Digital',
    category: 'Fintech Platform',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070',
    link: '#'
  },
  {
    id: 2,
    title: 'Aura Wellness',
    category: 'E-commerce Experience',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071',
    link: '#'
  },
  {
    id: 3,
    title: 'Nexus Architecture',
    category: 'Portfolio Showcase',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070',
    link: '#'
  },
  {
    id: 4,
    title: 'Solaris Energy',
    category: 'Corporate Landing Page',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069',
    link: '#'
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
              SELECTED <span className="text-emerald-500">WORKS</span>
            </h2>
            <p className="text-xl text-zinc-400 leading-relaxed">
              A showcase of our commitment to excellence and digital innovation. 
              Each project is a unique story of transformation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative aspect-[16/10] rounded-3xl overflow-hidden cursor-pointer"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-12 flex flex-col justify-end">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-emerald-500 text-sm font-bold tracking-widest uppercase mb-4 block">
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">{project.title}</h3>
                  <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <span className="px-6 py-2 bg-white text-black rounded-full font-bold text-sm flex items-center gap-2">
                      View Project <ExternalLink className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
