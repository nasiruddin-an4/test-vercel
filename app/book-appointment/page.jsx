'use client';

import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { Calendar, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { InlineWidget } from 'react-calendly';

// CONSTANTS - USER TO UPDATE THIS
const CALENDLY_URL = "https://calendly.com/nasiruddin-an4/30min";

export default function BookAppointment() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <main className="min-h-screen bg-white text-slate-600 selection:bg-blue-100 selection:text-blue-900">
            <Navbar />

            <div className="pt-32 pb-20 px-6 lg:px-12 max-w-[1600px] mx-auto">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-widest mb-6 animate-fade-in">
                        <Calendar size={14} className="text-blue-500" />
                        <span>Schedule a Meeting</span>
                    </div>

                    <h1 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                        Book an <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Appointment</span>
                    </h1>

                    <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto">
                        Select a convenient time for us to connect. My calendar is always up to date.
                        Looking forward to our conversation.
                    </p>
                </div>

                {/* Calendar Container */}
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="relative bg-white border border-slate-200 rounded-3xl overflow-hidden">
                        {/* Loading State */}
                        {!mounted && (
                            <div className="min-h-[700px] flex items-center justify-center">
                                <div className="animate-pulse flex flex-col items-center gap-4">
                                    <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-blue-500 animate-spin"></div>
                                    <span className="text-slate-400 font-medium">Loading Calendar...</span>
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
                                    backgroundColor: 'ffffff',
                                    hideEventTypeDetails: false,
                                    hideLandingPageDetails: false,
                                    primaryColor: '2563eb',
                                    textColor: '1e293b'
                                }}
                            />
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
