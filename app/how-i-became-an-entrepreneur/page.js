'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Rocket, 
  Target, 
  TrendingUp, 
  Globe, 
  Users, 
  Zap,
  Briefcase,
  Award,
  ArrowRight,
  Clock,
  ShieldCheck,
  Lightbulb,
  Building,
  Quote,
  CheckCircle2
} from 'lucide-react';

/* ------------------- DATA DEFINITION ------------------- */
const JOURNEY_DATA = {
  hero: {
    badge: "The Origin Story",
    title_start: "How I Became an",
    title_highlight: "Entrepreneur",
    description: "Points of failure were my stepping stones. Rejections were my lessons. This is the story of how a freelancer’s dream evolved into a global ecosystem."
  },
  milestones: [
    {
      year: "2013",
      title: "The Beginning of the Struggle",
      subtitle: "Freelancing & Resilience",
      content: "My journey began on global platforms like oDesk and Elance. It was far from a smooth ride. I faced repeated challenges—account suspensions, financial uncertainty, and the immense pressure of starting from scratch. But I learned that failure is not the opposite of success; it’s part of success.",
      icon: Clock,
      color: "blue",
      quote: "Patience is power."
    },
    {
      year: "2014",
      title: "The Pivot: Bdcalling IT",
      subtitle: "From Individual to Institution",
      content: "I realized that to make a real impact, I needed to build a system, not just a career. I founded Bdcalling IT Ltd. with a vision to create opportunities for others. This marked the transition from a freelancer to a founder, laying the first brick of what would become a global empire.",
      icon: Rocket,
      color: "purple",
      quote: "Dream big, start small."
    },
    {
      year: "Growth",
      title: "Building the Ecosystem",
      subtitle: "Diversification & Expansion",
      content: "Success brought responsibility. We didn't stop at IT. We expanded into Software, Cloud Services, Fintech, Energy, and Education. Bdcalling IT Ltd. grew to deliver over 50,000 projects across 47 countries, fueling the creation of Betopia Group.",
      icon: TrendingUp,
      color: "pink",
      quote: "Innovation creates value."
    },
    {
      year: "Today",
      title: "Betopia Group",
      subtitle: "A Global Conglomerate",
      content: "Today, Betopia Group stands as a testament to perseverance. With 19+ specialized ventures and over 4,000 professionals worldwide, we are not just running businesses; we are building a legacy that transcends borders and empowers the next generation.",
      icon: Globe,
      color: "emerald",
      quote: "The future belongs to the bold."
    }
  ],
  stats: [
    { label: "Global Ventures", value: "19+", icon: Building, color: "text-blue-400" },
    { label: "Professionals", value: "4000+", icon: Users, color: "text-purple-400" },
    { label: "Projects Delivered", value: "50k+", icon: CheckCircle2, color: "text-emerald-400" },
    { label: "Countries Served", value: "47+", icon: Globe, color: "text-amber-400" },
  ]
};

export default function EntrepreneurPage() {
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Abstract Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.1),transparent_70%)]"></div>
          
          {/* Animated Orbs */}
          <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow delay-1000"></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-emerald-300 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-md mb-8 animate-fade-in hover:bg-white/10 transition-colors cursor-default">
             <Lightbulb className="w-4 h-4" />
             <span>{JOURNEY_DATA.hero.badge}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] animate-fade-in delay-100 drop-shadow-2xl">
            {JOURNEY_DATA.hero.title_start} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">
               {JOURNEY_DATA.hero.title_highlight}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in delay-200">
             {JOURNEY_DATA.hero.description}
          </p>
        </div>
      </section>

      {/* ------------------- STATS BANNER ------------------- */}
      <section className="py-10 border-y border-white/5 bg-white/[0.02] relative z-20">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
               {JOURNEY_DATA.stats.map((stat, i) => (
                  <div key={i} className="flex flex-col items-center justify-center text-center group">
                     <div className={`p-3 rounded-xl bg-white/5 mb-3 group-hover:scale-110 transition-transform duration-300 ring-1 ring-white/10 ${stat.color.replace('text', 'ring')}/20`}>
                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                     </div>
                     <span className="text-3xl font-bold text-white mb-1">{stat.value}</span>
                     <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{stat.label}</span>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* ------------------- TIMELINE JOURNEY ------------------- */}
      <section className="py-32 relative">
         <div className="container mx-auto px-4 max-w-5xl">
            <div className="space-y-24 relative">
               
               {/* Central connector line */}
               <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-blue-500 to-purple-500 opacity-20 hidden md:block"></div>

               {JOURNEY_DATA.milestones.map((item, i) => (
                  <div key={i} className={`relative flex flex-col md:flex-row gap-8 md:gap-20 items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''} group`}>
                     
                     {/* Timeline Node */}
                     <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#050511] border-4 border-[#050511] ring-2 ring-white/20 z-10 hidden md:flex items-center justify-center">
                        <div className={`w-3 h-3 rounded-full bg-gradient-to-r from-${item.color}-500 to-${item.color}-400 group-hover:scale-125 transition-transform duration-500 shadow-[0_0_10px_rgba(var(--${item.color}-500),0.5)]`}></div>
                     </div>

                     {/* Content Card */}
                     <div className="flex-1 w-full md:w-auto">
                        <div className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all duration-500 group-hover:-translate-y-2 overflow-hidden">
                           {/* Glow Effect */}
                           <div className={`absolute top-0 right-0 w-32 h-32 bg-${item.color}-500/10 rounded-bl-full blur-2xl -mr-10 -mt-10 transition-opacity opacity-50 group-hover:opacity-100`}></div>
                           
                           <div className="relative z-10">
                              <div className="flex items-center justify-between mb-6">
                                 <h3 className={`text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-${item.color}-400 to-${item.color}-200 opacity-80`}>
                                    {item.year}
                                 </h3>
                                 <div className={`p-3 rounded-full bg-${item.color}-500/10 border border-${item.color}-500/20`}>
                                    <item.icon className={`w-5 h-5 text-${item.color}-400`} />
                                 </div>
                              </div>
                              
                              <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                              <p className={`text-sm font-bold uppercase tracking-wider text-${item.color}-400/80 mb-4`}>{item.subtitle}</p>
                              <p className="text-slate-400 leading-relaxed mb-6 border-l-2 border-white/5 pl-4">
                                 {item.content}
                              </p>

                              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                                 <Quote className={`w-4 h-4 text-${item.color}-500/50`} />
                                 <span className="text-sm italic text-slate-500">"{item.quote}"</span>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Spacer for alternating layout */}
                     <div className="flex-1 hidden md:block"></div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* ------------------- CTA ------------------- */}
      <section className="py-32 relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-[#050511]"></div>
         <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
               "Success is never a solo journey. <br />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Let's build the future together.</span>"
            </h2>
            <div className="flex justify-center gap-6">
               <button className="px-8 py-4 rounded-full bg-white text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300 shadow-xl shadow-white/10 flex items-center gap-2 group">
                  My Purpose <Target className="w-4 h-4 group-hover:rotate-12 transition-transform" />
               </button>
            </div>
         </div>
      </section>

    </main>
  );
}
