'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Building2, 
  Globe, 
  GraduationCap, 
  Users, 
  Heart, 
  Lightbulb, 
  Briefcase,
  Target,
  Quote,
  TrendingUp,
  MapPin,
  Calendar
} from 'lucide-react';

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-blue-500/30">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.1),transparent_70%)]"></div>
          <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[100px] mix-blend-screen opacity-40"></div>
          {/* Grid Texture */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold tracking-wider uppercase backdrop-blur-md mb-6 animate-fade-in-up">
              <Users className="w-4 h-4" />
              <span>Profile Overview</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 animate-fade-in-up delay-100">
              Muhammad Monir Hossain
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto animate-fade-in-up delay-200">
              Founder & CEO – <span className="text-white font-medium">Betopia Group</span>
            </p>

            <div className="mt-12 flex flex-col md:flex-row justify-center gap-6 animate-fade-in-up delay-300">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
                 <p className="text-slate-400 text-sm mb-2">Vision</p>
                 <p className="text-white font-medium text-lg leading-snug">"To empower people and organizations to reach their highest potential."</p>
              </div>
            </div>
        </div>
      </section>

      {/* ------------------- PROFILE DETAILS ------------------- */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 max-w-6xl">
           <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              
              {/* Left Column: Image & Personal Details */}
              <div className="md:col-span-5 space-y-8 md:sticky md:top-32 h-fit">
                 <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-blue-900/20 border border-white/10">
                    <Image
                      src="https://i.postimg.cc/KvyL46bC/hero_Img.png"
                      alt="Muhammad Monir Hossain"
                      fill
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050511] to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                       <Quote className="w-8 h-8 text-blue-400 mb-2 opacity-80" />
                       <p className="text-white italic text-sm">
                         "Today’s challenges become tomorrow’s foundations for success."
                       </p>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                       <Lightbulb className="w-5 h-5 text-yellow-500" /> Core Belief
                    </h3>
                    <div className="p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/10">
                       <p className="text-yellow-200/80 italic">
                         "Nothing is impossible for those who dare to dream big."
                       </p>
                    </div>
                 </div>
              </div>

              {/* Right Column: Biography Content */}
              <div className="md:col-span-7 space-y-16">
                 
                 {/* Intro */}
                 <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                       <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                       About Muhammad Monir Hossain
                    </h2>
                    <p className="text-slate-400 leading-relaxed text-lg">
                       Muhammad Monir Hossain is a visionary entrepreneur and global business leader from Bangladesh. He is the Founder & CEO of <strong>Betopia Group</strong>, a rapidly expanding international conglomerate with diversified operations across IT, Software, Cloud Services, Fintech, Energy, Real Estate, Import – Export, Manufacturing, Supply Chain, and Education.
                    </p>
                    <p className="text-slate-400 leading-relaxed text-lg">
                       Under his leadership, Betopia Group employs more than 4,000 professionals worldwide, driven by a clear and purpose-led vision.
                    </p>
                 </div>

                 {/* Entrepreneurial Journey */}
                 <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4">Entrepreneurial Journey</h2>
                    
                    <div className="relative pl-8 border-l border-white/10 space-y-12">
                       {/* 2013 */}
                       <div className="relative">
                          <span className="absolute -left-[37px] top-1 flex items-center justify-center w-6 h-6 rounded-full bg-blue-900 border-2 border-blue-500"></span>
                          <div>
                             <span className="text-blue-400 font-bold text-sm tracking-widest">2013</span>
                             <h3 className="text-xl font-bold text-white mt-1 mb-3">The Beginning</h3>
                             <p className="text-slate-400">
                                Began freelancing on global platforms like oDesk and Elance. Despite facing repeated challenges, including account suspensions and financial uncertainty, he remained steadfast in his belief in continuous learning, patience, and perseverance.
                             </p>
                          </div>
                       </div>

                       {/* 2014 */}
                       <div className="relative">
                          <span className="absolute -left-[37px] top-1 flex items-center justify-center w-6 h-6 rounded-full bg-purple-900 border-2 border-purple-500"></span>
                          <div>
                             <span className="text-purple-400 font-bold text-sm tracking-widest">2014</span>
                             <h3 className="text-xl font-bold text-white mt-1 mb-3">Founding Bdcalling IT Ltd.</h3>
                             <p className="text-slate-400">
                                Founded Bdcalling IT Ltd., which has since delivered 50,000+ projects across 47 countries. This early success laid the foundation for the formation and expansion of Betopia Group, marking a remarkable transition from individual freelancer to global enterprise leader.
                             </p>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Betopia Group */}
                 <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4">Betopia Group – Building a Global Enterprise</h2>
                    <p className="text-slate-400 leading-relaxed">
                       Betopia Group has grown into 19+ specialized ventures, operating across technology, fintech, energy, supply chain, education, and creative industries. Each business unit operates with domain-specific expertise while contributing to a unified global vision.
                    </p>
                    
                    <div className="bg-[#0f1535] rounded-xl p-6 border border-white/5">
                       <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider text-center">Famous Ventures</h4>
                       <div className="flex flex-wrap justify-center gap-3">
                          {["Bdcalling IT Ltd", "Softvence", "SM Technology", "JVAI", "Scaleup", "Sparktech", "Back Bencher Studio", "Data Insight Ltd"].map((v, i) => (
                             <span key={i} className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-300 text-sm border border-blue-500/20">{v}</span>
                          ))}
                       </div>
                    </div>
                 </div>

                 {/* Global Expansion */}
                 <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4">Global Expansion & Service Capabilities</h2>
                    <p className="text-slate-400 leading-relaxed">
                       Through Betopia Limited, the Group is actively expanding operations in the United States, United Kingdom, Canada, Japan, Philippines, Brazil, and Eastern Europe.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="p-5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                          <h4 className="text-white font-semibold mb-2">Core Service Pillars</h4>
                          <ul className="space-y-2">
                             {[
                                "Cloud Modernization & Managed Services",
                                "Cybersecurity & Compliance Solutions",
                                "Data, AI & Analytics Engineering",
                                "B2B White-Label Technology Services"
                             ].map((item, i) => (
                                <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
                                   <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                                   {item}
                                </li>
                             ))}
                          </ul>
                       </div>
                    </div>
                 </div>

                 {/* Education */}
                 <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4">Education & Executive Development</h2>
                    <p className="text-slate-400">Mr. Hossain is a strong advocate of lifelong learning and excellence. His belief: <em>“Education never ends. Continuous learning creates continuous growth.”</em></p>
                    
                    <ul className="space-y-4">
                       {[
                          "Senior Executive Leadership Program (SELP) – Cornell University",
                          "CXO Strategy Conclave – Institute of Business Administration (IBA), University of Dhaka",
                          "B.Sc. in Computer Science & Engineering (CSE) – Dhaka University of Engineering & Technology (DUET)",
                          "Diploma in Computer Technology – Dhaka Polytechnic Institute (DPI)"
                       ].map((edu, i) => (
                          <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                             <GraduationCap className="w-6 h-6 text-emerald-400 shrink-0" />
                             <span className="text-slate-300">{edu}</span>
                          </li>
                       ))}
                    </ul>
                 </div>

                 {/* Leadership Partnership */}
                 <div className="space-y-6 pt-6 border-t border-white/10">
                    <div className="flex items-start gap-4">
                       <Heart className="w-8 h-8 text-pink-500 shrink-0" />
                       <div>
                          <h2 className="text-2xl font-bold text-white mb-2">Leadership Partnership</h2>
                          <p className="text-slate-400 leading-relaxed mb-4">
                             Mr. Hossain is supported by his wife, <strong className="text-white">Engineer Sabina Akter</strong>, who serves as the Chairperson of Betopia Group. She plays a key role in corporate governance, strategic leadership, and long-term vision development.
                          </p>
                          <p className="text-pink-300 italic">
                             “Success is never a solo journey, true strength lies in walking forward together.”
                          </p>
                       </div>
                    </div>
                 </div>

                 {/* Values & Vision */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/10">
                    <div className="space-y-4">
                       <h3 className="text-xl font-bold text-white">Values & Lifestyle</h3>
                       <ul className="space-y-2">
                          {[
                             "Strongly family-oriented and values-driven",
                             "Disciplined approach to health, fitness, meditation",
                             "Passionate global traveler",
                             "Deep commitment to leadership development"
                          ].map((v, i) => (
                             <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                                {v}
                             </li>
                          ))}
                       </ul>
                    </div>
                    
                    <div className="space-y-4">
                       <h3 className="text-xl font-bold text-white">Long-Term Vision</h3>
                       <ul className="space-y-2">
                          {[
                             "Development of Betopia City",
                             "Establishing Betopia Group as world-class conglomerate",
                             "Creating thousands of empowered professionals",
                             "Inspiring the next generation of leaders"
                          ].map((v, i) => (
                             <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
                                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-1.5 shrink-0"></span>
                                {v}
                             </li>
                          ))}
                       </ul>
                    </div>
                 </div>

                 {/* Job History */}
                 <div className="pt-8 border-t border-white/10 space-y-4">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                       <Briefcase className="w-5 h-5 text-indigo-400" /> Professional Job History
                    </h2>
                    <div className="p-4 rounded-xl bg-indigo-900/10 border border-indigo-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                       <div>
                          <h4 className="text-white font-bold">NSE Corporation</h4>
                          <p className="text-slate-400 text-sm">Project Manager</p>
                       </div>
                       <div className="flex items-center gap-2 text-indigo-300 text-sm font-medium bg-indigo-500/10 px-3 py-1 rounded-full">
                          <Calendar className="w-4 h-4" />
                          <span>May 2008 – March 2013</span>
                       </div>
                    </div>
                 </div>

              </div>
           </div>
        </div>
      </section>

    </main>
  );
}
