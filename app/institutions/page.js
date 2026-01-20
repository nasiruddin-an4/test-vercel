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
  Database,
  Flame,
  Home,
  Sprout,
  Rocket,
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
          url: "https://betopiagroup.com/",
          logo: "/logo/GroupLogo@4x.png",
          icon: Building2,
        },
        {
          name: "Softvence",
          desc: "Custom Software Development crafting enterprise-grade applications.",
          url: "https://softvence.agency/",
          logo: "/logo/softvence@4x.png",
          icon: Code2,
        },
        {
          name: "Sparktech",
          desc: "Innovative Tech Solutions pioneering IoT and hardware innovations.",
          url: "https://www.sparktech.agency/",
          logo: "/logo/sparktechAgency@4x.png",
          icon: Zap,
        },
        {
          name: "SM Technology",
          desc: "System Integration experts ensuring seamless network infrastructure.",
          url: "https://smtech24.com/",
          logo: "/logo/smTechonology@4x.png",
          icon: Layers,
        },
        {
          name: "JVAI",
          desc: "Artificial Intelligence Lab pushing boundaries in ML and AI research.",
          url: "https://joinventureai.com/",
          logo: "/logo/JVai@4x.png",
          icon: Cpu,
        },
        {
          name: "ZenexCloud",
          desc: "Cloud Infrastructure providing scalable hosting and DevOps solutions.",
          url: "https://zenexcloud.com/",
          logo: "/logo/zenexcloud@4x.png",
          icon: Cloud,
        },
        {
          name: "Back Bencher Studio",
          desc: "Creative Design Agency crafting stunning visual experiences.",
          url: "https://backbencher.studio/",
          logo: "/logo/backBencherStudio@4x.png",
          icon: Palette,
        },
        {
          name: "ScaleUp",
          desc: "Business Growth Solutions accelerating startups and enterprises.",
          url: "https://scaleupadsagency.com/",
          logo: "/logo/scaleUp@4x.png",
          icon: TrendingUp,
        },
        {
          name: "Bdcalling Academy",
          desc: "Professional IT Training Institute offering world-class certifications.",
          url: "https://bdcalling.com/",
          logo: "/logo/BDcallingAcademy@4x.png",
          icon: GraduationCap,
        },
        {
          name: "Betopia PulseGrid",
          desc: "Renewable Energy Solutions providing sustainable power infrastructure.",
          url: "https://betopiapulsegrid.com/",
          logo: "/logo/pulseGrid@4x.png",
          icon: Zap,
        },
        {
          name: "Bdcalling Enterprise",
          desc: "Global Trade & Logistics ensuring seamless supply chain solutions.",
          url: "https://bdcallingenterprise.com/",
          logo: "/logo/bdcallingEnterprise@4x.png",
          icon: Truck,
        },
        {
          name: "Data Insight",
          desc: "Turning core data into actionable business intelligence and strategy.",
          url: "#",
          logo: "/logo/dataInsight@4x.png",
          icon: Database,
        },
        {
          name: "Fire AI",
          desc: "Next-gen AI solutions ensuring safety and intelligent automation.",
          url: "#",
          logo: "/logo/fireAi@4x.png",
          icon: Flame,
        },
        {
          name: "Clay Stone",
          desc: "Real Estate & Construction building foundations for the future.",
          url: "https://claystonebd.com/",
          logo: "/logo/clayStone@4x.png",
          icon: Home,
        },
        {
          name: "Opsoriegro",
          desc: "Modern agricultural solutions and sustainable food supply chains.",
          url: "#",
          logo: "/logo/opsoriegro@4x.png",
          icon: Sprout,
        },
        {
          name: "Pixelors Studio",
          desc: "Visual storytelling and animation studio bringing ideas to life.",
          url: "https://pixelora.studio/",
          logo: "/logo/pixelorsStudio@4x.png",
          icon: Palette,
        },
        {
          name: "BeUp",
          desc: "Lifestyle & Motivation platform empowering personal growth.",
          url: "#",
          logo: "/logo/beUp@4x.png",
          icon: Rocket,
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
      <div className="relative h-full bg-white border border-slate-200 rounded-3xl p-8 transition-all duration-300 hover:border-indigo-200 hover:shadow-xl hover:-translate-y-1 flex flex-col items-center text-center">
        {/* Logo / Icon Area */}
        <div className="w-full h-24 mb-6 relative flex items-center justify-center p-2">
          {company.logo ? (
            <div className="relative w-full h-full">
              <Image
                src={company.logo}
                alt={company.name}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors mx-auto">
              <company.icon className="w-10 h-10 text-slate-500 group-hover:text-indigo-600 transition-colors" />
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {company.name}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {company.desc}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-100 w-full flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-indigo-500 transition-colors">
          <span>Visit Website</span>
          <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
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
