'use client';

import { use, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, Play, Cpu, Heart, Briefcase, Globe, ArrowRight, Activity, Loader2 } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function LifestyleDetail({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { id } = params;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await fetch(`/api/admin/lifestyle?id=${id}`);
        const result = await res.json();
        if (result.success) {
          setData(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch lifestyle detail:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">Loading Experience...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-800 mb-4">Experience Not Found</h1>
            <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-full">Return Home</Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <Image src={data.image} alt={data.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-linear-to-t from-white via-white/20 to-transparent"></div>
        <div className="absolute inset-0 bg-slate-900/40"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl pt-20">
          <Link href="/#lifestyle" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors text-sm font-medium uppercase tracking-widest">
            <ChevronLeft className="w-4 h-4" /> Back to Lifestyle
          </Link>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-4 drop-shadow-2xl">
            {data.title.toUpperCase()}
          </h1>
          <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Content Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="md:w-1/3 sticky top-32">
              <div className="space-y-6">
                <div className="p-8 bg-slate-50 rounded-4xl border border-slate-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg shadow-blue-200">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-2">Focus Area</h3>
                  <p className="font-bold text-slate-900">{data.title}</p>
                </div>

                <div className="p-8 bg-slate-900 rounded-4xl text-white">
                  <Globe className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Global Vision</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Exploring the intersections of leadership, community, and innovation to create sustainable impact.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
                The Story
              </h2>
              <div className="text-slate-600 leading-relaxed text-xl whitespace-pre-wrap selection:bg-blue-100 selection:text-blue-900">
                {data.description}
              </div>

              <div className="mt-16 p-10 bg-blue-50/50 rounded-4xl border border-blue-100/50">
                <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Core Intentions
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Strategic leadership development",
                    "Community-focused innovation",
                    "Sustainable growth patterns",
                    "Global network integration"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-blue-800/70 py-2 border-b border-blue-100/50">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                      <span className="text-sm font-medium italic">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Impact */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-video rounded-4xl overflow-hidden shadow-2xl group">
              <Image src={data.image} alt="Detail" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-slate-900/20"></div>
            </div>
            <div className="flex flex-col justify-center space-y-6">
              <h2 className="text-4xl font-bold tracking-tight text-slate-900">Visual Resonance</h2>
              <p className="text-slate-500 leading-relaxed text-lg italic">
                "Every image captures a moment of alignment between vision and reality. It's not just a snapshot, but a testimony to the path we've chosen."
              </p>
              <div className="flex gap-4">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex-1">
                  <p className="text-3xl font-black text-blue-600">22+</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Ventures</p>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 flex-1">
                  <p className="text-3xl font-black text-blue-600">65+</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Awards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
