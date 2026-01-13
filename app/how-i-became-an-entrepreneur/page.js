"use client";

import React from "react";
import {
  Rocket,
  TrendingUp,
  Globe,
  Users,
  Clock,
  Building,
  Quote,
  CheckCircle2,
} from "lucide-react";

/* ------------------- DATA DEFINITION ------------------- */
const JOURNEY_DATA = {
  hero: {
    badge: "The Origin Story",
    title_start: "How I Became an",
    title_highlight: "Entrepreneur",
    description:
      "Points of failure were my stepping stones. Rejections were my lessons. This is the story of how a freelancer’s dream evolved into a global ecosystem.",
  },
  milestones: [
    {
      year: "2013",
      title: "The Beginning of the Struggle",
      subtitle: "Freelancing & Resilience",
      content:
        "My journey began on global platforms like oDesk and Elance. It was far from a smooth ride. I faced repeated challenges—account suspensions, financial uncertainty, and the immense pressure of starting from scratch. But I learned that failure is not the opposite of success; it’s part of success.",
      icon: Clock,
      color: "blue",
      quote: "Patience is power.",
    },
    {
      year: "2014",
      title: "The Pivot: Bdcalling IT",
      subtitle: "From Individual to Institution",
      content:
        "I realized that to make a real impact, I needed to build a system, not just a career. I founded Bdcalling IT Ltd. with a vision to create opportunities for others. This marked the transition from a freelancer to a founder, laying the first brick of what would become a global empire.",
      icon: Rocket,
      color: "purple",
      quote: "Dream big, start small.",
    },
    {
      year: "Growth",
      title: "Building the Ecosystem",
      subtitle: "Diversification & Expansion",
      content:
        "Success brought responsibility. We didn't stop at IT. We expanded into Software, Cloud Services, Fintech, Energy, and Education. Bdcalling IT Ltd. grew to deliver over 50,000 projects across 47 countries, fueling the creation of Betopia Group.",
      icon: TrendingUp,
      color: "pink",
      quote: "Innovation creates value.",
    },
    {
      year: "Today",
      title: "Betopia Group",
      subtitle: "A Global Conglomerate",
      content:
        "Today, Betopia Group stands as a testament to perseverance. With 19+ specialized ventures and over 4,000 professionals worldwide, we are not just running businesses; we are building a legacy that transcends borders and empowers the next generation.",
      icon: Globe,
      color: "emerald",
      quote: "The future belongs to the bold.",
    },
  ],
  stats: [
    {
      label: "Global Ventures",
      value: "19+",
      icon: Building,
      color: "text-blue-600",
    },
    {
      label: "Professionals",
      value: "4000+",
      icon: Users,
      color: "text-purple-600",
    },
    {
      label: "Projects Delivered",
      value: "50k+",
      icon: CheckCircle2,
      color: "text-emerald-600",
    },
    {
      label: "Countries Served",
      value: "47+",
      icon: Globe,
      color: "text-amber-600",
    },
  ],
};

export default function EntrepreneurPage() {
  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Abstract Background - Flat Light Theme */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.03),transparent_70%)]"></div>

          {/* Subtle Ambient Shapes - No heavy blur/shadow reliance */}
          <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-emerald-50/50 rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -left-20 w-[500px] h-[500px] bg-blue-50/50 rounded-full animate-pulse-slow delay-1000"></div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 tracking-tight mb-8 leading-[1.1] animate-fade-in delay-100">
            {JOURNEY_DATA.hero.title_start} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              {JOURNEY_DATA.hero.title_highlight}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in delay-200">
            {JOURNEY_DATA.hero.description}
          </p>
        </div>
      </section>

      {/* ------------------- STATS BANNER ------------------- */}
      <section className="py-16 border-y border-slate-100 bg-slate-50/50 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {JOURNEY_DATA.stats.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center text-center group"
              >
                {/* Clean flat icon container */}
                <div
                  className={`p-4 rounded-2xl bg-white mb-4 group-hover:scale-105 transition-transform duration-300 border border-slate-200 group-hover:border-${
                    stat.color.split("-")[1]
                  }-200`}
                >
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
                <span className="text-4xl font-bold text-slate-900 mb-1">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-widest text-slate-500 font-medium">
                  {stat.label}
                </span>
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
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 hidden md:block"></div>

            {JOURNEY_DATA.milestones.map((item, i) => (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-20 items-center ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                } group`}
              >
                {/* Timeline Node - Flat Design */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-slate-100 ring-1 ring-slate-200 z-10 hidden md:flex items-center justify-center">
                  <div
                    className={`w-2 h-2 rounded-full bg-${item.color}-500 group-hover:scale-125 transition-transform duration-500`}
                  ></div>
                </div>

                {/* Content Card - No Shadow, Stronger Borders */}
                <div className="flex-1 w-full md:w-auto">
                  <div className="relative p-8 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 transition-colors duration-300 overflow-hidden group-hover:bg-slate-50/50">
                    {/* Subtle corner accent instead of heavy glow */}
                    <div
                      className={`absolute top-0 right-0 w-24 h-24 bg-${item.color}-50/30 rounded-bl-full transition-opacity opacity-50 group-hover:opacity-100`}
                    ></div>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <h3
                          className={`text-4xl font-black text-${item.color}-100`}
                        >
                          {item.year}
                        </h3>
                        <div
                          className={`p-3 rounded-xl bg-slate-50 border border-slate-100`}
                        >
                          <item.icon
                            className={`w-5 h-5 text-${item.color}-600`}
                          />
                        </div>
                      </div>

                      <h4 className="text-xl font-bold text-slate-900 mb-2">
                        {item.title}
                      </h4>
                      <p
                        className={`text-sm font-bold uppercase tracking-wider text-${item.color}-600/80 mb-4`}
                      >
                        {item.subtitle}
                      </p>
                      <p className="text-slate-600 leading-relaxed mb-6 border-l-2 border-slate-200 pl-4">
                        {item.content}
                      </p>

                      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                        <Quote className={`w-4 h-4 text-${item.color}-400`} />
                        <span className="text-sm italic text-slate-500">
                          "{item.quote}"
                        </span>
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
      <section className="py-32 relative overflow-hidden bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
            "Success is never a solo journey. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600">
              Let's build the future together.
            </span>
            "
          </h2>
        </div>
      </section>
    </main>
  );
}
