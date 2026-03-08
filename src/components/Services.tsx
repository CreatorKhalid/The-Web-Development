'use client';

import { motion } from 'framer-motion';
import { Rocket, Server, Zap, Globe, Layout, Code2, CheckCircle2 } from 'lucide-react';

const services = [
  {
    id: 'landing-page',
    title: 'Basic Landing Page',
    description: 'A high-performance, single-page experience designed for maximum conversion and speed.',
    icon: Rocket,
    features: [
      'Ultra-fast load times',
      'Modern, responsive UI',
      'SEO optimized structure',
      'Ideal for small businesses',
      'Mobile-first design'
    ],
    color: 'emerald'
  },
  {
    id: 'full-backend',
    title: 'Website With Backend',
    description: 'A complete digital ecosystem with robust server-side logic and custom automation.',
    icon: Server,
    features: [
      'Full website architecture',
      'Custom backend functionality',
      'Secure enquiry system',
      'Email automation (Resend API)',
      'Scalable infrastructure'
    ],
    color: 'blue'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-24">
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">
            OUR <span className="text-emerald-500">SERVICES</span>
          </h2>
          <p className="text-xl text-zinc-400 leading-relaxed">
            We don't just build websites; we build digital growth engines. 
            Choose the path that fits your business goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group relative glass-card p-12 hover:border-emerald-500/30 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <service.icon className="w-32 h-32" />
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8 border border-emerald-500/20">
                  <service.icon className="w-8 h-8 text-emerald-500" />
                </div>

                <h3 className="text-3xl font-display font-bold mb-6">{service.title}</h3>
                <p className="text-zinc-400 mb-10 text-lg leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-4 mb-12">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-zinc-300">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-4 border border-white/10 rounded-xl font-bold hover:bg-white/5 hover:border-emerald-500/30 transition-all"
                >
                  Request a Quote
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
