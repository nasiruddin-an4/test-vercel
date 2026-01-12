'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Trophy, 
  Medal, 
  Star, 
  Award, 
  Crown, 
  Globe, 
  Sparkles,
  Scroll,
  ArrowRight
} from 'lucide-react';

/* ------------------- DATA DEFINITION ------------------- */
const AWARDS_DATA = {
  hero: {
    badge: "Hall of Fame",
    title_start: "Recognizing",
    title_highlight: "Excellence",
    description: "A testament to our relentless pursuit of innovation, leadership, and global impact. Each accolade is a milestone in our journey of redefining possibilities."
  },
  stats: [
    { label: "Total Awards", value: "25+", icon: Trophy, color: "text-amber-400" },
    { label: "Global Recognitions", value: "12", icon: Globe, color: "text-blue-400" },
    { label: "Industry Firsts", value: "08", icon: Sparkles, color: "text-purple-400" },
    { label: "Years of Excellence", value: "11+", icon: Crown, color: "text-emerald-400" },
  ],
  featured: {
    title: "Entrepreneur of the Year",
    organization: "BASIS Outsourcing Award",
    year: "2024",
    description: "Awarded for outstanding contribution to the national IT export sector and creating sustainable employment for over 4,000 professionals.",
    image: "https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?q=80&w=2070&auto=format&fit=crop" 
  },
  categories: [
    {
      title: "International Recognition",
      items: [
        {
          title: "Global Business Icon",
          org: "Asia Pacific Business Forum",
          year: "2023",
          desc: "For bridging the gap between South Asian talent and global markets."
        },
        {
          title: "Tech Innovation Excellence",
          org: "World Tech Summit, Dubai",
          year: "2022",
          desc: "Recognized for pioneering AI-driven B2B solutions."
        }
      ]
    },
    {
      title: "National Leadership",
      items: [
        {
          title: "Best IT Exporter",
          org: "Ministry of Commerce",
          year: "2023",
          desc: "Acknowledging the highest volume of software export in the SME category."
        },
        {
          title: "Youth Icon Award",
          org: "National Youth Assembly",
          year: "2021",
          desc: "Inspiring the next generation of digital leaders."
        },
        {
          title: "Digital Bangladesh Award",
          org: "ICT Division",
          year: "2020",
          desc: "For significant contribution to the vision of a Digital Bangladesh."
        }
      ]
    }
  ]
};

export default function AwardsPage() {
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-amber-500/30 overflow-x-hidden">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Abstract Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.1),transparent_70%)]"></div>
          
          {/* Animated Orbs */}
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-amber-600/10 rounded-full blur-[100px] mix-blend-screen animate-pulse-slow"></div>
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-yellow-600/10 rounded-full blur-[100px] mix-blend-screen animate-pulse-slow delay-1000"></div>
          
          {/* Golden Dust */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-amber-300 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-md mb-8 animate-fade-in hover:bg-white/10 transition-colors cursor-default">
             <Trophy className="w-4 h-4" />
             <span>{AWARDS_DATA.hero.badge}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] animate-fade-in delay-100 drop-shadow-2xl">
            {AWARDS_DATA.hero.title_start} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400">
               {AWARDS_DATA.hero.title_highlight}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in delay-200">
             {AWARDS_DATA.hero.description}
          </p>
        </div>
      </section>

      {/* ------------------- STATS GRID ------------------- */}
      <section className="py-10 border-y border-white/5 bg-white/[0.02] relative z-20">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
               {AWARDS_DATA.stats.map((stat, i) => (
                  <div key={i} className="flex flex-col items-center justify-center text-center group">
                     <stat.icon className={`w-8 h-8 ${stat.color} mb-3 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg`} />
                     <span className="text-3xl font-bold text-white mb-1">{stat.value}</span>
                     <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{stat.label}</span>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* ------------------- FEATURED AWARD ------------------- */}
      <section className="py-24 relative">
         <div className="container mx-auto px-4 max-w-6xl">
            <div className="relative rounded-[3rem] overflow-hidden border border-white/10 bg-[#0a0e27] group">
               <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e27] via-[#0a0e27]/90 to-transparent z-10"></div>
               
               {/* Background Image */}
               <div className="absolute inset-0 z-0">
                  <Image 
                     src={AWARDS_DATA.featured.image} 
                     alt="Award Ceremony" 
                     fill 
                     className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
                  />
               </div>

               <div className="relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-12 p-10 md:p-20 items-center">
                  <div className="space-y-8">
                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
                        <Star className="w-3 h-3 fill-amber-400" /> Featured Recognition
                     </div>
                     
                     <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{AWARDS_DATA.featured.title}</h2>
                        <div className="text-xl text-amber-400 font-medium flex items-center gap-3">
                           <span>{AWARDS_DATA.featured.organization}</span>
                           <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                           <span>{AWARDS_DATA.featured.year}</span>
                        </div>
                     </div>
                     
                     <p className="text-lg text-slate-300 leading-relaxed">
                        {AWARDS_DATA.featured.description}
                     </p>

                     <div className="pt-4">
                        <button className="px-8 py-4 bg-white text-black font-bold uppercase text-sm tracking-widest rounded-full hover:bg-amber-400 transition-colors flex items-center gap-2">
                           View Details <ArrowRight className="w-4 h-4" />
                        </button>
                     </div>
                  </div>

                  {/* Trophy Visual */}
                  <div className="hidden lg:flex justify-center items-center relative">
                     <div className="w-64 h-64 relative">
                        <div className="absolute inset-0 bg-amber-500 blur-[80px] opacity-20 animate-pulse-slow"></div>
                        <Trophy className="w-full h-full text-amber-400 drop-shadow-[0_0_30px_rgba(251,191,36,0.5)]" strokeWidth={1} />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* ------------------- AWARDS LIST ------------------- */}
      <section className="py-20 relative">
         <div className="container mx-auto px-4 max-w-5xl">
            {AWARDS_DATA.categories.map((cat, categoryIndex) => (
               <div key={categoryIndex} className="mb-20 last:mb-0">
                  <h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-3 border-b border-white/10 pb-4">
                     <Medal className="w-6 h-6 text-amber-500" />
                     {cat.title}
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     {cat.items.map((award, i) => (
                        <div key={i} className="group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-amber-500/30 transition-all duration-300 relative overflow-hidden">
                           <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                              <Award className="w-24 h-24 text-amber-500 transform rotate-12" />
                           </div>
                           
                           <div className="relative z-10">
                              <span className="inline-block px-3 py-1 rounded-lg bg-amber-500/10 text-amber-300 font-bold text-xs mb-4 border border-amber-500/20">
                                 {award.year}
                              </span>
                              
                              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-200 transition-colors">
                                 {award.title}
                              </h4>
                              
                              <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                                 {award.org}
                              </p>
                              
                              <p className="text-slate-400 text-sm leading-relaxed">
                                 {award.desc}
                              </p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* ------------------- CREDIBILITY BANNER ------------------- */}
      <section className="py-20 bg-gradient-to-r from-amber-900/10 to-indigo-900/10 border-y border-white/5">
         <div className="container mx-auto px-4 text-center">
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-8">Featured In</p>
            <div className="flex flex-wrap justify-center gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
               {/* Placeholders for logos - purely text based for now or generic shapes */}
               {['Forbes', 'Entrepreneur', 'The Daily Star', 'TechCrunch', 'Business Insider'].map((logo, i) => (
                  <span key={i} className="text-2xl font-black text-white/40 hover:text-white transition-colors cursor-default">
                     {logo}
                  </span>
               ))}
            </div>
         </div>
      </section>

    </main>
  );
}
