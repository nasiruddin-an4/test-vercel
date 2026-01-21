"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Building2,
  ArrowUpRight,
  Loader2,
} from "lucide-react";

/* ------------------- HERO DATA ------------------- */
const HERO_DATA = {
  badge: "Betopia Group",
  title_start: "Our Thriving",
  title_highlight: "Institutions",
  description:
    "A powerful network of specialized ventures delivering world-class excellence across Digital Solutions, Education, Energy, and Global Commerce.",
};

function InstitutionCard({ company }) {
  return (
    <a
      href={company.websiteUrl || "https://betopiagroup.com/"}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-full"
    >
      <div className="relative h-full bg-white border border-slate-200 rounded-3xl p-8 transition-all duration-300 hover:border-indigo-200 hover:shadow-xl hover:-translate-y-1 flex flex-col items-center text-center">
        {/* Logo / Icon Area */}
        <div className="w-full h-24 mb-6 relative flex items-center justify-center p-2">
          {company.logoUrl ? (
            <div className="relative w-full h-full">
              <Image
                src={company.logoUrl}
                alt={company.name}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-colors mx-auto">
              <Building2 className="w-10 h-10 text-slate-500 group-hover:text-indigo-600 transition-colors" />
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {company.name}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {company.description}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-100 w-full flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-indigo-500 transition-colors">
          <span>Visit Website</span>
          <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </a>
  );
}

function InstitutionCardSkeleton() {
  return (
    <div className="relative h-full bg-white border border-slate-200 rounded-3xl p-8 animate-pulse">
      <div className="w-full h-24 mb-6 bg-slate-100 rounded-xl"></div>
      <div className="h-6 bg-slate-100 rounded-lg w-3/4 mx-auto mb-3"></div>
      <div className="space-y-2">
        <div className="h-4 bg-slate-100 rounded w-full"></div>
        <div className="h-4 bg-slate-100 rounded w-5/6 mx-auto"></div>
      </div>
      <div className="mt-6 pt-4 border-t border-slate-100">
        <div className="h-4 bg-slate-100 rounded w-24"></div>
      </div>
    </div>
  );
}

export default function InstitutionsPage() {
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInstitutions = async () => {
      try {
        const res = await fetch('/api/admin/institutions');
        const data = await res.json();
        if (data.success) {
          // Filter only active institutions
          const activeInstitutions = data.data.filter(inst => inst.isActive !== false);
          setInstitutions(activeInstitutions);
        } else {
          setError('Failed to load institutions');
        }
      } catch (err) {
        console.error('Error fetching institutions:', err);
        setError('Failed to load institutions');
      } finally {
        setLoading(false);
      }
    };

    fetchInstitutions();
  }, []);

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
              {HERO_DATA.badge}
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
            {HERO_DATA.title_start}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {HERO_DATA.title_highlight}
            </span>
          </h1>

          <p className="text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
            {HERO_DATA.description}
          </p>
        </div>
      </section>

      {/* ------------------- VENTURES GRID ------------------- */}
      <section className="py-20 relative bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, index) => (
                <InstitutionCardSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Unable to load institutions</h3>
              <p className="text-slate-500">Please try again later.</p>
            </div>
          ) : institutions.length === 0 ? (
            <div className="text-center py-20">
              <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No institutions found</h3>
              <p className="text-slate-500">Check back soon for updates.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {institutions.map((company) => (
                <InstitutionCard key={company._id} company={company} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
