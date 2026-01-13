"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Code2,
  Cpu,
  Globe,
  Zap,
  Truck,
  GraduationCap,
  Building2,
  Layers,
  Monitor,
  Cloud,
  Palette,
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Briefcase,
} from "lucide-react";

/* ------------------- DATA DEFINITION ------------------- */
const INSTITUTIONS_DATA = {
  hero: {
    badge: "The Betopia Ecosystem",
    title_start: "Our Thriving",
    title_highlight: "Institutions",
    description:
      "A powerful network of specialized ventures delivering world-class excellence across Digital Solutions, Education, Energy, and Global Commerce.",
  },
  categories: [
    {
      id: "digital",
      title: "Digital Solutions",
      description:
        "Driving global transformation through cutting-edge software, AI, and creative technologies.",
      icon: Monitor,
      gradient: "from-blue-500 via-indigo-500 to-cyan-500",
      bgGlow: "rgba(59, 130, 246, 0.15)",
      companies: [
        {
          name: "Bdcalling IT Ltd",
          desc: "Premier IT Service Provider delivering end-to-end digital solutions globally.",
          icon: Globe,
          url: "https://bdcalling.com",
          logo: "https://bdcalling.com/wp-content/uploads/2023/04/Bdcalling-Logo.png", // Validated logo or placeholder
        },
        {
          name: "Softvence",
          desc: "Custom Software Development crafting enterprise-grade applications.",
          icon: Code2,
          url: "https://softvence.com",
          logo: "https://softvence.com/wp-content/uploads/2024/02/Softvence-Logo.png",
        },
        {
          name: "Sparktech",
          desc: "Innovative Tech Solutions pioneering IoT and hardware innovations.",
          icon: Cpu,
          url: "https://sparktech.com",
          logo: null,
        },
        {
          name: "SM Technology",
          desc: "System Integration experts ensuring seamless network infrastructure.",
          icon: Layers,
          url: "https://smtechnology.com",
          logo: null,
        },
        {
          name: "JVAI",
          desc: "Artificial Intelligence Lab pushing boundaries in ML and AI research.",
          icon: Sparkles,
          url: "https://jvai.com",
          logo: null,
        },
        {
          name: "ZenexCloud",
          desc: "Cloud Infrastructure providing scalable hosting and DevOps solutions.",
          icon: Cloud,
          url: "https://zenexcloud.com",
          logo: null,
        },
        {
          name: "Backbencher Studio",
          desc: "Creative Design Agency crafting stunning visual experiences.",
          icon: Palette,
          url: "https://backbencherstudio.com",
          logo: null,
        },
        {
          name: "ScaleUp",
          desc: "Business Growth Solutions accelerating startups and enterprises.",
          icon: TrendingUp,
          url: "https://scaleup.com",
          logo: null,
        },
      ],
    },
    {
      id: "education",
      title: "Education & Training",
      description:
        "Empowering the future workforce with specialized skills, certifications, and knowledge.",
      icon: GraduationCap,
      gradient: "from-purple-500 via-violet-500 to-fuchsia-500",
      bgGlow: "rgba(168, 85, 247, 0.15)",
      companies: [
        {
          name: "Bdcalling Academy",
          desc: "Professional IT Training Institute offering world-class certifications and career development programs.",
          icon: GraduationCap,
          url: "https://bdcallingacademy.com",
          logo: "https://bdcallingacademy.com/wp-content/uploads/2023/05/Bdcalling-Academy-Logo.png",
        },
      ],
    },
    {
      id: "power",
      title: "Power & Energy",
      description:
        "Building sustainable energy infrastructure for a brighter, greener tomorrow.",
      icon: Zap,
      gradient: "from-amber-400 via-yellow-500 to-orange-500",
      bgGlow: "rgba(245, 158, 11, 0.15)",
      companies: [
        {
          name: "Betopia PulseGrid Ltd",
          desc: "Renewable Energy Solutions providing sustainable power infrastructure and grid operations.",
          icon: Zap,
          url: "https://betopiapulsegrid.com",
          logo: null,
        },
      ],
    },
    {
      id: "supply_chain",
      title: "Supply Chain & Enterprise",
      description:
        "Streamlining global trade, logistics, and corporate management with excellence.",
      icon: Truck,
      gradient: "from-emerald-400 via-green-500 to-teal-500",
      bgGlow: "rgba(16, 185, 129, 0.15)",
      companies: [
        {
          name: "Betopia Limited",
          desc: "Global Conglomerate HQ managing investments and strategic partnerships worldwide.",
          icon: Building2,
          url: "https://betopia.com",
          logo: null,
        },
        {
          name: "Bdcalling Enterprise",
          desc: "Global Trade & Logistics ensuring seamless supply chain and sourcing solutions.",
          icon: Truck,
          url: "https://bdcallingenterprise.com",
          logo: null,
        },
      ],
    },
  ],
};

// Institution Card Component
function InstitutionCard({ company, gradient }) {
  // Extract base color from gradient string for shadows/borders (simplified logic)
  const baseColor = gradient.includes("blue")
    ? "blue"
    : gradient.includes("purple")
    ? "purple"
    : gradient.includes("amber")
    ? "amber"
    : "emerald";

  return (
    <a
      href={company.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-full"
    >
      {/* Card Container - Light Theme */}
      <div
        className={`relative h-full bg-white border border-slate-200 rounded-3xl p-8 overflow-hidden transition-all duration-500 hover:border-${baseColor}-200 hover:shadow-2xl hover:shadow-${baseColor}-500/10 hover:-translate-y-2 flex flex-col`}
      >
        {/* Animated Gradient Border on Hover */}
        <div
          className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}
        ></div>

        {/* Top Glow Effect */}
        <div
          className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-all duration-700 rounded-full blur-3xl`}
        ></div>

        {/* Content */}
        <div className="relative z-10 flex-1 flex flex-col">
          {/* Logo / Icon Header */}
          <div className="flex items-start justify-between mb-8">
            <div
              className={`h-16 w-16 relative flex items-center justify-center rounded-2xl bg-${baseColor}-50 border border-${baseColor}-100 group-hover:scale-110 transition-transform duration-500`}
            >
              {company.logo ? (
                <div className="relative w-10 h-10">
                  <Image
                    src={company.logo}
                    alt={`${company.name} Logo`}
                    fill
                    className="object-contain"
                    onError={(e) => {
                      e.target.style.display = "none"; // Fallback to icon if logo fails
                    }}
                  />
                  {/* Fallback Icon (hidden if image loads, handled via CSS or state usually, but simpler here: just show icon if no logo provided in data) */}
                </div>
              ) : (
                <company.icon className={`w-8 h-8 text-${baseColor}-600`} />
              )}
            </div>

            <div
              className={`w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-gradient-to-r ${gradient} transition-all duration-300`}
            >
              <ExternalLink className="w-5 h-5" />
            </div>
          </div>

          {/* Name */}
          <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-700 transition-all duration-300">
            {company.name}
          </h3>

          {/* Description */}
          <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3 group-hover:text-slate-700 transition-colors duration-300">
            {company.desc}
          </p>

          {/* Visit Website Hint - Pushed to bottom */}
          <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-2 text-sm font-semibold text-slate-500 group-hover:text-${baseColor}-600 transition-colors duration-300">
            <span className={`group-hover:text-${baseColor}-600`}>
              Visit Website
            </span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </a>
  );
}

export default function InstitutionsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-24 pb-12 bg-slate-50 border-b border-slate-200">
        {/* Background Effects - Light Theme */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-50/50 rounded-full blur-3xl opacity-50"></div>
        </div>

        {/* Floating Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-slate-200 mb-10 animate-fade-in hover:border-indigo-300 transition-colors cursor-default">
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
            <span className="text-slate-900 text-xs font-bold tracking-[0.2em] uppercase">
              {INSTITUTIONS_DATA.hero.badge}
            </span>
            <Building2 className="w-4 h-4 text-indigo-500" />
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight mb-8 leading-[1.1] animate-fade-in">
            <span className="inline-block">
              {INSTITUTIONS_DATA.hero.title_start}
            </span>
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              {INSTITUTIONS_DATA.hero.title_highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-slate-600 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in mb-10">
            {INSTITUTIONS_DATA.hero.description}
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 animate-fade-in">
            <div className="text-center group p-4 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 transition-all">
              <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">
                19+
              </div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Companies
              </div>
            </div>
            <div className="text-center group p-4 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 transition-all">
              <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">
                4
              </div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Industries
              </div>
            </div>
            <div className="text-center group p-4 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 transition-all">
              <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">
                4000+
              </div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Employees
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- MAIN CONTENT ------------------- */}
      <section className="py-20 relative bg-white">
        <div className="container mx-auto px-4 max-w-7xl space-y-32">
          {INSTITUTIONS_DATA.categories.map((category, i) => (
            <div
              key={category.id}
              className="scroll-mt-32 relative"
              id={category.id}
            >
              {/* Category Header */}
              <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-slate-100">
                <div className="flex items-start gap-4">
                  {/* Icon with flat style */}
                  <div
                    className={`w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center flex-shrink-0`}
                  >
                    <category.icon className={`w-8 h-8 text-slate-700`} />
                  </div>

                  <div>
                    <h2
                      className={`text-3xl md:text-4xl font-black text-slate-900 mb-2`}
                    >
                      {category.title}
                    </h2>
                    <p className="text-slate-600 max-w-2xl text-lg">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Ventures Count Badge */}
                <div className="px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 flex-shrink-0">
                  <div className="text-slate-900 font-bold text-sm uppercase tracking-wider">
                    {category.companies.length}{" "}
                    {category.companies.length === 1 ? "Venture" : "Ventures"}
                  </div>
                </div>
              </div>

              {/* Companies Grid */}
              <div
                className={`grid gap-6 ${
                  category.companies.length === 1
                    ? "grid-cols-1 max-w-md"
                    : category.companies.length === 2
                    ? "grid-cols-1 md:grid-cols-2 max-w-3xl"
                    : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
                }`}
              >
                {category.companies.map((company, c) => (
                  <InstitutionCard
                    key={c}
                    company={company}
                    gradient={category.gradient}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </main>
  );
}
