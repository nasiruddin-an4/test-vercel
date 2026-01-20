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
  GraduationCap,
  Heart,
  Target,
  Briefcase,
  MapPin,
  Sun,
  Award,
} from "lucide-react";
import Image from "next/image";

/* ------------------- DATA DEFINITION ------------------- */
const PROFILE_DATA = {
  hero: {
    badge: "Muhammad Monir Hossain",
    name: "How I Became an",
    company: "Entrepreneur",
    overview:
      "Points of failure were my stepping stones. Rejections were my lessons. This is the story of how a freelancer’s dream evolved into a global ecosystem.",
    sub_overview:
      "Guided by a purpose-led philosophy, he has built Betopia Group into a globally trusted organization employing 5,000+ professionals worldwide.",
    mission:
      "To empower people and organizations to reach their highest potential.",
  },
  journey: [
    {
      year: "2013",
      title: "The Freelancer's Beginning",
      subtitle: "Resilience & Grit",
      content:
        "Muhammad Monir Hossain began his professional journey in 2013 as an independent freelancer on global platforms such as oDesk and Elance. His early career was marked by operational challenges, account suspensions, and financial uncertainty. These experiences strengthened his commitment to resilience, continuous learning, patience, and long-term vision.",
      icon: Clock,
      color: "blue",
      quote: "Patience is power.",
    },
    {
      year: "2014",
      title: "Founding Bdcalling IT Ltd.",
      subtitle: "Structured Enterprise Development",
      content:
        "In 2014, he founded Bdcalling IT Ltd., his first formal company, marking the transition from individual freelancing to structured enterprise development. Bdcalling IT Ltd. served as the initial operational foundation and capability incubator for his future ventures.",
      icon: Rocket,
      color: "purple",
      quote: "Dream big, start small.",
    },
    {
      year: "Expansion",
      title: "Strategic Diversification",
      subtitle: "Building Specialized Ventures",
      content:
        "Following this, Muhammad Monir Hossain established multiple specialized companies, including Betopia Limited, Softvence, SM Technology, JVAI, Scaleup, Sparktech, and Back Bencher Studio. These ventures were strategically developed to address diverse global market needs and were later unified under a single holding structure - Betopia Group.",
      icon: TrendingUp,
      color: "pink",
      quote: "Innovation creates value.",
    },
    {
      year: "Today",
      title: "Global Execution",
      subtitle: "Standard of Excellence",
      content:
        "Collectively, through its 22+ Strategic Business Units (SBUs), Betopia Group has delivered 85,000+ projects across more than 80 countries. This phase marked a pivotal transformation from an individual freelancer to a scalable enterprise builder, laying the foundation for the institutional growth and global expansion of Betopia Group.",
      icon: Globe,
      color: "emerald",
      quote: "Today’s challenges become tomorrow’s foundations for success.",
    },
  ],
  ventures: [
    "Betopia Limited",
    "Bdcalling IT Ltd.",
    "Softvence",
    "SM Technology",
    "JVAI",
    "Scaleup",
    "Sparktech",
    "Back Bencher Studio",
  ],
  global: {
    description:
      "Through Betopia Limited, the Group is actively expanding operations across the United States, United Kingdom, Canada, Japan, Philippines, Brazil, and Eastern Europe.",
    pillars: [
      "Cloud Modernization & Managed Services",
      "Cybersecurity & Compliance Solutions",
      "Data, AI & Advanced Analytics Engineering",
      "B2B White-Label Technology & Enterprise Solutions",
    ],
  },
  education: {
    quote:
      "Education never ends. Continuous learning creates continuous growth.",
    items: [
      "Senior Executive Leadership Program (SELP) – Cornell University",
      "CXO Strategy Conclave – Institute of Business Administration (IBA), University of Dhaka",
      "Bachelor of Science in Computer Science & Engineering (CSE) – Dhaka University of Engineering & Technology (DUET)",
      "Diploma in Computer Technology – Dhaka Polytechnic Institute (DPI)",
      "School and College Education – Bangladesh",
    ],
  },
  leadership: {
    title: "Leadership Partnership",
    description:
      "Mr. Hossain is supported by his wife, Engineer Sabina Akter, who serves as the Chairperson of Betopia Group. She plays a key role in corporate governance, strategic oversight, and long-term vision execution. Together, they represent a modern, family-driven leadership model.",
    quote:
      "Success is never a solo journey; true strength lies in walking forward together.",
  },
  values: [
    "Strongly family-oriented and values-driven",
    "Disciplined approach to health, fitness, meditation, and personal well-being",
    "Passionate global traveler with deep cultural appreciation",
    "Deep commitment to leadership development, innovation, and talent empowerment",
  ],
  vision: {
    points: [
      "Development of Betopia City, a future-ready smart city",
      "Establishing Betopia Group as a world-class IT and industrial conglomerate",
      "Creating and empowering thousands of professionals across industries",
      "Inspiring the next generation to pursue global opportunities from Bangladesh",
    ],
    quote: "Nothing is impossible for those who dare to dream big.",
  },
  summary:
    "From humble beginnings as an independent freelancer to leading a global enterprise supported by 5,000+ professionals, Muhammad Monir Hossain, alongside Engineer Sabina Akter, exemplifies how vision, resilience, structured execution, and partnership can transform local ambition into sustained global impact - originating from Bangladesh and serving the world.",
};

export default function EntrepreneurPage() {
  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* ------------------- HERO SECTION (PROFILE OVERVIEW) ------------------- */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 pt-32">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.03),transparent_70%)]"></div>
          <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-indigo-50/50 rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 -left-20 w-[600px] h-[600px] bg-purple-50/50 rounded-full animate-pulse-slow delay-1000"></div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold tracking-[0.2em] uppercase shadow-sm mb-8 animate-fade-in hover:bg-white transition-colors cursor-default">
            <Building className="w-4 h-4" />
            <span>{PROFILE_DATA.hero.badge}</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 tracking-tight mb-8 leading-[1.1] animate-fade-in delay-100">
            {PROFILE_DATA.hero.name} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              {PROFILE_DATA.hero.company}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 font-light max-w-4xl mx-auto leading-relaxed animate-fade-in delay-200 mb-8">
            {PROFILE_DATA.hero.overview}
          </p>
        </div>
      </section>

      {/* ------------------- ENTREPRENEURIAL JOURNEY ------------------- */}
      <section className="py-32 relative bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Entrepreneurial Journey
            </h2>
            <div className="w-24 h-1 bg-indigo-600 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-24 relative">
            {/* Connector Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 hidden md:block"></div>

            {PROFILE_DATA.journey.map((item, i) => (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-20 items-center ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                } group`}
              >
                {/* Node */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-slate-100 ring-1 ring-slate-200 z-10 hidden md:flex items-center justify-center">
                  <div
                    className={`w-2 h-2 rounded-full bg-${item.color}-500 group-hover:scale-125 transition-transform duration-500`}
                  ></div>
                </div>

                {/* Card */}
                <div className="flex-1 w-full md:w-auto">
                  <div className="relative p-8 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 transition-all duration-300 shadow-sm hover:shadow-md group-hover:-translate-y-1">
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
                <div className="flex-1 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
