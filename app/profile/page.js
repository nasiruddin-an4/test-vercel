"use client";

import React from "react";
import Image from "next/image";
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
  Calendar,
} from "lucide-react";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-20 bg-slate-50">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.05),transparent_70%)]"></div>
          <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[100px] mix-blend-multiply opacity-60"></div>
          <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[100px] mix-blend-multiply opacity-60"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-100 text-blue-600 text-sm font-semibold tracking-wider uppercase shadow-sm mb-6 animate-fade-in-up">
            <Users className="w-4 h-4" />
            <span>Profile Overview</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6 animate-fade-in-up delay-100 leading-tight">
            Muhammad <br className="md:hidden" /> Monir Hossain
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 font-light max-w-3xl mx-auto animate-fade-in-up delay-200">
            Founder & CEO –{" "}
            <span className="text-slate-900 font-medium">Betopia Group</span>
          </p>

          <div className="mt-12 flex flex-col md:flex-row justify-center gap-6 animate-fade-in-up delay-300">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
              <p className="text-slate-500 text-sm mb-2 uppercase tracking-wide font-semibold">
                Vision
              </p>
              <p className="text-slate-900 font-medium text-lg leading-snug">
                "To empower people and organizations to reach their highest
                potential."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- PROFILE DETAILS ------------------- */}
      <section className="py-20 relative bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Left Column: Image & Personal Details */}
            <div className="md:col-span-5 space-y-8 md:sticky md:top-32 h-fit">
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white">
                <Image
                  src="https://i.postimg.cc/hGVpQ9ws/ABP_7113_copy.jpg"
                  alt="Muhammad Monir Hossain"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <Quote className="w-8 h-8 text-white/90 mb-2 opacity-80" />
                  <p className="text-white italic text-sm font-medium leading-relaxed">
                    "Today’s challenges become tomorrow’s foundations for
                    success."
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-500" /> Core Belief
                </h3>
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-100">
                  <p className="text-amber-800 italic font-medium">
                    "Nothing is impossible for those who dare to dream big."
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Biography Content */}
            <div className="md:col-span-7 space-y-16">
              {/* Intro */}
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
                  About Muhammad Monir Hossain
                </h2>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Founder of 22 worldwide ventures,{" "}
                  <strong className="text-slate-900">
                    Muhammad Monir Hossain
                  </strong>
                  , is the man bringing Bangladesh to the world stage. From
                  industrial transformation to community empowerment, his life’s
                  work is dedicated to holding our country uphold through
                  sustainable growth and global leadership. Muhammad Monir
                  Hossain is more than a visionary leader;
                </p>
                <p className="text-slate-600 leading-relaxed text-lg">
                  He is a man on a mission to redefine how the world perceives
                  his nation. At the intersection of industrial transformation
                  and community empowerment, he stands as a primary catalyst in
                  bringing Bangladesh to the global stage.
                </p>
              </div>

              {/* Entrepreneurial Journey */}
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                  Entrepreneurial Journey
                </h2>

                <div className="relative pl-8 border-l-2 border-slate-100 space-y-12">
                  {/* 2013 */}
                  <div className="relative group">
                    <span className="absolute -left-[41px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-white border-4 border-slate-100 group-hover:border-blue-500 transition-colors z-10">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300 group-hover:bg-blue-600 transition-colors"></div>
                    </span>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-100">
                      <span className="text-blue-600 font-bold text-sm tracking-widest uppercase bg-blue-50 px-3 py-1 rounded-full mb-3 inline-block">
                        2013
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">
                        The Beginning
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        Began freelancing on global platforms like oDesk and
                        Elance. Despite facing repeated challenges, including
                        account suspensions and financial uncertainty, he
                        remained steadfast in his belief in continuous learning,
                        patience, and perseverance.
                      </p>
                    </div>
                  </div>

                  {/* 2014 */}
                  <div className="relative group">
                    <span className="absolute -left-[41px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-white border-4 border-slate-100 group-hover:border-purple-500 transition-colors z-10">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300 group-hover:bg-purple-600 transition-colors"></div>
                    </span>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:border-purple-100">
                      <span className="text-purple-600 font-bold text-sm tracking-widest uppercase bg-purple-50 px-3 py-1 rounded-full mb-3 inline-block">
                        2014
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">
                        Founding Bdcalling IT Ltd.
                      </h3>
                      <p className="text-slate-600 leading-relaxed">
                        Founded Bdcalling IT Ltd., which has since delivered
                        50,000+ projects across 47 countries. This early success
                        laid the foundation for the formation and expansion of
                        Betopia Group, marking a remarkable transition from
                        individual freelancer to global enterprise leader.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Betopia Group */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                  Betopia Group – Building a Global Enterprise
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  Betopia Group has grown into 22+ specialized ventures,
                  operating across technology, fintech, energy, supply chain,
                  education, and creative industries. Each business unit
                  operates with domain-specific expertise while contributing to
                  a unified global vision.
                </p>

                <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                  <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-wider text-center flex items-center justify-center gap-2">
                    <Building2 className="w-4 h-4 text-slate-400" />
                    Famous Ventures
                  </h4>
                  <div className="flex flex-wrap justify-center gap-3">
                    {[
                      "Bdcalling IT Ltd",
                      "Softvence",
                      "SM Technology",
                      "JVAI",
                      "Scaleup",
                      "Sparktech",
                      "Back Bencher Studio",
                      "Data Insight Ltd",
                    ].map((v, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 rounded-xl bg-white text-slate-700 text-sm font-medium border border-slate-200 shadow-sm hover:border-blue-200 hover:text-blue-600 hover:shadow-md transition-all cursor-default"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                  Education & Executive Development
                </h2>
                <p className="text-slate-600">
                  Mr. Hossain is a strong advocate of lifelong learning and
                  excellence. His belief:{" "}
                  <em>
                    “Education never ends. Continuous learning creates
                    continuous growth.”
                  </em>
                </p>

                <ul className="space-y-4">
                  {[
                    "Senior Executive Leadership Program (SELP) – Cornell University",
                    "CXO Strategy Conclave – Institute of Business Administration (IBA), University of Dhaka",
                    "B.Sc. in Computer Science & Engineering (CSE) – Dhaka University of Engineering & Technology (DUET)",
                    "Diploma in Computer Technology – Dhaka Polytechnic Institute (DPI)",
                  ].map((edu, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-emerald-200 transition-colors group"
                    >
                      <div className="p-2 bg-emerald-50 rounded-lg shrink-0 group-hover:bg-emerald-100 transition-colors">
                        <GraduationCap className="w-6 h-6 text-emerald-600" />
                      </div>
                      <span className="text-slate-700 font-medium pt-1">
                        {edu}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Leadership Partnership */}
              <div className="space-y-6 pt-6 border-t border-slate-100">
                <div className="flex items-start gap-6 bg-pink-50/50 p-8 rounded-3xl border border-pink-100">
                  <div className="p-3 bg-pink-100 rounded-2xl shrink-0">
                    <Heart className="w-8 h-8 text-pink-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-3">
                      Leadership Partnership
                    </h2>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Mr. Hossain is supported by his wife,{" "}
                      <strong className="text-slate-900">
                        Engineer Sabina Akter
                      </strong>
                      , who serves as the Chairperson of Betopia Group. She
                      plays a key role in corporate governance, strategic
                      leadership, and long-term vision development.
                    </p>
                    <div className="bg-white px-6 py-4 rounded-xl border border-pink-100 shadow-sm inline-block">
                      <p className="text-pink-600 italic font-medium">
                        “Success is never a solo journey, true strength lies in
                        walking forward together.”
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Values & Vision */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-500" /> Values &
                    Lifestyle
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Strongly family-oriented and values-driven",
                      "Disciplined approach to health, fitness, meditation",
                      "Passionate global traveler",
                      "Deep commitment to leadership development",
                    ].map((v, i) => (
                      <li
                        key={i}
                        className="text-slate-600 text-sm flex items-start gap-3 bg-slate-50 p-3 rounded-lg"
                      >
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 shrink-0 shadow-sm shadow-blue-500/50"></span>
                        {v}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-600" /> Long-Term
                    Vision
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Development of Betopia City",
                      "Establishing Betopia Group as world-class conglomerate",
                      "Creating thousands of empowered professionals",
                      "Inspiring the next generation of leaders",
                    ].map((v, i) => (
                      <li
                        key={i}
                        className="text-slate-600 text-sm flex items-start gap-3 bg-slate-50 p-3 rounded-lg"
                      >
                        <span className="w-2 h-2 bg-purple-600 rounded-full mt-1.5 shrink-0 shadow-sm shadow-purple-600/50"></span>
                        {v}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Job History */}
              <div className="pt-8 border-t border-slate-100 space-y-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-indigo-600" /> Professional
                  Job History
                </h2>
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-slate-900 font-bold text-lg">
                      NSE Corporation
                    </h4>
                    <p className="text-slate-500 text-sm font-medium">
                      Project Manager
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-indigo-700 text-sm font-bold bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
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
