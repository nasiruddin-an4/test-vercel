'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Globe, 
  MapPin, 
  Briefcase, 
  Building2, 
  ArrowUpRight, 
  Plane, 
  Users, 
  Landmark,
  Network
} from 'lucide-react';

/* ------------------- DATA DEFINITION ------------------- */
const INTERNATIONAL_DATA = {
  hero: {
    badge: "Global Footprint",
    title_start: "Beyond",
    title_highlight: "Borders",
    description: "Expanding the horizon of innovation. From Dhaka to Dallas, London to Tokyo—Betopia Group is connecting talent, technology, and opportunity on a global scale."
  },
  stats: [
    { label: "Countries Served", value: "47+", icon: Globe, color: "text-blue-400" },
    { label: "Global Offices", value: "05", icon: Building2, color: "text-indigo-400" },
    { label: "Intl. Partners", value: "100+", icon: Network, color: "text-cyan-400" },
    { label: "Team Diversity", value: "15+", icon: Users, color: "text-emerald-400" },
  ],
  regions: [
    {
      id: "americas",
      name: "North & South America",
      focus: "Strategic Partnerships & Market Expansion",
      countries: ["United States", "Canada", "Brazil"],
      description: "Our primary hub for B2B technology exports and SaaS solutions. We collaborate with Fortune 500 companies and agile startups to drive digital transformation.",
      icon: Landmark,
      color: "blue",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "europe",
      name: "Europe & UK",
      focus: "Fintech & Enterprise Software",
      countries: ["United Kingdom", "Germany", "Eastern Europe"],
      description: "Delivering high-compliance financial technology and enterprise-grade software architectures to the European market.",
      icon: Building2,
      color: "purple",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: "asia",
      name: "Asia Pacific",
      focus: "R&D and Talent Hubs",
      countries: ["Japan", "Philippines", "Bangladesh"],
      description: "The engine room of our operations. Bangladesh serves as our headquarters and primary development center, while Japan and Philippines offer specialized R&D and support capabilities.",
      icon: Globe,
      color: "red",
      image: "https://images.unsplash.com/photo-1535139262971-c51845709a48?q=80&w=2070&auto=format&fit=crop"
    }
  ],
  activities: [
    {
      title: "Cross-Border IT Services",
      desc: "Exporting high-value software development and IT consulting services to 47+ nations.",
      icon: Briefcase
    },
    {
      title: "Global Talent Mobility",
      desc: "Creating opportunities for Bangladeshi professionals to work with international giants.",
      icon: Plane
    },
    {
      title: "Foreign Direct Investment",
      desc: "Attracting global investors to the booming tech sector of Bangladesh.",
      icon: ArrowUpRight
    }
  ]
};

export default function InternationalActivitiesPage() {
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Abstract Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#050511] to-[#050511]"></div>
          
          {/* Rotating Globe Effect (CSS only representation) */}
          <div className="absolute right-0 top-20 w-[600px] h-[600px] border border-white/5 rounded-full animate-spin-slow-reverse opacity-20"></div>
          <div className="absolute left-0 bottom-20 w-[400px] h-[400px] border border-white/5 rounded-full animate-spin-slow opacity-20"></div>
          
          {/* Dot Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(#ffffff05_1px,transparent_1px),linear-gradient(90deg,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-md mb-8 animate-fade-in hover:bg-blue-500/20 transition-colors cursor-default">
             <Globe className="w-4 h-4" />
             <span>{INTERNATIONAL_DATA.hero.badge}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] animate-fade-in delay-100 drop-shadow-2xl">
            {INTERNATIONAL_DATA.hero.title_start} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400">
               {INTERNATIONAL_DATA.hero.title_highlight}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in delay-200">
             {INTERNATIONAL_DATA.hero.description}
          </p>
        </div>
      </section>

      {/* ------------------- STATS BANNER ------------------- */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02] relative z-20">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
               {INTERNATIONAL_DATA.stats.map((stat, i) => (
                  <div key={i} className="flex flex-col items-center justify-center text-center group">
                     <stat.icon className={`w-8 h-8 ${stat.color} mb-3 group-hover:scale-110 transition-transform duration-300 drop-shadow-md`} />
                     <span className="text-3xl font-bold text-white mb-1">{stat.value}</span>
                     <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{stat.label}</span>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* ------------------- GLOBAL PRESENCE MAP REPLACEMENT ------------------- */}
      <section className="py-24 relative">
         <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Strategic Regional Hubs</h2>
               <p className="text-slate-400">Our operations are strategically distributed to serve global markets effectively.</p>
            </div>

            <div className="space-y-12">
               {INTERNATIONAL_DATA.regions.map((region, i) => (
                  <div key={i} className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                     
                     {/* Image Card */}
                     <div className="w-full md:w-1/2 relative group perspective-1000">
                        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 shadow-2xl transform transition-transform duration-500 group-hover:rotate-x-2">
                           <Image 
                              src={region.image} 
                              alt={region.name}
                              fill
                              className="object-cover"
                           />
                           <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
                           
                           {/* Location Markers Overlay */}
                           <div className="absolute bottom-4 left-4 flex gap-2">
                             {region.countries.map((c, idx) => (
                               <span key={idx} className="px-2 py-1 bg-black/60 backdrop-blur-md rounded text-xs font-bold text-white flex items-center gap-1 border border-white/10">
                                 <MapPin className="w-3 h-3 text-red-500" /> {c}
                               </span>
                             ))}
                           </div>
                        </div>
                     </div>

                     {/* Content */}
                     <div className="w-full md:w-1/2 space-y-6">
                        <div className={`w-12 h-12 rounded-xl bg-${region.color}-500/20 flex items-center justify-center border border-${region.color}-500/30`}>
                           <region.icon className={`w-6 h-6 text-${region.color}-400`} />
                        </div>
                        
                        <div>
                           <h3 className="text-3xl font-bold text-white mb-2">{region.name}</h3>
                           <p className={`text-${region.color}-400 font-bold uppercase tracking-wider text-xs`}>{region.focus}</p>
                        </div>
                        
                        <p className="text-slate-400 text-lg leading-relaxed">
                           {region.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                           {region.countries.map((country, c) => (
                              <span key={c} className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-sm border border-white/10">
                                 {country}
                              </span>
                           ))}
                        </div>
                     </div>

                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* ------------------- ACTIVITY HIGHLIGHTS ------------------- */}
      <section className="py-20 bg-gradient-to-b from-[#080c1f] to-[#050511] border-t border-white/5">
         <div className="container mx-auto px-4">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {INTERNATIONAL_DATA.activities.map((activity, i) => (
                   <div key={i} className="bg-white/[0.02] border border-white/5 p-8 rounded-3xl hover:bg-white/[0.05] transition-colors group">
                      <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                         <activity.icon className="w-7 h-7 text-blue-400" />
                      </div>
                      <h4 className="text-xl font-bold text-white mb-3">{activity.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                         {activity.desc}
                      </p>
                   </div>
                ))}
             </div>
         </div>
      </section>

    </main>
  );
}
