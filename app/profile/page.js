"use client";

import React, { useState, useEffect } from "react";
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
  Loader2,
} from "lucide-react";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [journey, setJourney] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, journeyRes] = await Promise.all([
          fetch("/api/admin/profile"),
          fetch("/api/admin/journey"),
        ]);

        const profileResult = await profileRes.json();
        const journeyResult = await journeyRes.json();

        if (profileResult.success) setProfile(profileResult.data);
        if (journeyResult.success) setJourney(journeyResult.data);
      } catch (error) {
        console.error("Failed to fetch profile data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">
          Synchronizing Identity...
        </p>
      </div>
    );
  }

  // Fallback if APIs fail (shouldn't happen with default data in API)
  if (!profile || !journey) return null;

  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-32 pb-20 bg-slate-50">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.05),transparent_70%)]"></div>
          <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[100px] mix-blend-multiply opacity-60"></div>
          <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[100px] mix-blend-multiply opacity-60"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-100 text-blue-600 text-sm font-semibold tracking-wider uppercase shadow-sm mb-6">
            <Users className="w-4 h-4" />
            <span>Profile Overview</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
            {profile.name}
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 font-light max-w-3xl mx-auto">
            {profile.role.split("–")[0]} –{" "}
            <span className="text-slate-900 font-medium">
              {profile.role.split("–")[1] || "Betopia Group"}
            </span>
          </p>

          <div className="mt-12 flex flex-col md:flex-row justify-center gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300">
              <p className="text-slate-500 text-sm mb-2 uppercase tracking-wide font-semibold">
                Vision
              </p>
              <p className="text-slate-900 font-medium text-lg leading-snug italic">
                "{profile.visionQuote || journey.vision?.quote}"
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
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white bg-slate-100">
                {profile.avatar && (
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    fill
                    className="object-cover object-top"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <Quote className="w-8 h-8 text-white/90 mb-2 opacity-80" />
                  <p className="text-white italic text-sm font-medium leading-relaxed">
                    "{profile.journeyQuote || journey.header?.subtitle}"
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-500" /> Core Belief
                </h3>
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-100 font-bold italic">
                  <p className="text-amber-800">
                    "{profile.beliefQuote || journey.vision?.quote}"
                  </p>
                </div>
              </div>

              {/* Contact Quick Info */}
              <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  {profile.location || "Dhaka, Bangladesh"}
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={profile.social?.linkedin}
                    target="_blank"
                    className="p-2 bg-white rounded-lg border border-slate-200 text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Biography Content */}
            <div className="md:col-span-7 space-y-16">
              {/* Intro */}
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
                  About {profile.name}
                </h2>
                <div className="text-slate-600 leading-relaxed text-lg whitespace-pre-wrap">
                  {profile.bio}
                </div>
              </div>

              {/* Entrepreneurial Journey */}
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                  Entrepreneurial Journey
                </h2>

                <div className="relative pl-8 border-l-2 border-slate-100 space-y-12">
                  {journey.timeline?.map((item, index) => (
                    <div key={index} className="relative group">
                      <span className="absolute -left-[41px] top-1 flex items-center justify-center w-8 h-8 rounded-full bg-white border-4 border-slate-100 group-hover:border-blue-500 transition-colors z-10">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-300 group-hover:bg-blue-600 transition-colors"></div>
                      </span>
                      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-100">
                        <span className="text-blue-600 font-bold text-sm tracking-widest uppercase bg-blue-50 px-3 py-1 rounded-full mb-3 inline-block">
                          {item.year}
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          {item.role}
                        </h3>
                        <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-3">
                          {item.company}
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Betopia Group Ventures */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                  Enterprise Leadership
                </h2>
                <p className="text-slate-600 leading-relaxed italic border-l-4 border-blue-100 pl-4 py-2">
                  Overseeing a diverse portfolio of specialized ventures
                  operating across technology, fintech, energy, and education.
                  Each unit contributes to a unified global vision of
                  sustainable excellence.
                </p>

                <div className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100">
                  <h4 className="text-slate-900 font-black mb-6 text-[10px] uppercase tracking-[0.2em] text-center flex items-center justify-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-600" />
                    Strategic Portfolio
                  </h4>
                  <div className="flex flex-wrap justify-center gap-3">
                    {profile.ventures?.map((v, i) => (
                      <span
                        key={i}
                        className="px-5 py-2.5 rounded-xl bg-white text-slate-700 text-xs font-black border border-slate-200 shadow-sm hover:border-blue-600 hover:text-blue-600 hover:shadow-md transition-all cursor-default uppercase tracking-widest"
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
                  Academic Foundation
                </h2>
                <p className="text-slate-600 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100/50">
                  <Quote className="w-4 h-4 text-emerald-400 mb-2" />
                  <em className="font-medium text-emerald-900 italic">
                    "{profile.academics?.quote || journey.education?.quote}"
                  </em>
                </p>

                <ul className="grid grid-cols-1 gap-4">
                  {(
                    profile.academics?.credentials ||
                    journey.education?.credentials ||
                    []
                  ).map((edu, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-emerald-200 transition-colors group"
                    >
                      <div className="p-3 bg-emerald-50 rounded-xl shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all text-emerald-600">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <span className="text-slate-700 font-bold text-sm pt-2 leading-relaxed tracking-tight group-hover:text-slate-900">
                        {edu}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Leadership Partnership */}
              {profile.partnership && (
                <div className="space-y-6 pt-6 border-t border-slate-100">
                  <div className="flex flex-col sm:flex-row items-start gap-8 bg-pink-50/40 p-10 rounded-[3rem] border border-pink-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100/50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
                    <div className="p-4 bg-pink-100 rounded-[2rem] shrink-0 shadow-lg shadow-pink-200/50">
                      <Heart className="w-10 h-10 text-pink-500" />
                    </div>
                    <div className="relative z-10">
                      <h2 className="text-2xl font-black text-slate-900 mb-1">
                        Leadership Alignment
                      </h2>
                      <p className="text-pink-600 font-black text-[10px] uppercase tracking-[0.2em] mb-4">
                        {profile.partnership.name} // {profile.partnership.role}
                      </p>
                      <p className="text-slate-600 leading-relaxed mb-6 font-medium text-lg">
                        {profile.partnership.description}
                      </p>
                      <div className="bg-white/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-pink-100 shadow-sm inline-block">
                        <p className="text-pink-600 italic font-black text-sm">
                          “{profile.partnership.bio}”
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Long-Term Vision */}
              <div className="pt-6 border-t border-slate-100 space-y-8">
                <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-indigo-600" />
                  Global Future Horizon
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(profile.visionItems || journey.vision?.items || []).map(
                    (v, i) => (
                      <div
                        key={i}
                        className="bg-slate-900 p-6 rounded-[2.5rem] border border-white/5 shadow-xl group hover:scale-[1.02] transition-transform"
                      >
                        <h4 className="text-white font-black text-sm mb-2 flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${v.color === "emerald" ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" : v.color === "rose" ? "bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.5)]" : v.color === "amber" ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]" : "bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]"}`}
                          ></div>
                          {v.title}
                        </h4>
                        <p className="text-slate-400 text-xs font-medium leading-relaxed">
                          {v.description}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
