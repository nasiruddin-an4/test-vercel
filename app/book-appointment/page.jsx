'use client';

import { useState, useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Calendar, Clock, MapPin, Video, CheckCircle2, User, Mail, Phone, Briefcase, MessageSquare, AlertCircle } from 'lucide-react';
import Swal from 'sweetalert2';
import { useSiteInfo } from '@/hooks/useSiteInfo';


export default function BookAppointment() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        organization: '',
        purpose: '',
        message: '',
        meetingType: 'Online',
        preferredTime: '',
    });
    const [loading, setLoading] = useState(false);
    const { siteInfo } = useSiteInfo();

    // Honeypot fields for spam protection
    const [honeypot, setHoneypot] = useState('');
    const [formLoadTime] = useState(Date.now());


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Honeypot spam detection
        // 1. If honeypot field has any value, it's a bot (humans can't see this field)
        // 2. If form was submitted in less than 3 seconds, likely a bot
        const timeTaken = (Date.now() - formLoadTime) / 1000;

        if (honeypot) {
            // Silently reject spam but show success to confuse bot
            setLoading(false);
            Swal.fire({
                title: 'Request Sent!',
                text: 'Your meeting request has been submitted successfully.',
                icon: 'success',
                confirmButtonColor: '#2563eb'
            });
            return;
        }

        if (timeTaken < 3) {
            // Form submitted too quickly, likely a bot
            setLoading(false);
            Swal.fire({
                title: 'Please wait',
                text: 'Please take your time to fill the form properly.',
                icon: 'warning',
                confirmButtonColor: '#2563eb'
            });
            return;
        }

        try {
            const res = await fetch('/api/appointment/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    _honeypot: honeypot, // Send to backend for additional validation
                    _formLoadTime: formLoadTime
                }),
            });
            console.log("res", res)
            if (res.ok) {
                Swal.fire({
                    title: 'Request Sent!',
                    text: 'Your meeting request has been submitted successfully. We will contact you soon.',
                    icon: 'success',
                    confirmButtonColor: '#2563eb'
                });
                setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    organization: '',
                    purpose: '',
                    message: '',
                    meetingType: 'Online',
                    preferredTime: '',
                });
                setHoneypot('');
                // Success case - do NOT throw error here
            } else {
                throw new Error('Failed to submit');
            }
        } catch (error) {
            console.error("Submit Error:", error);
            Swal.fire({
                title: 'Error!',
                text: error.message || 'Something went wrong. Please try again.',
                icon: 'error',
                confirmButtonColor: '#2563eb'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 text-slate-600 selection:bg-blue-100 selection:text-blue-900">
            <Navbar />

            <div className="pt-32 pb-20 px-6 lg:px-12 max-w-[1600px] mx-auto">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-widest mb-4">
                            <Calendar size={14} className="text-blue-500" />
                            <span>Schedule a Meeting</span>
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-2 tracking-wide leading-tight">
                            Request a <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">Meeting</span>
                        </h1>
                        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                            Please fill out the form below to request an appointment. My team will review your request and get back to you with a confirmed slot.
                        </p>
                    </div>

                    {/* Form Container */}
                    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
                        <div className="grid lg:grid-cols-5 h-full">
                            {/* Left Side - Info */}
                            <div className="hidden lg:block col-span-2 bg-slate-900 text-white p-10 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-blue-600/20 to-purple-600/20 z-0"></div>
                                <div className="relative z-10 h-full flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                                        <div className="space-y-6">
                                            <div className="flex items-start gap-4">
                                                <div className="p-3 rounded-lg bg-white/10">
                                                    <Mail size={20} className="text-blue-400" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Email</p>
                                                    <p className="text-sm font-medium">{siteInfo?.email || "contact@monirhossain.com"}</p>
                                                </div>

                                            </div>
                                            <div className="flex items-start gap-4">
                                                <div className="p-3 rounded-lg bg-white/10">
                                                    <MapPin size={20} className="text-blue-400" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Office</p>
                                                    <p className="text-sm font-medium">{siteInfo?.address || "Dhaka, Bangladesh"}</p>
                                                </div>

                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-12">
                                        <p className="text-slate-400 text-sm italic">
                                            "Time is the most valuable asset. Let's make the most of it together."
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side - Form */}
                            <div className="col-span-3 p-8 lg:p-12">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Honeypot field - hidden from humans, visible to bots */}
                                    <div
                                        aria-hidden="true"
                                        style={{
                                            position: 'absolute',
                                            left: '-9999px',
                                            opacity: 0,
                                            height: 0,
                                            overflow: 'hidden',
                                            pointerEvents: 'none'
                                        }}
                                    >
                                        <label htmlFor="website_url">Website URL (leave blank)</label>
                                        <input
                                            type="text"
                                            id="website_url"
                                            name="website_url"
                                            value={honeypot}
                                            onChange={(e) => setHoneypot(e.target.value)}
                                            tabIndex={-1}
                                            autoComplete="off"
                                        />
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name *</label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                                <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
                                                    placeholder="Enter Your Full Name"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address *</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                                <input required type="email" name="email" value={formData.email} onChange={handleChange}
                                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
                                                    placeholder="Enter Your Email Address"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone*</label>
                                            <div className="relative">
                                                <Phone className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                                <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
                                                    placeholder="Enter Your Phone Number"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Organization *</label>
                                            <div className="relative">
                                                <Briefcase className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                                <input required type="text" name="organization" value={formData.organization} onChange={handleChange}
                                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
                                                    placeholder="Enter Your Organization Name"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Purpose of Meeting *</label>
                                        <div className="relative">
                                            <AlertCircle className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                            <input required type="text" name="purpose" value={formData.purpose} onChange={handleChange}
                                                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
                                                placeholder="Enter Purpose of Meeting"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Meeting Type *</label>
                                            <div className="grid grid-cols-2 gap-3">
                                                <button type="button"
                                                    onClick={() => setFormData({ ...formData, meetingType: 'Online' })}
                                                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border font-bold text-sm transition-all ${formData.meetingType === 'Online' ? 'bg-blue-50 border-blue-500 text-blue-600' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'}`}
                                                >
                                                    <Video size={16} /> Online
                                                </button>
                                                <button type="button"
                                                    onClick={() => setFormData({ ...formData, meetingType: 'Physical' })}
                                                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border font-bold text-sm transition-all ${formData.meetingType === 'Physical' ? 'bg-blue-50 border-blue-500 text-blue-600' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300'}`}
                                                >
                                                    <MapPin size={16} /> Physical
                                                </button>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Preferred Time</label>
                                            <div className="relative">
                                                <Clock className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                                <input type="text" name="preferredTime" value={formData.preferredTime} onChange={handleChange}
                                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700"
                                                    placeholder="Enter Preferred Time"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Message *</label>
                                        <div className="relative">
                                            <MessageSquare className="absolute left-4 top-3.5 text-slate-400" size={18} />
                                            <textarea required name="message" value={formData.message} onChange={handleChange} rows="4"
                                                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-700 resize-none"
                                                placeholder="Enter Your Message"
                                            ></textarea>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl uppercase tracking-widest shadow-lg shadow-blue-500/30 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Submitting...
                                            </>
                                        ) : (
                                            <>
                                                Submit Request <ArrowRight size={18} />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

function ArrowRight({ size, className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    );
}
