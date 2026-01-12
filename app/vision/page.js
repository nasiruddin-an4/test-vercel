'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Lightbulb, 
  Globe, 
  Target, 
  Compass, 
  Zap, 
  Users, 
  Building,
  ArrowRight,
  TrendingUp,
  Cpu,
  Layers,
  Rocket
} from 'lucide-react';

/* ------------------- DATA DEFINITION ------------------- */
const VISION_DATA = {
  hero: {
    badge: "Future Blueprint",
    title_prefix: "A Vision for",
    title_highlight: "Global Impact",
    description: "Building a legacy that transcends borders. Empowering the next generation of leaders through technology, innovation, and unwavering resilience."
  },
  mission: {
    icon: Target,
    quote_start: "To empower people and organizations to reach their",
    quote_highlight: "highest potential",
    quote_end: "."
  },
  pillars: {
    title: "Strategic Pillars",
    description: "Our roadmap to success is built upon four fundamental pillars that guide every decision and venture at Betopia Group.",
    items: [
      {
         icon: Globe,
         title: "Global Connectivity",
         desc: "Expanding our footprint across 5 continents, fostering cross-border collaboration and cultural exchange.",
         color: "blue",
         gradient: "from-blue-500/20 to-indigo-500/20",
         border: "group-hover:border-blue-500/50"
      },
      {
         icon: Zap,
         title: "Tech Innovation",
         desc: "Leveraging AI, Cloud, and Blockchain to solve complex problems and modernize traditional industries.",
         color: "yellow",
         gradient: "from-yellow-500/20 to-orange-500/20",
         border: "group-hover:border-yellow-500/50"
      },
      {
         icon: Users,
         title: "Human Capital",
         desc: "Creating thousands of jobs and investing in continuous education to build tomorrow's workforce.",
         color: "emerald",
         gradient: "from-emerald-500/20 to-teal-500/20",
         border: "group-hover:border-emerald-500/50"
      },
      {
         icon: TrendingUp,
         title: "Sustainable Growth",
         desc: "Building resilient business models that prioritize long-term value over short-term gains.",
         color: "purple",
         gradient: "from-purple-500/20 to-pink-500/20",
         border: "group-hover:border-purple-500/50"
      }
    ]
  },
  flagship: {
    badge: "Flagship Project",
    title_start: "Betopia",
    title_end: "City",
    subtitle: "A future-ready Smart City designed to foster innovation, entrepreneurship, and sustainable living.",
    features: [
      "A hub for global tech startups and research centers.",
      "Sustainable energy and green infrastructure.",
      "Advanced educational institutions and training academies.",
      "A complete ecosystem for digital nomads and creators."
    ]
  },
  closing: {
    text_start: "We are not just building companies; we are building a",
    text_highlight: "future",
    text_end: "where every individual has the tools, opportunity, and belief to change the world.",
    author_name: "Muhammad Monir Hossain",
    author_role: "Founder & Visionary"
  }
};

/* ------------------- COMPONENT ------------------- */
export default function VisionPage() {
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Abstract Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.1),transparent_70%)]"></div>
          
          {/* Animated Orbs */}
          <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow delay-1000"></div>
          
          {/* Futuristic Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-md mb-8 animate-fade-in hover:bg-white/10 transition-colors cursor-default">
             <Compass className="w-4 h-4" />
             <span>{VISION_DATA.hero.badge}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] animate-fade-in delay-100 drop-shadow-2xl">
            {VISION_DATA.hero.title_prefix} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
               {VISION_DATA.hero.title_highlight}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in delay-200">
             {VISION_DATA.hero.description}
          </p>
        </div>

        {/* Floating 3D Elements */}
        {/* Left */}
        <div className="absolute top-1/3 left-[15%] hidden xl:block animate-float">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-blue-500/10 backdrop-blur-xl border border-white/10 flex items-center justify-center transform rotate-12 shadow-2xl shadow-indigo-500/20">
              <Globe className="w-10 h-10 text-indigo-400" />
            </div>
        </div>
        
        {/* Right */}
        <div className="absolute bottom-1/3 right-[15%] hidden xl:block animate-float-delayed">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-2xl shadow-purple-500/20">
              <Rocket className="w-10 h-10 text-purple-400" />
            </div>
        </div>
      </section>

      {/* ------------------- CORE MISSION ------------------- */}
      <section className="py-20 relative">
         <div className="container mx-auto px-4 max-w-5xl">
            <div className="relative group perspective-1000">
               {/* Glow effect behind */}
               <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[3rem] blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
               
               <div className="relative bg-[#0a0e27]/80 backdrop-blur-2xl rounded-[3rem] p-10 md:p-20 border border-white/10 shadow-2xl text-center overflow-hidden transition-transform duration-500 hover:scale-[1.02]">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 mb-10 border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
                     <Target className="w-8 h-8 text-white" />
                  </div>
                  
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-display italic">
                     "{VISION_DATA.mission.quote_start} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">{VISION_DATA.mission.quote_highlight}</span>{VISION_DATA.mission.quote_end}"
                  </h2>
               </div>
            </div>
         </div>
      </section>

      {/* ------------------- STRATEGIC PILLARS ------------------- */}
      <section className="py-32 bg-[#080c1f] relative">
         {/* Background Grid */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>
         
         <div className="container mx-auto px-4 relative z-10 max-w-7xl">
            <div className="text-center mb-20 space-y-4">
               <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{VISION_DATA.pillars.title}</h2>
               <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                  {VISION_DATA.pillars.description}
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {VISION_DATA.pillars.items.map((card, i) => (
                  <div key={i} className={`group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] ${card.border} transition-all duration-500 relative overflow-hidden backdrop-blur-sm hover:-translate-y-2`}>
                     {/* Hover Gradient */}
                     <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                     
                     <div className="relative z-10">
                        <div className={`w-14 h-14 rounded-2xl bg-${card.color}-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/5`}>
                           <card.icon className={`w-7 h-7 text-${card.color}-400`} />
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-4 group-hover:text-white transition-colors">{card.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                           {card.desc}
                        </p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* ------------------- THE BIG DREAM: BETOPIA CITY ------------------- */}
      <section className="py-32 relative overflow-hidden">
         {/* Parallax Background */}
         <div className="absolute inset-0 bg-[#050511]">
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay fixed-bg"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#050511] via-transparent to-[#050511]"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#050511] via-transparent to-[#050511]"></div>
         </div>

         <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-7xl">
            
            <div className="space-y-10">
               <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-bold uppercase tracking-widest animate-pulse-slow">
                  <Building className="w-3 h-3" /> {VISION_DATA.flagship.badge}
               </div>
               
               <h2 className="text-5xl md:text-7xl font-bold text-white leading-[0.9] tracking-tighter">
                  {VISION_DATA.flagship.title_start} <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">{VISION_DATA.flagship.title_end}</span>
               </h2>
               
               <p className="text-xl text-slate-300 leading-relaxed font-light border-l-2 border-indigo-500 pl-6">
                  {VISION_DATA.flagship.subtitle}
               </p>
               
               <div className="space-y-6">
                  {VISION_DATA.flagship.features.map((item, i) => (
                     <div key={i} className="flex items-center gap-4 group">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 transition-all duration-300">
                          <div className="w-2 h-2 bg-indigo-500 rounded-full group-hover:scale-150 transition-transform"></div>
                        </div>
                        <p className="text-slate-400 group-hover:text-white transition-colors text-lg">{item}</p>
                     </div>
                  ))}
               </div>

               <div className="pt-8">
                   <button className="group relative px-8 py-4 bg-white text-black font-bold text-sm tracking-widest uppercase rounded-full overflow-hidden hover:scale-105 transition-transform duration-300">
                      <span className="relative z-10 flex items-center gap-2">Explore The Concept <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                   </button>
               </div>
            </div>

            <div className="relative perspective-1000">
               {/* Advanced Card Effect */}
               <div className="relative aspect-square rounded-[3rem] bg-[#0a0e27] border border-white/10 shadow-2xl overflow-hidden group transform hover:rotate-y-12 transition-transform duration-700">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 mix-blend-normal opacity-50"></div>
                  
                  {/* Grid Animation */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom opacity-50 group-hover:opacity-80 transition-opacity duration-700"></div>
                  
                  {/* Glowing Center */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] animate-pulse-slow"></div>

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 space-y-6">
                      <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-lg group-hover:scale-110 transition-transform duration-500">
                        <Cpu className="w-10 h-10 text-cyan-400" />
                      </div>
                      
                      <div className="space-y-2">
                         <h3 className="text-3xl font-bold text-white">Innovation Hub</h3>
                         <p className="text-slate-400">Where ideas transform into reality.</p>
                      </div>

                      <div className="flex gap-2">
                        <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
                        <span className="text-xs text-cyan-400 uppercase tracking-widest font-bold">System Active</span>
                      </div>
                  </div>
               </div>
               
               {/* Background Elements */}
               <div className="absolute -inset-4 border border-indigo-500/30 rounded-[3.5rem] -z-10 animate-spin-slow-reverse opacity-50"></div>
               <div className="absolute -inset-8 border border-purple-500/20 rounded-[4rem] -z-20 animate-spin-slow opacity-30"></div>
            </div>

         </div>
      </section>

      {/* ------------------- CLOSING STATEMENT ------------------- */}
      <section className="py-32 text-center bg-gradient-to-b from-[#050511] to-[#0a0e27]">
         <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-light text-slate-300 mb-12 leading-tight">
               "{VISION_DATA.closing.text_start} <strong className="text-white font-black">{VISION_DATA.closing.text_highlight}</strong> {VISION_DATA.closing.text_end}"
            </h2>
            
            <div className="flex flex-col items-center gap-6 animate-fade-in-up">
               <div className="w-20 h-20 relative rounded-full overflow-hidden ring-4 ring-indigo-500/20 shadow-xl">
                 <Image 
                   src="https://i.postimg.cc/KvyL46bC/hero_Img.png" 
                   alt="Monir Hossain" 
                   fill 
                   className="object-cover"
                 />
               </div>
               <div className="space-y-1">
                  <h4 className="text-2xl font-bold text-white tracking-wide">{VISION_DATA.closing.author_name}</h4>
                  <p className="text-indigo-400 text-sm uppercase tracking-[0.2em] font-bold">{VISION_DATA.closing.author_role}</p>
               </div>
            </div>
         </div>
      </section>

    </main>
  );
}
