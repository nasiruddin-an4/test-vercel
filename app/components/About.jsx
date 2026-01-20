'use client';
import { useState, useEffect } from 'react';
import { Quote, Users, Globe, Briefcase, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const ICON_MAP = {
  Users,
  Globe,
  Briefcase,
  Award,
  CheckCircle2
};

export default function About() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/about')
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          setData(result.data);
        }
      })
      .catch(err => console.error("Error fetching about data:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <section className="py-24 bg-slate-50 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium animate-pulse">Loading journey...</p>
        </div>
      </section>
    );
  }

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
              <span className="text-xs font-bold uppercase tracking-widest">{data.badge}</span>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-20">

          {/* Main Profile Card - Spans 7 cols */}
          <div className="lg:col-span-7 pt-4 relative overflow-hidden group transition-colors duration-500">
            {/* Gradient Overlay */}
            <div className="absolute top-0 right-0 w-full h-full transition-opacity duration-500"></div>

            <div className="relative z-10 space-y-6">

              <div className="space-y-2 text-xl text-slate-600 leading-relaxed font-light">
                <div
                  className="prose prose-slate prose-xl max-w-none"
                  dangerouslySetInnerHTML={{
                    __html: `<p><strong class="text-slate-900 font-semibold">${data.name}</strong> is the ${data.description.replace(data.name, '').trim()}</p>`
                  }}
                />
                <p>
                  {data.journeyIntro}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 relative">
                <Quote className="absolute top-4 right-4 w-6 h-6 text-indigo-100 transform rotate-180" />
                <p className="text-indigo-900 italic text-xl md:text-4xl font-medium relative z-10 leading-relaxed">
                  "{data.quote}"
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
                  <h4 className="text-lg font-bold text-slate-900">{data.journeyTitle}</h4>
                </div>
                <p className="text-slate-600 text-md leading-relaxed mb-4">
                  {data.journeyDescription}
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {data.stats.map((stat, i) => {
                const StatIcon = ICON_MAP[stat.icon] || Users;
                return (
                  <div key={i} className="bg-white border border-slate-200 rounded-[1rem] p-5 flex flex-col justify-center hover:bg-slate-50 transition-colors group">
                    <StatIcon className={`w-5 h-5 ${stat.color} mb-2 group-hover:scale-110 transition-transform`} />
                    <p className="text-2xl font-bold text-indigo-900">{stat.value}</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">{stat.label}</p>
                  </div>
                );
              })}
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
