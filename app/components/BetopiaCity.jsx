'use client';

import { Globe, Users } from 'lucide-react';

export default function BetopiaCity() {
  return (
    <section className="relative h-[85vh] md:h-[65vh] min-h-[800px] py-10 flex items-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/betopiacity.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark Overlay with Gradient */}
        <div className="absolute inset-0 bg-slate-950/60 z-10"></div>
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-950/40 to-transparent z-10"></div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-6 lg:px-12 relative z-20 text-white">
        <div className="max-w-4xl">
          {/* Subtitle */}
          <div className="overflow-hidden mb-6">
            <p className="text-[#FFB800] text-sm font-bold tracking-[0.4em] uppercase animate-slide-in-left">
              FUTURE-READY METROPOLIS
            </p>
          </div>

          {/* Main Title */}
          <div className="overflow-hidden mb-2">
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] animate-slide-in-left [animation-delay:200ms]">
              Betopia City
            </h2>
          </div>

          {/* Description */}
          <div className="animate-fade-in [animation-delay:400ms]">
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-2 font-light">
              A hub of innovation and entrepreneurship designed to provide
              sustainable jobs, inspire young leaders, and create equal opportunities
              for the digital generation.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 border-t border-white/10 pt-8 animate-fade-in [animation-delay:600ms]">
            <div className="space-y-2 group">
              <div className="flex items-center gap-4 text-[#FFB800] transition-transform duration-300">
                <Globe className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-white group-hover:text-[#FFB800] transition-colors">
                Smart Infrastructure
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs font-light">
                Decentralized networks and cloud-driven utilities for a resilient future.
              </p>
            </div>

            <div className="space-y-2 group">
              <div className="flex items-center gap-4 text-[#FFB800] transition-transform duration-300">
                <Users className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-white group-hover:text-[#FFB800] transition-colors">
                Talent Incubator
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs font-light">
                Specialized zones for women's leadership and youth mentorship.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient for smooth transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-slate-950 to-transparent z-10"></div>
    </section>
  );
}
