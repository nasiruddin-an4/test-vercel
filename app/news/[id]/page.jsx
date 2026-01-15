'use client';

import { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Tag, ExternalLink, Share2, Clock } from 'lucide-react';
import newsData from '@/app/data/NewsData.json';

export default function NewsDetails({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const { id } = params;

  // Find the news item from the data
  const newsItem = newsData.newsItems.find(item => item.id === id);

  if (!newsItem) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">News Not Found</h1>
        <p className="text-slate-600 mb-8">The news article you are looking for does not exist or has been moved.</p>
        <Link
          href="/news"
          className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors"
        >
          Back to News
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
            href="/"
            className="group flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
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
            <span className="px-4 py-1.5 bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-2">
              <Tag className="w-3 h-3" />
              {newsItem.category}
            </span>
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
              <Calendar className="w-4 h-4" />
              <span>{newsItem.date}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-10 leading-[1.5]">
            {newsItem.title}
          </h1>

          {/* Featured Image */}
          <div className="relative aspect-video w-full mb-12 rounded-4xl overflow-hidden shadow-2xl shadow-blue-500/10">
            <Image
              src={newsItem.image}
              alt={newsItem.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Summary/Body */}
          <div className="prose prose-lg prose-slate max-w-none">
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium mb-12 border-l-4 border-blue-500 pl-8 py-2">
              {newsItem.summary}
            </p>

            <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
              <p>
                {/* In a real app, this would be the actual content. Since the JSON only has a summary, 
                                    I'll display the summary as the main content for now or add more placeholder text if needed. */}
                We are constantly updating our stories to provide the most accurate and insightful information
                about our journeys and milestones. This article covers the significant developments regarding {newsItem.category.toLowerCase()}
                and its impact on our future growth.
              </p>
            </div>

            {/* External Link Button - As requested by user */}
            {newsItem.externalLink && (
              <div className="mt-16 pt-12 border-t border-slate-100 flex flex-col items-center text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Want to read more?</h3>
                <p className="text-slate-600 mb-8 max-w-md">
                  You can find the full article and more details on the original news source.
                </p>
                <Link
                  href={newsItem.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 group"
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
