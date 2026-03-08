'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { Code2, Layout, Rocket, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from '@/src/components/Navbar';
import Hero from '@/src/components/Hero';
import Services from '@/src/components/Services';
import EnquiryForm from '@/src/components/EnquiryForm';
import Footer from '@/src/components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: storyRef.current,
        start: "top top",
        end: "+=400%",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      }
    });

    // Step 1: Pixel appears and zooms
    tl.fromTo(".pixel", 
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1 }
    )
    .to(".pixel", { scale: 50, opacity: 0, duration: 2 })

    // Step 2: Code appears
    .fromTo(".code-block",
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    )
    .to(".code-block", { scale: 0.8, opacity: 0, duration: 1 })

    // Step 3: Wireframes
    .fromTo(".wireframe",
      { scale: 1.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1 }
    )
    .to(".wireframe", { x: -100, opacity: 0, duration: 1 })

    // Step 4: Real Website
    .fromTo(".website-preview",
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 1 }
    )
    .to(".website-preview", { scale: 1.5, opacity: 0, duration: 1 })

    // Step 5: Business Growth
    .fromTo(".growth-stats",
      { scale: 0.5, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1 }
    );
  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="relative">
      <Navbar />
      
      <Hero />

      {/* Scroll Story Section */}
      <section ref={storyRef} className="h-screen w-full flex items-center justify-center overflow-hidden bg-black relative">
        <div className="absolute inset-0 cinematic-gradient pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 flex items-center justify-center">
          
          {/* Pixel */}
          <div className="pixel w-4 h-4 bg-emerald-500 absolute" />

          {/* Code Block */}
          <div className="code-block absolute text-center max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-display mb-6">Everything starts with <span className="text-emerald-500">Code</span></h2>
            <div className="bg-zinc-900/80 p-6 rounded-xl border border-white/10 font-mono text-left text-sm md:text-base text-emerald-400/80">
              <p className="mb-2">const buildExperience = () =&gt; &#123;</p>
              <p className="ml-4 mb-2">return new DigitalMasterpiece(&#123;</p>
              <p className="ml-8 mb-2">quality: "uncompromising",</p>
              <p className="ml-8 mb-2">performance: "ultra-fast",</p>
              <p className="ml-8 mb-2">design: "award-winning"</p>
              <p className="ml-4 mb-2">&#125;);</p>
              <p>&#125;;</p>
            </div>
          </div>

          {/* Wireframe */}
          <div className="wireframe absolute w-full max-w-2xl px-4">
            <h2 className="text-2xl md:text-4xl font-display mb-4 text-center">Structured for <span className="text-emerald-500">Clarity</span></h2>
            <div className="grid grid-cols-12 gap-2 h-[180px] md:h-[250px]">
              <div className="col-span-8 border-2 border-dashed border-white/20 rounded-lg flex items-center justify-center">
                <Layout className="w-8 h-8 text-white/20" />
              </div>
              <div className="col-span-4 space-y-2">
                <div className="h-1/3 border-2 border-dashed border-white/20 rounded-lg" />
                <div className="h-2/3 border-2 border-dashed border-white/20 rounded-lg" />
              </div>
            </div>
          </div>

          {/* Website Preview */}
          <div className="website-preview absolute w-full max-w-3xl px-4">
            <h2 className="text-2xl md:text-4xl font-display mb-4 text-center">Crafted for <span className="text-emerald-500">Impact</span></h2>
            <div className="relative aspect-video max-h-[220px] md:max-h-[320px] mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
                alt="Website Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </div>

          {/* Growth Stats */}
          <div className="growth-stats absolute text-center w-full max-w-4xl px-4">
            <h2 className="text-3xl md:text-5xl font-display mb-6">Built for <span className="text-emerald-500">Growth</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
              <div className="glass-card p-4 md:p-8">
                <div className="text-3xl md:text-4xl font-display text-emerald-500 mb-1 md:mb-2">99%</div>
                <div className="text-xs md:text-sm text-zinc-400">Performance Score</div>
              </div>
              <div className="glass-card p-4 md:p-8">
                <div className="text-3xl md:text-4xl font-display text-emerald-500 mb-1 md:mb-2">2x</div>
                <div className="text-xs md:text-sm text-zinc-400">Conversion Rate</div>
              </div>
              <div className="glass-card p-4 md:p-8">
                <div className="text-3xl md:text-4xl font-display text-emerald-500 mb-1 md:mb-2">&lt;1s</div>
                <div className="text-xs md:text-sm text-zinc-400">Load Time</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Services />
      <EnquiryForm />
      <Footer />
    </main>
  );
}
