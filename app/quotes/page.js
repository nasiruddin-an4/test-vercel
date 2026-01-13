"use client";

import React, { useState } from "react";
import {
  Quote,
  Sparkles,
  Heart,
  Share2,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame,
} from "lucide-react";

/* ------------------- DATA DEFINITION ------------------- */
const QUOTES_DATA = {
  hero: {
    badge: "Words of Wisdom",
    title_start: "Inspiring",
    title_highlight: "Quotes",
    description:
      "Profound insights and motivational words from Muhammad Monir Hossain on entrepreneurship, leadership, innovation, and life.",
  },
  featuredQuote: {
    text: "Success is not just about building a profitable business; it's about creating opportunities that transform lives and empower communities to thrive.",
  },
  quotes: [
    {
      id: 1,
      text: "The greatest investment you can make is in yourself. Knowledge compounds, skills multiply, and wisdom grows exponentially.",
      likes: 1247,
    },
    {
      id: 2,
      text: "Innovation is not about having resources; it's about having the resourcefulness to create something extraordinary from nothing.",
      likes: 982,
    },
    {
      id: 3,
      text: "A true leader doesn't create followers; they create more leaders who carry the vision forward.",
      likes: 1456,
    },
    {
      id: 4,
      text: "Every challenge is an opportunity disguised in work clothes. Embrace it, and you'll find growth waiting on the other side.",
      likes: 876,
    },
    {
      id: 5,
      text: "Technology is just a tool. The real transformation happens when we use it to solve real problems for real people.",
      likes: 1123,
    },
    {
      id: 6,
      text: "Building a business is like planting a tree. You need patience, dedication, and the faith that your efforts will bear fruit.",
      likes: 934,
    },
    {
      id: 7,
      text: "The measure of success is not in the wealth you accumulate, but in the lives you touch and the positive change you create.",
      likes: 1678,
    },
    {
      id: 8,
      text: "Don't wait for the perfect moment. Take the moment and make it perfect through your actions and determination.",
      likes: 1089,
    },
    {
      id: 9,
      text: "Leadership is about serving others first. When you lift people up, they'll help you reach heights you never imagined.",
      likes: 1234,
    },
    {
      id: 10,
      text: "The digital revolution is not about replacing humans; it's about amplifying human potential and creativity.",
      likes: 756,
    },
    {
      id: 11,
      text: "Failure is not the opposite of success; it's a stepping stone to success. Learn from it and keep moving forward.",
      likes: 1567,
    },
    {
      id: 12,
      text: "Your network is your net worth, but genuine relationships are priceless. Invest in people, not just connections.",
      likes: 1098,
    },
    {
      id: 13,
      text: "Dreams don't work unless you do. Every successful venture starts with a dream and is built through relentless effort.",
      likes: 1345,
    },
    {
      id: 14,
      text: "In the world of technology, standing still is moving backward. Continuous learning is the only way forward.",
      likes: 867,
    },
    {
      id: 15,
      text: "The best time to start was yesterday. The second best time is now. Don't let fear of the unknown hold you back.",
      likes: 1789,
    },
    {
      id: 16,
      text: "True wealth is not measured in bank accounts but in the impact you make on society and future generations.",
      likes: 1432,
    },
    {
      id: 17,
      text: "Vision without execution is hallucination. Strategy without action is just wishful thinking.",
      likes: 1156,
    },
    {
      id: 18,
      text: "Empowering others is the greatest legacy a leader can leave. Build people, and they will build empires.",
      likes: 1287,
    },
    {
      id: 19,
      text: "Success is a journey, not a destination. Enjoy the process of growth and celebrate every small victory.",
      likes: 978,
    },
    {
      id: 20,
      text: "The future belongs to those who see possibilities before they become obvious to others.",
      likes: 1654,
    },
    {
      id: 21,
      text: "Embrace change, for it is the only constant in the journey of entrepreneurship and life.",
      likes: 1123,
    },
    {
      id: 22,
      text: "Your mindset determines your reality. Think big, work hard, and never stop believing in yourself.",
      likes: 1456,
    },
    {
      id: 23,
      text: "The greatest achievements are born from the courage to take the first step into the unknown.",
      likes: 1234,
    },
    {
      id: 24,
      text: "Success leaves clues. Study the masters, learn from their journey, and forge your own path.",
      likes: 987,
    },
  ],
};

// Gradient colors for cards - using lighter, flatter variants
const cardAccents = [
  "border-blue-200 text-blue-600 bg-blue-50",
  "border-purple-200 text-purple-600 bg-purple-50",
  "border-amber-200 text-amber-600 bg-amber-50",
  "border-emerald-200 text-emerald-600 bg-emerald-50",
  "border-pink-200 text-pink-600 bg-pink-50",
  "border-indigo-200 text-indigo-600 bg-indigo-50",
];

// Quote Card Component
function QuoteCard({ quote, index }) {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const accent = cardAccents[index % cardAccents.length];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`"${quote.text}" - Muhammad Monir Hossain`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`group relative bg-white border rounded-3xl p-8 transition-all duration-300 hover:border-slate-300 h-full flex flex-col ${
        accent.split(" ")[0]
      }`}
    >
      {/* Quote Number */}
      <div className="flex justify-end mb-4">
        <span
          className={`text-sm font-bold opacity-50 ${accent.split(" ")[1]}`}
        >
          #{quote.id}
        </span>
      </div>

      {/* Quote Text */}
      <blockquote className="text-lg md:text-xl text-slate-800 font-normal leading-relaxed mb-6 italic flex-grow">
        "{quote.text}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
            accent.split(" ")[2]
          } ${accent.split(" ")[1]}`}
        >
          M
        </div>
        <div>
          <div className="text-slate-900 font-bold text-sm">
            Muhammad Monir Hossain
          </div>
          <div className="text-slate-500 text-xs">Entrepreneur & Visionary</div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
              liked ? "text-pink-500" : "text-slate-400 hover:text-pink-500"
            }`}
          >
            <Heart className={`w-5 h-5 ${liked ? "fill-pink-500" : ""}`} />
            <span className="font-medium">
              {liked ? quote.likes + 1 : quote.likes}
            </span>
          </button>

          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-700 transition-colors duration-300"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 text-emerald-500" />
                <span className="text-emerald-500 font-medium">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-700 transition-colors duration-300">
          <Share2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

// Pagination Component
function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = [];
  const maxVisiblePages = 5;

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-16">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 border ${
          currentPage === 1
            ? "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* First Page */}
      {startPage > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all duration-300"
          >
            1
          </button>
          {startPage > 2 && <span className="text-slate-400 px-2">...</span>}
        </>
      )}

      {/* Page Numbers */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-12 h-12 rounded-xl font-bold transition-all duration-300 border ${
            currentPage === page
              ? "bg-slate-900 border-slate-900 text-white"
              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Last Page */}
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="text-slate-400 px-2">...</span>
          )}
          <button
            onClick={() => onPageChange(totalPages)}
            className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all duration-300"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 border ${
          currentPage === totalPages
            ? "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
            : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
        }`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

export default function QuotesPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const quotesPerPage = 6; // 3 columns x 2 rows

  // Calculate pagination
  const totalQuotes = QUOTES_DATA.quotes.length;
  const totalPages = Math.ceil(totalQuotes / quotesPerPage);
  const startIndex = (currentPage - 1) * quotesPerPage;
  const endIndex = startIndex + quotesPerPage;
  const currentQuotes = QUOTES_DATA.quotes.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to quotes section instead of top
    const quotesSection = document.getElementById("quotes-section");
    if (quotesSection) {
      quotesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-24 pb-12 border-b border-slate-100">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-50/50 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        {/* Large Quote Marks - Subtle Watermark */}
        <div className="absolute top-1/4 left-10 opacity-[0.03]">
          <Quote className="w-64 h-64 text-slate-900" strokeWidth={0.5} />
        </div>
        <div className="absolute bottom-1/4 right-10 opacity-[0.03] transform rotate-180">
          <Quote className="w-64 h-64 text-slate-900" strokeWidth={0.5} />
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-slate-200 mb-10 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
            <span className="text-slate-900 text-xs font-bold tracking-[0.2em] uppercase">
              {QUOTES_DATA.hero.badge}
            </span>
            <Sparkles className="w-4 h-4 text-purple-500" />
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight mb-8 leading-[1.1] animate-fade-in">
            <span className="inline-block">{QUOTES_DATA.hero.title_start}</span>
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              {QUOTES_DATA.hero.title_highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-slate-600 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in">
            {QUOTES_DATA.hero.description}
          </p>
        </div>
      </section>

      {/* ------------------- FEATURED QUOTE ------------------- */}
      <section className="py-20 relative bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="relative rounded-[2.5rem] overflow-hidden border border-slate-200 bg-white p-10 md:p-16 text-center">
            {/* Quote Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center">
                <Quote className="w-8 h-8 text-indigo-600" />
              </div>
            </div>

            {/* Quote */}
            <blockquote className="text-2xl md:text-4xl text-slate-900 font-light leading-relaxed italic mb-8">
              "{QUOTES_DATA.featuredQuote.text}"
            </blockquote>

            {/* Author */}
            <div className="inline-block">
              <div className="text-lg font-bold text-slate-900">
                — Muhammad Monir Hossain
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- QUOTES GRID ------------------- */}
      <section
        id="quotes-section"
        className="py-24 relative scroll-mt-24 bg-white"
      >
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Results Info */}
          <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                All Quotes
              </h2>
              <p className="text-slate-500">
                Showing{" "}
                <span className="text-slate-900 font-bold">
                  {startIndex + 1}-{Math.min(endIndex, totalQuotes)}
                </span>{" "}
                of{" "}
                <span className="text-slate-900 font-bold">{totalQuotes}</span>{" "}
                quotes
              </p>
            </div>
            <div className="text-slate-400 text-sm font-medium">
              Page{" "}
              <span className="text-slate-900 font-bold">{currentPage}</span> of{" "}
              <span className="text-slate-900 font-bold">{totalPages}</span>
            </div>
          </div>

          {/* Quotes Grid - 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentQuotes.map((quote, index) => (
              <QuoteCard
                key={quote.id}
                quote={quote}
                index={startIndex + index}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </section>

      {/* ------------------- SHARE SECTION ------------------- */}
      <section className="py-24 relative overflow-hidden bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center relative z-10">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white border border-slate-200 mb-8">
            <Flame className="w-8 h-8 text-orange-500" />
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
            Get{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
              Inspired
            </span>{" "}
            Daily
          </h2>

          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            Follow Muhammad Monir Hossain for daily motivational quotes and
            entrepreneurial insights.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-10 py-4 rounded-full bg-slate-900 text-white font-bold uppercase tracking-wider hover:bg-slate-800 transition-all duration-300">
              <span className="flex items-center gap-2">
                Follow on Social
                <Share2 className="w-4 h-4" />
              </span>
            </button>

            <button className="px-10 py-4 rounded-full bg-white border border-slate-200 text-slate-900 font-bold uppercase tracking-wider hover:bg-slate-50 transition-all duration-300">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </main>
  );
}
