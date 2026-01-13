'use client';

import {
    Briefcase,
    GraduationCap,
    Users,
    Lightbulb,
    Quote,
    Globe
} from 'lucide-react';
import Image from 'next/image';

const timeline = [
    {
        year: '2008 – 2013',
        role: 'Project Manager',
        company: 'NSE Corporation',
        description: 'Gained foundational experience in project management and corporate operations.'
    },
    {
        year: '2013',
        role: 'Freelancer',
        company: 'oDesk / Elance',
        description: 'Started the entrepreneurial journey. Despite account suspensions and challenges, persevered with continuous learning.'
    },
    {
        year: '2014',
        role: 'Founder',
        company: 'Bdcalling IT Ltd.',
        description: 'Founded the first major venture, delivering 50,000+ projects across 47 countries.'
    },
    {
        year: 'Present',
        role: 'Founder & CEO',
        company: 'Betopia Group',
        description: 'Leading a global conglomerate of 19+ ventures and 4,000+ professionals worldwide.'
    }
];

const credentials = [
    'Senior Executive Leadership Program (SELP) – Cornell University',
    'CXO Strategy Conclave – IBA, University of Dhaka',
    'B.Sc. in CSE – DUET',
    'Diploma in Computer Technology – Dhaka Polytechnic Institute'
];

export default function Entrepreneurship() {
    return (
        <section className="relative py-24 bg-slate-50 overflow-hidden text-slate-600">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-50/50 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* Header */}
                <div className="relative text-center max-w-3xl mx-auto mb-20 space-y-6 z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-200 bg-sky-50 text-sky-700 shadow-sm transition-transform hover:scale-105">
                        <Lightbulb className="w-4 h-4 text-sky-600" />
                        <span className="text-xs font-bold uppercase tracking-widest">Visionary Path</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1]">
                        Entrepreneurial <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Journey</span>
                    </h2>
                    <p className="text-lg leading-relaxed font-light text-slate-600">
                        “Today’s challenges become tomorrow’s foundations for success.”
                    </p>
                </div>

                {/* Layout Grid */}
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 relative z-10 items-start">

                    {/* Left Column: Timeline (7 cols) */}
                    <div className="lg:col-span-7 space-y-12">
                        <div className="relative border-l-2 border-slate-200 ml-4 space-y-12">
                            {timeline.map((item, index) => (
                                <div key={index} className="relative pl-12 group">
                                    {/* Dot */}
                                    <span className="absolute -left-[9px] top-6 w-5 h-5 rounded-full bg-white border-4 border-slate-300 group-hover:border-sky-500 group-hover:scale-110 transition-all duration-300 z-10"></span>

                                    {/* Content Card */}
                                    <div className="relative p-8 rounded-3xl bg-white border border-slate-200 hover:border-sky-200 transition-all duration-300 group-hover:-translate-y-1">
                                        <div className="absolute top-0 right-0 p-20 bg-gradient-to-bl from-sky-50/50 via-transparent to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                        <div className="relative z-10 space-y-4">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-sm font-bold text-slate-700 group-hover:bg-sky-50 group-hover:text-sky-700 group-hover:border-sky-100 transition-colors">
                                                <Briefcase className="w-4 h-4" />
                                                {item.year}
                                            </div>

                                            <div>
                                                <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                                                    {item.role}
                                                </h3>
                                                <p className="text-slate-500 font-medium">{item.company}</p>
                                            </div>

                                            <p className="text-slate-600 leading-relaxed font-light border-t border-slate-100 pt-4">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Education & Vision (5 cols) */}
                    <div className="lg:col-span-5 space-y-8 sticky top-32">

                        {/* Education Card */}
                        <div className="p-8 rounded-[2.5rem] bg-white border border-slate-200 hover:border-sky-200 transition-all duration-500 group">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-4 bg-sky-50 rounded-2xl border border-sky-100 group-hover:scale-110 transition-transform duration-300">
                                    <GraduationCap className="w-8 h-8 text-sky-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">Education & Development</h3>
                            </div>

                            <div className="space-y-6">
                                <ul className="space-y-0 relative">
                                    {/* Connecting Line */}
                                    <div className="absolute left-[11px] top-2 bottom-6 w-0.5 bg-slate-100"></div>

                                    {credentials.map((cred, i) => (
                                        <li key={i} className="flex gap-6 items-start pb-6 group/item relative">
                                            <div className="relative z-10 mt-1.5 w-6 h-6 rounded-full bg-white border-4 border-slate-100 group-hover/item:border-sky-500 transition-colors shrink-0"></div>
                                            <span className="text-xl leading-relaxed text-slate-600 font-medium group-hover/item:text-slate-900 transition-colors pt-1.5">{cred}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="pt-6 border-t border-slate-100">
                                    <p className="text-sky-700 text-sm font-semibold italic bg-sky-50 px-4 py-3 rounded-xl border border-sky-100">
                                        “Education never ends. Continuous learning creates continuous growth.”
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Vision Card */}
                        <div className="relative p-10 rounded-[2.5rem] bg-[#0F172A] overflow-hidden text-white shadow-2xl shadow-slate-900/20 group">
                            {/* Background Graphic */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.25),transparent_70%)] opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {/* Decorative dots */}
                            <div className="absolute bottom-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                                <div className="w-40 h-40 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                            </div>

                            <div className="relative z-10 space-y-8">
                                <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                                    <div className="p-3 bg-indigo-500/20 rounded-xl border border-indigo-500/30 group-hover:bg-indigo-500/30 transition-colors">
                                        <Globe className="w-8 h-8 text-indigo-300" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Long-Term Vision</h3>
                                </div>

                                <div className="space-y-3">
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-300 hover:translate-x-1">
                                        <h5 className="text-white font-bold mb-1 flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>
                                            Betopia City
                                        </h5>
                                        <p className="text-xs text-slate-300 pl-5 leading-relaxed">A future-ready smart city fostering innovation and entrepreneurship.</p>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-300 hover:translate-x-1">
                                        <h5 className="text-white font-bold mb-1 flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]"></div>
                                            Global Impact
                                        </h5>
                                        <p className="text-xs text-slate-300 pl-5 leading-relaxed">Creating thousands of empowered professionals across industries.</p>
                                    </div>
                                </div>

                                <p className="text-center text-white/90 font-bold text-lg pt-4 relative">
                                    <Quote className="w-10 h-10 text-indigo-400/20 absolute -top-6 -left-2 -z-10 transform -scale-x-100" />
                                    “Nothing is impossible for those who dare to dream big.”
                                </p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
