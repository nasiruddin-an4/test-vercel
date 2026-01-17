'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Tag, ExternalLink, Share2, Loader2 } from 'lucide-react';

export default function NewsDetails({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { id } = params;

  const [newsItem, setNewsItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsDetail = async () => {
      try {
        const res = await fetch(`/api/admin/news?id=${id}`);
        const result = await res.json();
        if (result.success) {
          setNewsItem(result.data);
        }
      } catch (error) {
        console.error("Failed to fetch news detail:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNewsDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Loading Article...</p>
      </div>
    );
  }

  if (!newsItem) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 text-center">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <Tag className="w-12 h-12 text-red-500 opacity-20" />
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight uppercase">Article Not Found</h1>
        <p className="text-slate-500 mb-8 max-w-md font-medium">The narrative you're looking for has either been archived or never existed in our insights cloud.</p>
        <Link
          href="/news"
          className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 active:scale-95"
        >
          Return to News Explorer
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/news"
            className="group flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to News</span>
          </Link>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="pt-12 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">

          {/* Category & Date */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="px-4 py-1.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-2">
              <Tag className="w-3 h-3" />
              {newsItem.category}
            </span>
            <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
              <Calendar className="w-4 h-4 text-blue-500" />
              <span>{newsItem.date}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-10 leading-[1.1] tracking-tight">
            {newsItem.title}
          </h1>

          {/* Featured Image */}
          <div className="relative aspect-video w-full mb-12 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200 group">
            <Image
              src={newsItem.image}
              alt={newsItem.title}
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 to-transparent"></div>
          </div>

          {/* Summary/Body */}
          <div className="prose prose-lg prose-slate max-w-none">
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-bold mb-12 border-l-8 border-blue-600 pl-8 py-2 italic">
              {newsItem.summary}
            </p>

            <div className="space-y-6 text-slate-700 leading-relaxed text-lg font-medium">
              <p>
                We are constantly updating our stories to provide the most accurate and insightful information
                about our journeys and milestones. This article covers the significant developments regarding {newsItem.category.toLowerCase()}
                and its impact on our future growth.
              </p>
              <p>
                As we continue to expand our global footprint, these insights serve as a testament to our commitment to excellence, innovation, and sustainable impact across all sectors of our operations.
              </p>
            </div>

            {/* External Link Button - As requested by user */}
            {newsItem.externalLink && (
              <div className="mt-16 pt-12 border-t border-slate-100 flex flex-col items-center text-center">
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight uppercase">Want to read more?</h3>
                <p className="text-slate-500 mb-8 max-w-md font-medium">
                  You can find the full article and more details on the original news source.
                </p>
                <Link
                  href={newsItem.externalLink}
                  className="inline-flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-blue-600 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 group active:scale-95"
                >
                  <span>Read Full Article on External Site</span>
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
