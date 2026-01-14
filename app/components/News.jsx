'use client';

import { ArrowRight, Calendar, ExternalLink, Newspaper, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const NEWS_DATA = [
    {
        id: 1,
        title: "Betopia Group Expands Operations to Eastern Europe",
        category: "Global Expansion",
        date: "March 12, 2024",
        readTime: "5 min read",
        excerpt: "Marking a significant milestone in our global growth strategy, Betopia Group opens its new regional headquarters in Poland to serve the European market.",
        image: "https://i.postimg.cc/v8pRnvSY/news2.webp",
    },
    {
        id: 2,
        title: "Mr. Monir Hossain Receives 'Tech Entrepreneur of the Year' Award",
        category: "Awards & Recognition",
        date: "February 28, 2024",
        readTime: "3 min read",
        excerpt: "Recognized for his outstanding contribution to the IT export sector and digital transformation of Bangladesh's economy.",
        image: "https://i.postimg.cc/nV68m1wc/news4.webp",
    },
    {
        id: 3,
        title: "Launch of Monir Foundation's Digital Literacy Program",
        category: "CSR Initiative",
        date: "January 15, 2024",
        readTime: "4 min read",
        excerpt: "A nationwide initiative aiming to provide free computer education to 10,000 students in rural areas over the next two years.",
        image: "https://i.postimg.cc/WpQRZ7fs/news1.webp",
    },
];

// Get latest 3 news items
const newsItems = NEWS_DATA.slice(0, 3);

export default function News() {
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
                        <h2 className="text-4xl lg:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1]">
                            News & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Insights</span>
                        </h2>
                    </div>

                    <Link href="/news" className="hidden md:flex group items-center gap-2 text-slate-600 font-semibold hover:text-blue-600 transition-colors border-b-2 border-transparent hover:border-blue-600 pb-0.5">
                        <span>View All News</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* News Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {newsItems.map((item) => (
                        <div key={item.id} className="group bg-white border border-slate-200 rounded-[1rem] overflow-hidden hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">

                            {/* Image Container */}
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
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
                                    <Link href={`/news/${item.id}`}>{item.title}</Link>
                                </h3>

                                <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
                                    {item.excerpt}
                                </p>

                                <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                                    <Link href={`/news/${item.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors group/link">
                                        Read Story <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                                    </Link>
                                    <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 transform group-hover:rotate-45">
                                        <ExternalLink className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                {/* Mobile View All Button */}
                <div className="mt-12 flex justify-center md:hidden">
                    <Link href="#" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white font-semibold shadow-lg hover:bg-blue-700 hover:shadow-blue-500/25 transition-all duration-300 w-full max-w-xs">
                        <span>View All News</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

            </div>
        </section>
    );
}
