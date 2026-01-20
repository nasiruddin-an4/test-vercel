'use client';

import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Calendar, Newspaper, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function News() {
    const [newsItems, setNewsItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const sliderRef = useRef(null);

    const scrollSlider = (direction) => {
        if (sliderRef.current) {
            const scrollAmount = window.innerWidth * 0.85; // Scroll by roughly one card width
            sliderRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await fetch('/api/admin/news');
                const result = await res.json();
                if (result.success) {
                    // Sort by date descending (latest first)
                    const sortedNews = result.data.sort((a, b) => {
                        return new Date(b.date) - new Date(a.date);
                    });
                    // Get latest 3
                    setNewsItems(sortedNews.slice(0, 3));
                }
            } catch (error) {
                console.error("Failed to fetch news:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchNews();
    }, []);

    if (loading) return null;
    if (newsItems.length === 0) return null;

    return (
        <section className="relative py-24 bg-white overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 mb-12 lg:mb-16">
                    <div className="max-w-2xl space-y-4 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-700 shadow-sm transition-transform hover:scale-105">
                            <Newspaper className="w-4 h-4 text-slate-600" />
                            <span className="text-xs font-bold uppercase tracking-widest">Latest Updates</span>
                        </div>
                        <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-[1.1]">
                            News & <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600">Insights</span>
                        </h2>
                    </div>

                    <Link href="/news" className="hidden md:flex group items-center gap-2 text-slate-600 font-semibold hover:text-blue-600 transition-colors border-b-2 border-transparent hover:border-blue-600 pb-0.5">
                        <span>View All News</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* News Grid */}
                <div ref={sliderRef} className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide pb-8 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
                    {newsItems.map((item) => {
                        const detailLink = (item.externalLink && (item.externalLink.startsWith('http') || item.externalLink.startsWith('https')))
                            ? item.externalLink
                            : `/news/${item._id}`;

                        return (
                            <Link
                                key={item._id}
                                href={detailLink}
                                className="min-w-[85vw] md:min-w-0 snap-center group bg-white border border-slate-200 rounded-[1rem] overflow-hidden hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full cursor-pointer"
                            >
                                {/* Image Container */}
                                <div className="relative aspect-16/10 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm">
                                            {item.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-1">
                                    <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold mb-4 uppercase tracking-wide">
                                        <Calendar className="w-4 h-4 text-blue-500" />
                                        <span>{item.date}</span>
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 leading-tight group-hover:text-blue-700 transition-colors">
                                        {item.title}
                                    </h3>

                                    <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
                                        {item.summary}
                                    </p>

                                    <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                                        <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors group/link">
                                            Read Story <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                        </span>
                                        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all duration-300 transform group-hover:rotate-45">
                                            <ArrowRight className="w-4 h-4" />
                                        </div>
                                    </div>

                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Mobile Slider Controls */}
                <div className="flex md:hidden items-center justify-center gap-4 mt-2">
                    <button
                        onClick={() => scrollSlider('left')}
                        className="group p-3 rounded-full bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white transition-all duration-300 shadow-sm active:scale-95"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-0.5" />
                    </button>

                    <button
                        onClick={() => scrollSlider('right')}
                        className="group p-3 rounded-full bg-slate-100 hover:bg-blue-600 text-slate-600 hover:text-white transition-all duration-300 shadow-sm active:scale-95"
                        aria-label="Next slide"
                    >
                        <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                </div>

                {/* Mobile View All Button */}
                <div className="mt-4 flex justify-center md:hidden">
                    <Link href="/news" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-semibold shadow-lg hover:bg-blue-700 hover:shadow-blue-500/25 transition-all duration-300 w-full max-w-xs">
                        <span>View All News</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
