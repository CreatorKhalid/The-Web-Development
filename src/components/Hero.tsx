'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Globe } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.15),transparent_70%)]" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-circuit-board-14115-large.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-widest uppercase border border-emerald-500/30 rounded-full bg-emerald-500/5 text-emerald-400">
            Premium Digital Experiences
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-8 leading-[0.9] tracking-tighter">
            THE WEB <br />
            <span className="text-emerald-500">DEVELOPMENT</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed">
            We transform vision into high-performance digital reality. 
            Crafting award-winning websites that grow businesses.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <button 
              onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 py-4 bg-emerald-500 text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start a Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white/5 transition-all"
            >
              Our Services
            </button>
          </div>

          {/* Floating Badges - Moved into flow to prevent overlap */}
          <div className="flex items-center justify-center gap-6 md:gap-12 opacity-80 z-30 transition-all duration-500">
            <div className="flex items-center gap-2 text-xs md:text-sm font-medium whitespace-nowrap">
              <Zap className="w-4 h-4 text-emerald-500" /> Ultra Fast
            </div>
            <div className="flex items-center gap-2 text-xs md:text-sm font-medium whitespace-nowrap">
              <Shield className="w-4 h-4 text-emerald-500" /> Secure
            </div>
            <div className="flex items-center gap-2 text-xs md:text-sm font-medium whitespace-nowrap">
              <Globe className="w-4 h-4 text-emerald-500" /> Scalable
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
