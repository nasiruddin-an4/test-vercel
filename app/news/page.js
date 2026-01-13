"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  ArrowRight,
  Search,
  Filter,
  ChevronRight,
  Clock,
  Tag,
  Share2,
} from "lucide-react";

/* ------------------- DATA ------------------- */
const NEWS_DATA = [
  {
    id: 1,
    title: "Betopia Group Expands Operations to Eastern Europe",
    category: "Global Expansion",
    date: "March 12, 2024",
    readTime: "5 min read",
    excerpt:
      "Marking a significant milestone in our global growth strategy, Betopia Group opens its new regional headquarters in Poland to serve the European market. This strategic move aims to bolster our presence in the region...",
    image: "https://i.postimg.cc/v8pRnvSY/news2.webp",
  },
  {
    id: 2,
    title: "Mr. Monir Hossain Receives 'Tech Entrepreneur of the Year' Award",
    category: "Awards & Recognition",
    date: "February 28, 2024",
    readTime: "3 min read",
    excerpt:
      "Recognized for his outstanding contribution to the IT export sector and digital transformation of Bangladesh's economy. The award ceremony, held at the International Convention City Bashundhara...",
    image: "https://i.postimg.cc/nV68m1wc/news4.webp",
  },
  {
    id: 3,
    title: "Launch of Monir Foundation's Digital Literacy Program",
    category: "CSR Initiative",
    date: "January 15, 2024",
    readTime: "4 min read",
    excerpt:
      "A nationwide initiative aiming to provide free computer education to 10,000 students in rural areas over the next two years. The program focuses on equipping the next generation with essential digital skills...",
    image: "https://i.postimg.cc/WpQRZ7fs/news1.webp",
  },
  {
    id: 4,
    title: "Innovating for Tomorrow: The Future of AI in Business",
    category: "Technology",
    date: "December 10, 2023",
    readTime: "6 min read",
    excerpt:
      "Artificial Intelligence is no longer just a buzzword; it's a fundamental driver of business innovation. In this keynote, we explore how AI agents are reshaping customer service and operational efficiency...",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Sustainable Tech: Reducing Carbon Footprint in Data Centers",
    category: "Sustainability",
    date: "November 22, 2023",
    readTime: "5 min read",
    excerpt:
      "As digital consumption grows, so does the energy demand of data centers. Betopia Group is committed to green energy solutions, implementing new cooling technologies that reduce energy consumption by 40%...",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Partnership Announcement with Leading UX Design Certification Body",
    category: "Education",
    date: "October 05, 2023",
    readTime: "2 min read",
    excerpt:
      "Bdcalling Academy is proud to announce a strategic partnership to bring world-class UX/UI certification programs to our students, enhancing their global employability...",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2000&auto=format&fit=crop",
  },
];

const CATEGORIES = [
  "All",
  "Global Expansion",
  "Awards & Recognition",
  "CSR Initiative",
  "Technology",
  "Sustainability",
  "Education",
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter Logic
  const filteredNews = NEWS_DATA.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative pt-32 pb-20 border-b border-slate-100 bg-slate-50/50">
        <div className="container mx-auto px-4 max-w-7xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-xs font-bold tracking-widest uppercase text-slate-500">
              Newsroom
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-8">
            Latest{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Updates
            </span>
          </h1>

          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12">
            Insights, announcements, and stories from across our global
            ecosystem. Stay informed about our journey and impact.
          </p>

          {/* Search & Filter Bar */}
          <div className="max-w-2xl mx-auto bg-white p-2 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                className="w-full h-12 pl-12 pr-4 rounded-xl bg-slate-50 border-none outline-none focus:ring-1 focus:ring-blue-500/20 text-slate-900 placeholder:text-slate-400 font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="h-12 px-8 rounded-xl bg-slate-900 text-white font-bold hover:bg-blue-600 transition-colors duration-300">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* ------------------- MAIN CONTENT ------------------- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${
                  activeCategory === cat
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* News Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.length > 0 ? (
              filteredNews.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-slate-300 transition-all duration-300"
                >
                  {/* Image */}
                  <Link
                    href={`/news/${item.id}`}
                    className="relative aspect-[16/10] overflow-hidden bg-slate-100"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-100">
                        {item.category}
                      </span>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 mb-4 uppercase tracking-wide">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{item.readTime}</span>
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-blue-600 transition-colors line-clamp-2">
                      <Link href={`/news/${item.id}`}>{item.title}</Link>
                    </h2>

                    <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
                      {item.excerpt}
                    </p>

                    <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/news/${item.id}`}
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors"
                      >
                        Read Article
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 border border-slate-200 mb-4">
                  <Search className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  No articles found
                </h3>
                <p className="text-slate-500">
                  Try adjusting your search or category filter
                </p>
              </div>
            )}
          </div>

          {/* Pagination (Visual) */}
          {filteredNews.length > 0 && (
            <div className="mt-20 flex justify-center gap-2">
              <button className="w-12 h-12 rounded-xl cursor-pointer border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <button className="w-12 h-12 rounded-xl bg-slate-900 text-white font-bold cursor-pointer flex items-center justify-center border border-slate-900">
                1
              </button>
              <button className="w-12 h-12 rounded-xl border border-slate-200 cursor-pointer text-slate-600 font-bold flex items-center justify-center hover:bg-slate-50">
                2
              </button>
              <button className="w-12 h-12 rounded-xl border border-slate-200 cursor-pointer text-slate-600 font-bold flex items-center justify-center hover:bg-slate-50">
                3
              </button>
              <button className="w-12 h-12 rounded-xl border border-slate-200 cursor-pointer flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
