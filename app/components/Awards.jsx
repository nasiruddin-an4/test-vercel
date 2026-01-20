'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowLeft, Trophy, Star, Medal, Crown, Play } from 'lucide-react';

const awardsData = [
    {
        id: 1,
        year: '2023',
        title: 'Lifetime Achievement Award in Technology & Innovation',
        description: 'Honored for revolutionizing the IT landscape of Bangladesh and creating employment for thousands.',
        image: 'https://i.postimg.cc/GtRF0Vm3/a1.jpg',
        category: 'Innovation',
        organization: 'Global Tech Summit'
    },
    {
        id: 2,
        year: '2022',
        title: 'Entrepreneur of the Year',
        description: 'Recognized by the Ministry of Commerce for outstanding export performance in the service sector.',
        image: 'https://i.postimg.cc/QCDQLwdx/a2.jpg',
        category: 'Business',
        organization: 'National Export Trophy'
    },
    {
        id: 3,
        year: '2021',
        title: 'Excellence in Global Leadership',
        description: 'Awarded for exceptional leadership in expanding sustainable business practices across 47+ countries.',
        image: 'https://i.postimg.cc/KjbPXw8Y/a4.jpg',
        category: 'Leadership',
        organization: 'Asia Business Forum'
    }
];

export default function Awards() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/admin/awards');
                const result = await res.json();
                if (result.success) {
                    setData(result.data);
                }
            } catch (error) {
                console.error('Failed to fetch awards section data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return null;
    if (!data) return null;

    // Helper to get YouTube ID
    const getYouTubeId = (url) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url?.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const videoId = getYouTubeId(data.videoUrl) || "4epN5KOvdH0";

    return (
        <section className="relative py-14 md:py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10">

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start gap-12">

                    <div className="lg:max-w-xl space-y-8 relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-200 bg-amber-50 text-amber-700 shadow-sm transition-transform hover:scale-105">
                            <Trophy className="w-4 h-4 text-amber-600" />
                            <span className="text-xs font-bold uppercase tracking-widest">{data.badge}</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1]">
                            {data.titleLine1} <span className="relative inline-block">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative z-10">{data.titleLine2}</span>
                                <span className="absolute bottom-2 left-0 w-full h-3 bg-amber-200/50 z-0 -rotate-1 rounded-full"></span>
                            </span>
                        </h2>

                        <div className="pl-6 border-l-4 border-amber-500/30">
                            <p className="text-lg lg:text-xl text-slate-600 leading-relaxed font-light">
                                {data.description}
                            </p>
                        </div>
                    </div>

                    {/* Video Section */}
                    <div className="w-full lg:w-1/2 relative rounded-4xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-4 border-white group bg-slate-100">
                        {isPlaying ? (
                            <div className="relative aspect-video bg-black">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                                    title={data.titleLine1}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        ) : (
                            <div className="relative aspect-video bg-slate-200 cursor-pointer overflow-hidden" onClick={() => setIsPlaying(true)}>
                                <Image
                                    src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                                    alt="Video Thumbnail"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                    <div className="relative w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <div className="absolute inset-0 bg-amber-500/90 rounded-full animate-ping opacity-75"></div>
                                        <div className="relative w-20 h-20 rounded-full bg-amber-500 flex items-center justify-center shadow-xl shadow-amber-600/40 backdrop-blur-md border border-white/20">
                                            <Play className="w-8 h-8 text-white fill-current ml-1 drop-shadow-md" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </section>
    );
}
