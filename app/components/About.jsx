'use client';
import { Quote, Users, Globe, Briefcase, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      
      {/* Dynamic Background */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-4 animate-fade-in">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-600">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest">About Muhammad Monir Hossain’s</span>
            </div>
          </div> 
        </div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-20">
          
          {/* Main Profile Card - Spans 7 cols */}
          <div className="lg:col-span-7 py-4 relative overflow-hidden group transition-colors duration-500">
             {/* Gradient Overlay */}
             <div className="absolute top-0 right-0 w-full h-full transition-opacity duration-500"></div>
             
              <div className="relative z-10 space-y-8">

                <div className="space-y-6 text-xl text-slate-600 leading-relaxed font-light">
                  <p>
                    <strong className="text-slate-900 font-semibold">Muhammad Monir Hossain</strong> is the Founder & CEO of <span className="text-indigo-600">Betopia Group</span>, a global conglomerate redefining industries across IT, FinTech, and Energy, Real Estate, Import – Export, Manufacturing, Supply Chain, and Education.
                  </p>
                  <p>
                    From humble beginnings as a freelancer in 2013 to leading a workforce of <strong className="text-slate-900">5,000+ professionals</strong>, his journey is a testament to resilience and vision.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-slate-200 relative">
                   <Quote className="absolute top-4 right-4 w-6 h-6 text-indigo-100 transform rotate-180" />
                   <p className="text-indigo-900 italic text-4xl font-medium relative z-10 leading-relaxed">
                     "To empower people and organizations to reach their highest potential."
                   </p>
                </div>
             </div>
          </div>

          {/* Stats Column - Spans 5 cols */}
          <div className="lg:col-span-5 flex flex-col gap-6">
             
             {/* Journey Card */}
             <div className="bg-white border border-slate-200 rounded-[1rem] p-6 relative overflow-hidden group hover:border-purple-200 transition-colors duration-500">
                <div className="absolute top-0 right-0 w-full bg-gradient-to-bl from-purple-50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                   <div className="flex items-center gap-3 mb-4">
                      <Briefcase className="w-5 h-5 text-purple-600" />
                      <h4 className="text-lg font-bold text-slate-900">Entrepreneurial Journey</h4>
                   </div>
                   <p className="text-slate-600 text-md leading-relaxed mb-4">
                      Starting in 2014 with <strong className="text-slate-900">Betopia Group</strong>, he has successfully delivered over <strong className="text-slate-900">85,000 projects</strong> across 80 countries.
                   </p>
                </div>
             </div>

             {/* Stats Grid */}
             <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Global Team", value: "5000+", icon: Users, color: "text-blue-600" },
                  { label: "Countries", value: "48+", icon: Globe, color: "text-indigo-600" },
                  { label: "Projects", value: "85k+", icon: CheckCircle2, color: "text-emerald-600" },
                  { label: "Years of Experience", value: "13+", icon: Award, color: "text-amber-600" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-[1rem] p-5 flex flex-col justify-center hover:bg-slate-50 transition-colors group">
                     <stat.icon className={`w-5 h-5 ${stat.color} mb-2 group-hover:scale-110 transition-transform`} />
                     <p className="text-2xl font-bold text-indigo-900">{stat.value}</p>
                     <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{stat.label}</p>
                  </div>
                ))}
             </div>
          </div>

        </div>

        {/* Mobile Link (Visible only on small screens) */}
        <div className="md:hidden mt-8 text-center">
            <a href="/biography" className="inline-flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-widest text-sm hover:text-white transition-colors">
              Read Full Biography
              <ArrowUpRight className="w-4 h-4" />
            </a>
        </div>

      </div>
    </section>
  );
}
