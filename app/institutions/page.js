"use client";

import React from "react";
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
  ArrowUpRight,
  Cloud,
  Palette,
  TrendingUp,
} from "lucide-react";

/* ------------------- DATA DEFINITION ------------------- */
const INSTITUTION_DATA = {
  hero: {
    badge: "Betopia Group",
    title_start: "Our Thriving",
    title_highlight: "Institutions",
    description:
      "A powerful network of specialized ventures delivering world-class excellence across Digital Solutions, Education, Energy, and Global Commerce.",
  },
  categories: [
    {
      id: "all_ventures",
      title: "Business Units",
      description: "Our specialized ventures operating globally.",
      companies: [
        {
          name: "Betopia Limited",
          desc: "Global Conglomerate HQ managing investments and strategic partnerships worldwide.",
          url: "https://betopia.com",
          logo: null,
          icon: Building2,
        },
        {
          name: "Bdcalling IT Ltd.",
          desc: "Premier IT Service Provider delivering end-to-end digital solutions globally.",
          url: "https://bdcalling.com",
          logo: "/logo/bdcalling.png",
          icon: Globe,
        },
        {
          name: "Softvence",
          desc: "Custom Software Development crafting enterprise-grade applications.",
          url: "https://softvence.com",
          logo: null,
          icon: Code2,
        },
        {
          name: "Sparktech",
          desc: "Innovative Tech Solutions pioneering IoT and hardware innovations.",
          url: "https://sparktech.com",
          logo: null,
          icon: Zap,
        },
        {
          name: "SM Technology",
          desc: "System Integration experts ensuring seamless network infrastructure.",
          url: "https://smtechnology.com",
          logo: null,
          icon: Layers,
        },
        {
          name: "JVAI",
          desc: "Artificial Intelligence Lab pushing boundaries in ML and AI research.",
          url: "https://jvai.com",
          logo: null,
          icon: Cpu,
        },
        {
          name: "ZenexCloud",
          desc: "Cloud Infrastructure providing scalable hosting and DevOps solutions.",
          url: "https://zenexcloud.com",
          logo: null,
          icon: Cloud,
        },
        {
          name: "Back Bencher Studio",
          desc: "Creative Design Agency crafting stunning visual experiences.",
          url: "https://backbencherstudio.com",
          logo: "/logo/backbencher.webp",
          icon: Palette,
        },
        {
          name: "ScaleUp",
          desc: "Business Growth Solutions accelerating startups and enterprises.",
          url: "https://scaleup.com",
          logo: null,
          icon: TrendingUp,
        },
        {
          name: "Bdcalling Academy",
          desc: "Professional IT Training Institute offering world-class certifications.",
          url: "https://bdcallingacademy.com",
          logo: "/logo/bdcalling.png",
          icon: GraduationCap,
        },
        {
          name: "Betopia PulseGrid",
          desc: "Renewable Energy Solutions providing sustainable power infrastructure.",
          url: "https://betopiapulsegrid.com",
          logo: null,
          icon: Zap,
        },
        {
          name: "Bdcalling Enterprise",
          desc: "Global Trade & Logistics ensuring seamless supply chain solutions.",
          url: "https://bdcallingenterprise.com",
          logo: "/logo/bdcalling.png",
          icon: Truck,
        },
      ],
    },
  ],
};

function InstitutionCard({ company }) {
  return (
    <a
      href={company.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-full"
    >
      <div className="relative h-full bg-white border border-slate-200 rounded-3xl p-8 transition-all duration-300 hover:border-indigo-200 hover:shadow-xl hover:-translate-y-1 flex flex-col">
        {/* Logo / Icon Area */}
        <div className="flex justify-between items-start mb-6">
          <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors overflow-hidden">
            {company.logo ? (
              <div className="relative w-12 h-12">
                <Image
                  src={company.logo}
                  alt={company.name}
                  fill
                  className="object-contain"
                />
              </div>
            ) : (
              <company.icon className="w-8 h-8 text-slate-500 group-hover:text-indigo-600 transition-colors" />
            )}
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {company.name}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">
          {company.desc}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-indigo-500 transition-colors">
            Visit Website
          </span>
        </div>
      </div>
    </a>
  );
}

export default function InstitutionsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-24 pb-12 bg-slate-50 border-b border-slate-200">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-50/50 rounded-full blur-3xl opacity-50"></div>
          {/* Floating Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 mb-8 shadow-sm">
            <Building2 className="w-4 h-4 text-indigo-500" />
            <span className="text-slate-900 text-xs font-bold tracking-[0.2em] uppercase">
              {INSTITUTION_DATA.hero.badge}
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
            {INSTITUTION_DATA.hero.title_start}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {INSTITUTION_DATA.hero.title_highlight}
            </span>
          </h1>

          <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
            {INSTITUTION_DATA.hero.description}
          </p>
        </div>
      </section>

      {/* ------------------- VENTURES GRID ------------------- */}
      <section className="py-20 relative bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          {INSTITUTION_DATA.categories.map((category) => (
            <div key={category.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.companies.map((company, index) => (
                  <InstitutionCard key={index} company={company} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
