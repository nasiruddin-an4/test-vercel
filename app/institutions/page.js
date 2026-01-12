'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Code2, 
  Cpu, 
  Globe, 
  Zap, 
  Truck, 
  GraduationCap, 
  Building2, 
  Layers,
  Monitor,
  Cloud,
  Palette,
  ExternalLink,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

/* ------------------- DATA DEFINITION ------------------- */
const INSTITUTIONS_DATA = {
  hero: {
    badge: "The Betopia Ecosystem",
    title_start: "Our Thriving",
    title_highlight: "Institutions",
    description: "A powerful network of specialized ventures delivering world-class excellence across Digital Solutions, Education, Energy, and Global Commerce."
  },
  categories: [
    {
      id: "digital",
      title: "Digital Solutions",
      description: "Driving global transformation through cutting-edge software, AI, and creative technologies.",
      icon: Monitor,
      gradient: "from-blue-500 via-indigo-500 to-cyan-500",
      bgGlow: "rgba(59, 130, 246, 0.15)",
      companies: [
        {
          name: "Bdcalling IT Ltd",
          desc: "Premier IT Service Provider delivering end-to-end digital solutions globally.",
          icon: Globe,
          url: "https://bdcalling.com" // Add your website URL here
        },
        {
          name: "Softvence",
          desc: "Custom Software Development crafting enterprise-grade applications.",
          icon: Code2,
          url: "https://softvence.com" // Add your website URL here
        },
        {
          name: "Sparktech",
          desc: "Innovative Tech Solutions pioneering IoT and hardware innovations.",
          icon: Cpu,
          url: "https://sparktech.com" // Add your website URL here
        },
        {
          name: "SM Technology",
          desc: "System Integration experts ensuring seamless network infrastructure.",
          icon: Layers,
          url: "https://smtechnology.com" // Add your website URL here
        },
        {
          name: "JVAI",
          desc: "Artificial Intelligence Lab pushing boundaries in ML and AI research.",
          icon: Sparkles,
          url: "https://jvai.com" // Add your website URL here
        },
        {
          name: "ZenexCloud",
          desc: "Cloud Infrastructure providing scalable hosting and DevOps solutions.",
          icon: Cloud,
          url: "https://zenexcloud.com" // Add your website URL here
        },
        {
          name: "Backbencher Studio",
          desc: "Creative Design Agency crafting stunning visual experiences.",
          icon: Palette,
          url: "https://backbencherstudio.com" // Add your website URL here
        },
        {
          name: "ScaleUp",
          desc: "Business Growth Solutions accelerating startups and enterprises.",
          icon: TrendingUpIcon, 
          url: "https://scaleup.com" // Add your website URL here
        }
      ]
    },
    {
      id: "education",
      title: "Education & Training",
      description: "Empowering the future workforce with specialized skills, certifications, and knowledge.",
      icon: GraduationCap,
      gradient: "from-purple-500 via-violet-500 to-fuchsia-500",
      bgGlow: "rgba(168, 85, 247, 0.15)",
      companies: [
        {
          name: "Bdcalling Academy",
          desc: "Professional IT Training Institute offering world-class certifications and career development programs.",
          icon: GraduationCap,
          url: "https://bdcallingacademy.com" // Add your website URL here
        }
      ]
    },
    {
      id: "power",
      title: "Power & Energy",
      description: "Building sustainable energy infrastructure for a brighter, greener tomorrow.",
      icon: Zap,
      gradient: "from-amber-400 via-yellow-500 to-orange-500",
      bgGlow: "rgba(245, 158, 11, 0.15)",
      companies: [
        {
          name: "Betopia PulseGrid Ltd",
          desc: "Renewable Energy Solutions providing sustainable power infrastructure and grid operations.",
          icon: Zap,
          url: "https://betopiapulsegrid.com" // Add your website URL here
        }
      ]
    },
    {
      id: "supply_chain",
      title: "Supply Chain & Enterprise",
      description: "Streamlining global trade, logistics, and corporate management with excellence.",
      icon: Truck,
      gradient: "from-emerald-400 via-green-500 to-teal-500",
      bgGlow: "rgba(16, 185, 129, 0.15)",
      companies: [
        {
          name: "Betopia Limited",
          desc: "Global Conglomerate HQ managing investments and strategic partnerships worldwide.",
          icon: Building2,
          url: "https://betopia.com" // Add your website URL here
        },
        {
          name: "Bdcalling Enterprise",
          desc: "Global Trade & Logistics ensuring seamless supply chain and sourcing solutions.",
          icon: Truck,
          url: "https://bdcallingenterprise.com" // Add your website URL here
        }
      ]
    }
  ]
};

// Helper component for dynamic icons
function TrendingUpIcon(props) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

// Institution Card Component
function InstitutionCard({ company, gradient }) {
  return (
    <a 
      href={company.url} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group relative block"
    >
      {/* Card Container */}
      <div className="relative h-full bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-6 overflow-hidden transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-white/5 hover:-translate-y-2">
        
        {/* Animated Gradient Border on Hover */}
        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl`}></div>
        <div className="absolute inset-[1px] rounded-3xl bg-[#0a0e27] -z-10"></div>
        
        {/* Top Glow Effect */}
        <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-20 transition-all duration-700 rounded-full blur-3xl`}></div>
        
        {/* Content */}
        <div className="relative z-10">
          {/* Icon & External Link */}
          <div className="flex items-start justify-between mb-5">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} p-[1px] group-hover:scale-110 transition-transform duration-500`}>
              <div className="w-full h-full rounded-2xl bg-[#0a0e27] flex items-center justify-center">
                <company.icon className="w-7 h-7 text-white" />
              </div>
            </div>
            <div className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-gradient-to-r ${gradient}`}>
              <ExternalLink className="w-4 h-4 text-white" />
            </div>
          </div>
          
          {/* Name */}
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
            {company.name}
          </h3>
          
          {/* Description */}
          <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-2 group-hover:text-slate-300 transition-colors duration-300">
            {company.desc}
          </p>
          
          {/* Visit Website Hint */}
          <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-2 text-sm text-slate-500 group-hover:text-white transition-colors duration-300">
            <span>Visit Website</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </a>
  );
}

export default function InstitutionsPage() {
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-24 pb-12">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>

        {/* Floating Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-white/10 backdrop-blur-xl mb-10 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 animate-pulse"></div>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 text-xs font-bold tracking-[0.2em] uppercase">
              {INSTITUTIONS_DATA.hero.badge}
            </span>
            <Building2 className="w-4 h-4 text-purple-400" />
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] animate-fade-in">
            <span className="inline-block">{INSTITUTIONS_DATA.hero.title_start}</span>
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 drop-shadow-[0_0_50px_rgba(139,92,246,0.5)]">
               {INSTITUTIONS_DATA.hero.title_highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in mb-10">
             {INSTITUTIONS_DATA.hero.description}
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 animate-fade-in">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">12+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider mt-1">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">4</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider mt-1">Industries</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">1000+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider mt-1">Employees</div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- MAIN CONTENT ------------------- */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 max-w-7xl space-y-32">
          
          {INSTITUTIONS_DATA.categories.map((category, i) => (
            <div key={category.id} className="scroll-mt-32 relative" id={category.id}>
              
              {/* Section Glow */}
              <div 
                className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full blur-[100px] opacity-30 pointer-events-none"
                style={{ background: category.bgGlow }}
              ></div>
              
              {/* Category Header */}
              <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-white/10">
                <div className="flex items-start gap-4">
                  {/* Icon with Gradient */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} p-[1px] flex-shrink-0`}>
                    <div className="w-full h-full rounded-2xl bg-[#0a0e27] flex items-center justify-center">
                      <category.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <div>
                    <h2 className={`text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r ${category.gradient} mb-2`}>
                      {category.title}
                    </h2>
                    <p className="text-slate-400 max-w-2xl text-lg">{category.description}</p>
                  </div>
                </div>
                
                {/* Ventures Count Badge */}
                <div className={`px-5 py-2.5 rounded-full bg-gradient-to-r ${category.gradient} p-[1px] flex-shrink-0`}>
                  <div className="px-4 py-1.5 rounded-full bg-[#0a0e27] text-white font-bold text-sm uppercase tracking-wider">
                    {category.companies.length} {category.companies.length === 1 ? 'Venture' : 'Ventures'}
                  </div>
                </div>
              </div>

              {/* Companies Grid */}
              <div className={`grid gap-6 ${category.companies.length === 1 ? 'grid-cols-1 max-w-md' : category.companies.length === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-3xl' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'}`}>
                {category.companies.map((company, c) => (
                  <InstitutionCard 
                    key={c} 
                    company={company} 
                    gradient={category.gradient}
                  />
                ))}
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ------------------- CTA SECTION ------------------- */}
      <section className="py-32 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <div className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-[2px] mb-8">
            <div className="w-full h-full rounded-full bg-[#050511] flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">Ecosystem</span>
          </h2>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Connect with any of our institutions to explore partnership opportunities, career paths, or our comprehensive services.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="group relative px-10 py-5 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold uppercase tracking-wider overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105">
              <span className="relative z-10 flex items-center gap-2">
                Contact Support
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </span>
            </button>
            
            <button className="px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-bold uppercase tracking-wider hover:bg-white/10 hover:border-white/20 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </main>
  );
}
