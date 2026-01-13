'use client';

import { ArrowRight, Globe, Layers, Zap, Building, Briefcase, ShieldCheck, Database, Cloud } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Institution() {
    return (
        <section className="relative py-24 bg-white overflow-hidden">


            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* Left Content */}
                    <div className="w-full lg:w-1/2 space-y-10 relative z-10">

                        {/* Header */}
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 shadow-sm">
                                <Globe className="w-4 h-4 text-blue-600" />
                                <span className="text-xs font-bold uppercase tracking-widest">Global Impact</span>
                            </div>

                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1]">
                                From <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Bangladesh</span> to <br />
                                the World
                            </h2>
                        </div>

                        {/* Detailed Content */}
                        <div className="space-y-6">
                            <p className="text-lg lg:text-xl text-slate-600 leading-relaxed font-light border-l-4 border-amber-500/30 pl-6">
                                Betopia Group has grown into a powerhouse of specialized ventures across technology, fintech, energy, and education. Each unit contributes to a unified global vision with domain-specific excellence.
                            </p>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-6 pt-4">
                                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                                    <div className="space-y-2">
                                        <span className="block text-4xl font-bold text-amber-500 group-hover:scale-105 transition-transform origin-left">22+</span>
                                        <div className="flex items-center gap-2 text-slate-500 text-sm font-medium uppercase tracking-wide">
                                            <Briefcase className="w-4 h-4" />
                                            <span>Ventures</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                                    <div className="space-y-2">
                                        <span className="block text-4xl font-bold text-blue-600 group-hover:scale-105 transition-transform origin-left">5+</span>
                                        <div className="flex items-center gap-2 text-slate-500 text-sm font-medium uppercase tracking-wide">
                                            <Globe className="w-4 h-4" />
                                            <span>Countries</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Visual */}
                    <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end">

                        {/* Abstract shape Background */}
                        <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] z-0 text-slate-200">
                            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 w-full h-full opacity-60">
                                <path fill="currentColor" d="M41.8,-53.4C53.5,-45.5,61.9,-33.2,65.8,-19.9C69.7,-6.6,69.1,7.8,62.8,19.3C56.5,30.8,44.5,39.4,32.3,46.7C20.1,54,7.8,60,-3.3,64.5C-14.4,69,-28.5,72,-39.8,65.4C-51.1,58.8,-59.6,42.6,-64,27.1C-68.4,11.6,-68.8,-3.2,-63.3,-16.1C-57.8,-29,-46.5,-40,-34.2,-47.7C-21.9,-55.4,-8.6,-59.8,2.7,-63.5C14,-67.2,28.1,-70.2,41.8,-53.4Z" transform="translate(100 100) scale(1.1)" />
                            </svg>
                        </div>

                        {/* Image Frame */}
                        <div className="relative z-10 w-full max-w-sm lg:max-w-md aspect-[3/4] group">
                            {/* Decorative Frame Border */}
                            <div className="absolute -inset-4 border-2 border-slate-200 rounded-[2rem] z-0 transform rotate-2 transition-transform duration-500 group-hover:rotate-1"></div>

                            <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src="https://i.postimg.cc/2ySwtg5G/ABP_7119_copy2.jpg"
                                    alt="Mr. Monir Hossain"
                                    fill
                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                            </div>

                            {/* Floating Elements on Image */}
                            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] p-4 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-xl flex items-center gap-4 animate-float">
                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                    <Globe className="w-6 h-6 text-blue-600" />
                                </div>
                                <div>
                                    <span className="block text-slate-900 font-bold text-sm">Global Enterprise</span>
                                    <span className="block text-xs text-slate-500 font-medium mt-0.5">Expanding Horizons Daily</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
