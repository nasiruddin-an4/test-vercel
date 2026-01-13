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
  Rocket,
  Hourglass,
  ClipboardList,
  Crosshair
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
    title: "Our Cultural Code",
    description: "5,000+ Minds. 28 Enterprises. One Mission: Engineering the future of Bangladesh for the World.",
    items: [
      {
         icon: Hourglass,
         title: "INTEGRITY",
         desc: "Instant analysis offers valuable insights for swift decision-making. Companies track metrics.",
         color: "slate",
         gradient: "from-slate-50/50 to-gray-50/50",
         border: "group-hover:border-slate-200"
      },
      {
         icon: ClipboardList,
         title: "COLLABORATION",
         desc: "Real-time reporting provides insights for quick decisions. Organizations monitor key metrics.",
         color: "blue",
         gradient: "from-blue-50/50 to-indigo-50/50",
         border: "group-hover:border-blue-200"
      },
      {
         icon: Crosshair,
         title: "GRIT",
         desc: "Predictive analytics uses historical data and algorithms to forecast outcomes.",
         color: "emerald",
         gradient: "from-emerald-50/50 to-teal-50/50",
         border: "group-hover:border-emerald-200"
      },
      {
         icon: TrendingUp,
         title: "INTELLIGENCE",
         desc: "Integrations enhance collaboration. Teams access insights and streamline workflows.",
         color: "purple",
         gradient: "from-purple-50/50 to-pink-50/50",
         border: "group-hover:border-purple-200"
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
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Abstract Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.05),transparent_70%)]"></div>
          
          {/* Animated Orbs - Light Theme Colors */}
          <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-[120px] mix-blend-multiply animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-purple-50 rounded-full blur-[120px] mix-blend-multiply animate-pulse-slow delay-1000"></div>
          
          {/* Subtle Light Grid Texture */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold tracking-[0.2em] uppercase shadow-sm mb-8 animate-fade-in hover:bg-indigo-100 transition-colors cursor-default">
             <Compass className="w-4 h-4" />
             <span>{VISION_DATA.hero.badge}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 tracking-tight mb-8 leading-[1.1] animate-fade-in delay-100 drop-shadow-sm">
            {VISION_DATA.hero.title_prefix} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
               {VISION_DATA.hero.title_highlight}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in delay-200">
             {VISION_DATA.hero.description}
          </p>
        </div>

        {/* Floating 3D Elements - Light Glassmorphism */}
        {/* Left */}
        <div className="absolute top-1/3 left-[15%] hidden xl:block animate-float">
            <div className="w-20 h-20 rounded-2xl bg-white/80 backdrop-blur-xl border border-white shadow-xl shadow-indigo-100 flex items-center justify-center transform rotate-12">
              <Globe className="w-10 h-10 text-indigo-500" />
            </div>
        </div>
        
        {/* Right */}
        <div className="absolute bottom-1/3 right-[15%] hidden xl:block animate-float-delayed">
            <div className="w-24 h-24 rounded-full bg-white/80 backdrop-blur-xl border border-white shadow-xl shadow-purple-100 flex items-center justify-center">
              <Rocket className="w-10 h-10 text-purple-500" />
            </div>
        </div>
      </section>

      {/* ------------------- CORE MISSION ------------------- */}
      <section className="py-20 relative">
         <div className="container mx-auto px-4 max-w-5xl">
            <div className="relative group perspective-1000">
               {/* Glow effect behind */}
               <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-[3rem] blur-3xl opacity-30 group-hover:opacity-40 transition-opacity duration-700"></div>
               
               <div className="relative bg-white/90 backdrop-blur-2xl rounded-[3rem] p-10 md:p-20 border border-white shadow-2xl shadow-indigo-100/50 text-center overflow-hidden transition-transform duration-500 hover:scale-[1.02]">
                  
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-50 mb-10 border border-indigo-100 shadow-inner group-hover:scale-110 transition-transform duration-500">
                     <Target className="w-8 h-8 text-indigo-600" />
                  </div>
                  
                  <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight font-display italic">
                     "{VISION_DATA.mission.quote_start} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">{VISION_DATA.mission.quote_highlight}</span>{VISION_DATA.mission.quote_end}"
                  </h2>
               </div>
            </div>
         </div>
      </section>

      {/* ------------------- CULTURAL CODE (STRATEGIC PILLARS) ------------------- */}
      <section className="py-32 bg-slate-50 relative">
         <div className="container mx-auto px-4 relative z-10 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
               <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">{VISION_DATA.pillars.title}</h2>
               <p className="text-slate-600 max-w-md text-right md:text-sm font-medium leading-relaxed">
                  {VISION_DATA.pillars.description}
               </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Column 1: Item 1 & 2 */}
               <div className="lg:col-span-1 space-y-6">
                  {VISION_DATA.pillars.items.slice(0, 2).map((card, i) => (
                      <div key={i} className={`group p-8 rounded-3xl bg-white border border-slate-200 hover:border-white transition-all duration-500 relative overflow-hidden backdrop-blur-sm hover:-translate-y-2 h-[300px] flex flex-col justify-between`}>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-500 shadow-md">
                                <card.icon className="w-5 h-5" />
                            </div>
                            
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-900 transition-colors uppercase tracking-wide">{card.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-700 transition-colors">
                                {card.desc}
                            </p>
                        </div>
                      </div>
                  ))}
               </div>

                {/* Column 2: Center Image */}
               <div className="lg:col-span-1 h-full min-h-[400px] lg:min-h-auto relative rounded-3xl overflow-hidden group">
                    <Image
                        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" // Replace with actual center image
                        alt="Cultural Code Center"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 via-transparent to-transparent"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center backdrop-blur-md">
                             <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-3xl font-bold text-indigo-600">b.</span>
                             </div>
                        </div>
                    </div>
               </div>

               {/* Column 3: Item 3 & 4 */}
               <div className="lg:col-span-1 space-y-6">
                   {VISION_DATA.pillars.items.slice(2, 4).map((card, i) => (
                      <div key={i} className={`group p-8 rounded-3xl bg-white border border-slate-200 hover:border-white transition-all duration-500 relative overflow-hidden backdrop-blur-sm hover:-translate-y-2 h-[300px] flex flex-col justify-between`}>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-500 shadow-md">
                                <card.icon className="w-5 h-5" />
                            </div>
                            
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-900 transition-colors uppercase tracking-wide">{card.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-700 transition-colors">
                                {card.desc}
                            </p>
                        </div>
                      </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* ------------------- THE BIG DREAM: BETOPIA CITY ------------------- */}
      <section className="py-32 relative overflow-hidden">

         <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-7xl">
            
            <div className="space-y-10">
               <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-xs font-bold uppercase tracking-widest animate-pulse-slow">
                  <Building className="w-3 h-3" /> {VISION_DATA.flagship.badge}
               </div>
               
               <h2 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[0.9] tracking-tighter">
                  {VISION_DATA.flagship.title_start} 
                  <span className="ml-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">{VISION_DATA.flagship.title_end}</span>
               </h2>
               
               <p className="text-xl text-slate-600 leading-relaxed font-light border-l-4 border-indigo-200 pl-6">
                  {VISION_DATA.flagship.subtitle}
               </p>
               
               <div className="space-y-6">
                  {VISION_DATA.flagship.features.map((item, i) => (
                     <div key={i} className="flex items-center gap-4 group">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-indigo-50 group-hover:border-indigo-200 transition-all duration-300 shadow-sm">
                          <div className="w-2 h-2 bg-indigo-400 rounded-full group-hover:scale-150 transition-transform"></div>
                        </div>
                        <p className="text-slate-600 group-hover:text-indigo-900 transition-colors text-lg">{item}</p>
                     </div>
                  ))}
               </div>
            </div>

            <div className="relative perspective-1000">
               {/* Advanced Card Effect - Light */}
               <div className="relative aspect-square rounded-[3rem] bg-white border border-slate-200 shadow-2xl shadow-indigo-100 overflow-hidden group transform hover:rotate-y-12 transition-transform duration-700">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 mix-blend-normal opacity-50"></div>
                  
                  {/* Grid Animation */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom opacity-50 group-hover:opacity-80 transition-opacity duration-700"></div>
                  
                  {/* Glowing Center */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-100/50 rounded-full blur-[80px] animate-pulse-slow"></div>

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 space-y-6">
                      <div className="w-20 h-20 bg-white border border-white/50 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-lg group-hover:scale-110 transition-transform duration-500">
                        <Cpu className="w-10 h-10 text-cyan-500" />
                      </div>
                      
                      <div className="space-y-2">
                         <h3 className="text-3xl font-bold text-slate-900">Innovation Hub</h3>
                         <p className="text-slate-500">Where ideas transform into reality.</p>
                      </div>

                      <div className="flex gap-2">
                        <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
                        <span className="text-xs text-cyan-600 uppercase tracking-widest font-bold">System Active</span>
                      </div>
                  </div>
               </div>
               
               {/* Background Elements */}
               <div className="absolute -inset-4 border border-indigo-200 rounded-[3.5rem] -z-10 animate-spin-slow-reverse opacity-50"></div>
               <div className="absolute -inset-8 border border-purple-200 rounded-[4rem] -z-20 animate-spin-slow opacity-30"></div>
            </div>

         </div>
      </section>

      {/* ------------------- CLOSING STATEMENT ------------------- */}
      <section className="py-32 text-center bg-white">
         <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-light text-slate-500 mb-12 leading-tight">
               "{VISION_DATA.closing.text_start} <strong className="text-blue-600 font-bold">{VISION_DATA.closing.text_highlight}</strong> {VISION_DATA.closing.text_end}"
            </h2>
            
            <div className="flex flex-col items-center gap-6 animate-fade-in-up">
               <div className="w-20 h-20 relative rounded-full overflow-hidden ring-4 ring-slate-100 shadow-xl">
                 <Image 
                   src="https://i.postimg.cc/KvyL46bC/hero_Img.png" 
                   alt="Monir Hossain" 
                   fill 
                   className="object-cover"
                 />
               </div>
               <div className="space-y-1">
                  <h4 className="text-2xl font-bold text-slate-900 tracking-wide">{VISION_DATA.closing.author_name}</h4>
                  <p className="text-indigo-600 text-sm uppercase tracking-[0.2em] font-bold">{VISION_DATA.closing.author_role}</p>
               </div>
            </div>
         </div>
      </section>

    </main>
  );
}
