'use client';

import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { Calendar, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { InlineWidget } from 'react-calendly';

// CONSTANTS - USER TO UPDATE THIS
const CALENDLY_URL = "https://calendly.com/nasiruddin-an4/30min"; // Put your actual Calendly URL here (e.g., https://calendly.com/username)

export default function BookAppointment() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <main className="min-h-screen bg-[#0a0e27] text-slate-200 selection:bg-indigo-500/30">
            <Navbar />

            <div className="pt-32 pb-20 px-6 lg:px-12 max-w-[1600px] mx-auto">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in">
                        <Calendar size={14} />
                        <span>Schedule a Meeting</span>
                    </div>

                    <h1 className="text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
                        Book an <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Appointment</span>
                    </h1>

                    <p className="text-slate-400 text-lg leading-relaxed">
                        Select a convenient time for us to connect. My calendar is always up to date.
                        Looking forward to our conversation.
                    </p>
                </div>

                {/* Calendar Container */}
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="relative bg-[#0f1535] border border-indigo-500/20 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-900/20">
                        {/* Loading State */}
                        {!mounted && (
                            <div className="min-h-[700px] flex items-center justify-center">
                                <div className="animate-pulse flex flex-col items-center gap-4">
                                    <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin"></div>
                                    <span className="text-indigo-400 font-medium">Loading Calendar...</span>
                                </div>
                            </div>
                        )}

                        {/* Calendly Widget */}
                        {mounted && (
                            <InlineWidget
                                url={CALENDLY_URL}
                                styles={{
                                    height: '700px',
                                    width: '100%',
                                }}
                                pageSettings={{
                                    backgroundColor: '0f1535',
                                    hideEventTypeDetails: false,
                                    hideLandingPageDetails: false,
                                    primaryColor: '6366f1',
                                    textColor: 'ffffff'
                                }}
                            />
                        )}
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                        {[
                            {
                                icon: <Clock className="text-indigo-400" size={24} />,
                                title: "Flexible Scheduling",
                                desc: "Real-time availability updates automatically."
                            },
                            {
                                icon: <CheckCircle2 className="text-emerald-400" size={24} />,
                                title: "Instant Confirmation",
                                desc: "Automated calendar invites sent to your email."
                            },
                            {
                                icon: <Calendar className="text-purple-400" size={24} />,
                                title: "Seamless Integration",
                                desc: "Connects directly with my professional calendar."
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-start gap-4 hover:bg-white/10 transition-colors group">
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                                    <p className="text-slate-400 text-sm">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
