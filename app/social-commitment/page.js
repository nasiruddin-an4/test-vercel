'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Heart, 
  Users, 
  Sprout, 
  GraduationCap, 
  Globe, 
  HandHeart, 
  ShieldCheck,
  Sun,
  ArrowRight,
  Leaf
} from 'lucide-react';

/* ------------------- DATA DEFINITION ------------------- */
const COMMITMENT_DATA = {
  hero: {
    badge: "Social Responsibility",
    title_start: "Success is Measured by",
    title_highlight: "Impact",
    description: "At Betopia Group, we believe that true leadership extends beyond the boardroom. Our commitment is to uplift communities, empower individuals, and build a sustainable future for all."
  },
  philosophy: {
    quote: "We don't just build businesses; we build ecosystems where people thrive. Giving back isn't an obligation—it's the core of our existence.",
    author: "Muhammad Monir Hossain"
  },
  pillars: [
    {
      id: 1,
      title: "Empowering Through Education",
      description: "Investing in the next generation of leaders through scholarships, training programs, and partnerships with educational institutions.",
      icon: GraduationCap,
      color: "blue",
      stats: "5000+ Students Trained"
    },
    {
      id: 2,
      title: "Job Creation & Economic Growth",
      description: " combating unemployment by creating thousands of sustainable jobs in IT, manufacturing, and services sectors.",
      icon: Users,
      color: "indigo",
      stats: "4000+ Jobs Created"
    },
    {
      id: 3,
      title: "Environmental Stewardship",
      description: "Prioritizing green energy and sustainable infrastructure in all our ventures, from Betopia City to our manufacturing plants.",
      icon: Leaf,
      color: "emerald",
      stats: "Carbon Neutral Goals"
    },
    {
      id: 4,
      title: "Community Welfare",
      description: "Supporting local communities through healthcare initiatives, emergency relief, and social welfare programs.",
      icon: HandHeart,
      color: "pink",
      stats: "Ongoing Support"
    }
  ],
  initiatives: [
    {
      title: "Skill Development Program",
      description: "A flagship initiative focused on turning unemployment into entrepreneurship. We provide free and subsidized technical training to youth across Bangladesh, equipping them with global-standard IT skills.",
      tags: ["IT Training", "Freelancing", "Career Guidance"],
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Green Future Initiative",
      description: "Integrating renewable energy solutions into our real estate and industrial projects. Our goal is to minimize our carbon footprint while maximizing efficiency.",
      tags: ["Solar Energy", "Eco-Friendly", "Sustainability"],
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop"
    }
  ]
};

export default function SocialCommitmentPage() {
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-pink-500/30 overflow-x-hidden">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Abstract Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(236,72,153,0.1),transparent_70%)]"></div>
          
          {/* Animated Orbs */}
          <div className="absolute top-1/3 -left-20 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
          <div className="absolute bottom-1/3 -right-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow delay-1000"></div>
          
          {/* Noise Texture */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-pink-300 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-md mb-8 animate-fade-in hover:bg-white/10 transition-colors cursor-default">
             <Heart className="w-4 h-4" />
             <span>{COMMITMENT_DATA.hero.badge}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] animate-fade-in delay-100 drop-shadow-2xl">
            {COMMITMENT_DATA.hero.title_start} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-orange-400">
               {COMMITMENT_DATA.hero.title_highlight}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in delay-200">
             {COMMITMENT_DATA.hero.description}
          </p>
        </div>
      </section>

      {/* ------------------- PHILOSOPHY QUOTE ------------------- */}
      <section className="py-20 relative">
         <div className="container mx-auto px-4 max-w-4xl text-center">
            <div className="relative p-10 md:p-16 rounded-[3rem] bg-gradient-to-b from-white/5 to-transparent border border-white/5">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 rounded-full bg-[#050511] border border-white/10">
                   <Sun className="w-8 h-8 text-amber-400/80" />
                </div>
                <h3 className="text-2xl md:text-4xl font-light text-white leading-relaxed italic mb-8">
                   "{COMMITMENT_DATA.philosophy.quote}"
                </h3>
                <cite className="not-italic text-sm font-bold uppercase tracking-widest text-pink-400">
                   — {COMMITMENT_DATA.philosophy.author}
                </cite>
            </div>
         </div>
      </section>

      {/* ------------------- IMPACT PILLARS ------------------- */}
      <section className="py-20 bg-[#080c1f] relative">
         {/* Grid Background */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px]"></div>

         <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {COMMITMENT_DATA.pillars.map((pillar) => (
                  <div key={pillar.id} className="group p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all duration-500 relative overflow-hidden backdrop-blur-sm hover:-translate-y-2">
                     <div className={`absolute inset-0 bg-gradient-to-br from-${pillar.color}-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                     
                     <div className="relative z-10 flex flex-col h-full">
                        <div className={`w-14 h-14 rounded-2xl bg-${pillar.color}-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/5`}>
                           <pillar.icon className={`w-7 h-7 text-${pillar.color}-400`} />
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-4">{pillar.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                           {pillar.description}
                        </p>
                        
                        <div className="pt-4 border-t border-white/5">
                           <span className={`text-xs font-bold uppercase tracking-wider text-${pillar.color}-400`}>
                              {pillar.stats}
                           </span>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* ------------------- FEATURED INITIATIVES ------------------- */}
      <section className="py-32 relative">
         <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex items-end justify-between mb-16">
               <div>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Helping Hands</h2>
                  <p className="text-slate-400 max-w-xl">
                     Specific programs designed to create tangible, positive change in our society.
                  </p>
               </div>
               <div className="hidden md:block">
                  <div className="flex gap-2">
                     <span className="w-12 h-1 bg-pink-500 rounded-full"></span>
                     <span className="w-4 h-1 bg-pink-500/30 rounded-full"></span>
                  </div>
               </div>
            </div>

            <div className="space-y-24">
               {COMMITMENT_DATA.initiatives.map((item, i) => (
                  <div key={i} className={`flex flex-col md:flex-row gap-12 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                     
                     {/* Image Card */}
                     <div className="w-full md:w-1/2 relative group">
                        <div className="aspect-video rounded-3xl overflow-hidden border border-white/10 relative shadow-2xl">
                           <div className="absolute inset-0 bg-indigo-900/20 mix-blend-multiply z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                           <Image 
                              src={item.image} 
                              alt={item.title}
                              fill
                              className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                           />
                        </div>
                        {/* Decor */}
                        <div className={`absolute -bottom-6 -right-6 w-24 h-24 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] rounded-full border border-white/10 -z-10 opacity-50 ${i % 2 !== 0 ? 'right-auto -left-6' : ''}`}></div>
                     </div>

                     {/* Content */}
                     <div className="w-full md:w-1/2 space-y-6">
                        <h3 className="text-3xl font-bold text-white">{item.title}</h3>
                        <p className="text-slate-400 text-lg leading-relaxed">
                           {item.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2">
                           {item.tags.map((tag, idx) => (
                              <span key={idx} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-slate-300 uppercase tracking-widest">
                                 {tag}
                              </span>
                           ))}
                        </div>

                        <button className="text-pink-400 font-bold uppercase tracking-widest text-sm flex items-center gap-2 group hover:text-pink-300 transition-colors pt-4">
                           Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                        </button>
                     </div>

                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* ------------------- CTA ------------------- */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-t from-[#0a0e27] to-[#050511]">
         <div className="container mx-auto px-4 text-center max-w-3xl relative z-10">
             <div className="inline-flex items-center justify-center p-4 rounded-full bg-pink-500/10 mb-8 ring-1 ring-pink-500/20 animate-pulse-slow">
                <ShieldCheck className="w-8 h-8 text-pink-500" />
             </div>
             
             <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Ready to Make a Difference?
             </h2>
             <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                We are always looking for partners, NGOs, and volunteers to join our mission of creating a better world.
             </p>
             
             <button className="px-10 py-5 rounded-full bg-white text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300 shadow-2xl shadow-pink-500/20">
                Partner With Us
             </button>
         </div>
      </section>

    </main>
  );
}
