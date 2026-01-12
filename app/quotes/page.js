'use client';

import React, { useState } from 'react';
import { 
  Quote,
  Sparkles,
  Heart,
  Share2,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Flame
} from 'lucide-react';

/* ------------------- DATA DEFINITION ------------------- */
const QUOTES_DATA = {
  hero: {
    badge: "Words of Wisdom",
    title_start: "Inspiring",
    title_highlight: "Quotes",
    description: "Profound insights and motivational words from Muhammad Monir Hossain on entrepreneurship, leadership, innovation, and life."
  },
  featuredQuote: {
    text: "Success is not just about building a profitable business; it's about creating opportunities that transform lives and empower communities to thrive."
  },
  quotes: [
    {
      id: 1,
      text: "The greatest investment you can make is in yourself. Knowledge compounds, skills multiply, and wisdom grows exponentially.",
      likes: 1247
    },
    {
      id: 2,
      text: "Innovation is not about having resources; it's about having the resourcefulness to create something extraordinary from nothing.",
      likes: 982
    },
    {
      id: 3,
      text: "A true leader doesn't create followers; they create more leaders who carry the vision forward.",
      likes: 1456
    },
    {
      id: 4,
      text: "Every challenge is an opportunity disguised in work clothes. Embrace it, and you'll find growth waiting on the other side.",
      likes: 876
    },
    {
      id: 5,
      text: "Technology is just a tool. The real transformation happens when we use it to solve real problems for real people.",
      likes: 1123
    },
    {
      id: 6,
      text: "Building a business is like planting a tree. You need patience, dedication, and the faith that your efforts will bear fruit.",
      likes: 934
    },
    {
      id: 7,
      text: "The measure of success is not in the wealth you accumulate, but in the lives you touch and the positive change you create.",
      likes: 1678
    },
    {
      id: 8,
      text: "Don't wait for the perfect moment. Take the moment and make it perfect through your actions and determination.",
      likes: 1089
    },
    {
      id: 9,
      text: "Leadership is about serving others first. When you lift people up, they'll help you reach heights you never imagined.",
      likes: 1234
    },
    {
      id: 10,
      text: "The digital revolution is not about replacing humans; it's about amplifying human potential and creativity.",
      likes: 756
    },
    {
      id: 11,
      text: "Failure is not the opposite of success; it's a stepping stone to success. Learn from it and keep moving forward.",
      likes: 1567
    },
    {
      id: 12,
      text: "Your network is your net worth, but genuine relationships are priceless. Invest in people, not just connections.",
      likes: 1098
    },
    {
      id: 13,
      text: "Dreams don't work unless you do. Every successful venture starts with a dream and is built through relentless effort.",
      likes: 1345
    },
    {
      id: 14,
      text: "In the world of technology, standing still is moving backward. Continuous learning is the only way forward.",
      likes: 867
    },
    {
      id: 15,
      text: "The best time to start was yesterday. The second best time is now. Don't let fear of the unknown hold you back.",
      likes: 1789
    },
    {
      id: 16,
      text: "True wealth is not measured in bank accounts but in the impact you make on society and future generations.",
      likes: 1432
    },
    {
      id: 17,
      text: "Vision without execution is hallucination. Strategy without action is just wishful thinking.",
      likes: 1156
    },
    {
      id: 18,
      text: "Empowering others is the greatest legacy a leader can leave. Build people, and they will build empires.",
      likes: 1287
    },
    {
      id: 19,
      text: "Success is a journey, not a destination. Enjoy the process of growth and celebrate every small victory.",
      likes: 978
    },
    {
      id: 20,
      text: "The future belongs to those who see possibilities before they become obvious to others.",
      likes: 1654
    },
    {
      id: 21,
      text: "Embrace change, for it is the only constant in the journey of entrepreneurship and life.",
      likes: 1123
    },
    {
      id: 22,
      text: "Your mindset determines your reality. Think big, work hard, and never stop believing in yourself.",
      likes: 1456
    },
    {
      id: 23,
      text: "The greatest achievements are born from the courage to take the first step into the unknown.",
      likes: 1234
    },
    {
      id: 24,
      text: "Success leaves clues. Study the masters, learn from their journey, and forge your own path.",
      likes: 987
    }
  ]
};

// Gradient colors for cards
const gradients = [
  "from-blue-500 to-cyan-500",
  "from-purple-500 to-violet-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
  "from-pink-500 to-rose-500",
  "from-indigo-500 to-blue-500"
];

// Quote Card Component
function QuoteCard({ quote, index }) {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const gradient = gradients[index % gradients.length];
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(`"${quote.text}" - Muhammad Monir Hossain`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div className="group relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1 h-full flex flex-col">
      {/* Gradient Glow on Hover */}
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl -z-10`}></div>
      
      {/* Quote Number */}
      <div className="flex justify-end mb-4">
        <span className="text-slate-600 text-sm font-bold">#{quote.id}</span>
      </div>
      
      {/* Quote Text */}
      <blockquote className="text-lg md:text-xl text-white font-light leading-relaxed mb-6 italic flex-grow">
        "{quote.text}"
      </blockquote>
      
      {/* Author */}
      <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold`}>
          M
        </div>
        <div>
          <div className="text-white font-semibold text-sm">Muhammad Monir Hossain</div>
          <div className="text-slate-500 text-xs">Entrepreneur & Visionary</div>
        </div>
      </div>
      
      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-2 text-sm transition-colors duration-300 ${liked ? 'text-pink-400' : 'text-slate-500 hover:text-pink-400'}`}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-pink-400' : ''}`} />
            <span>{liked ? quote.likes + 1 : quote.likes}</span>
          </button>
          
          <button 
            onClick={copyToClipboard}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors duration-300"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
        
        <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors duration-300">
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
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
          currentPage === 1 
            ? 'bg-white/5 text-slate-600 cursor-not-allowed' 
            : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      {/* First Page */}
      {startPage > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          >
            1
          </button>
          {startPage > 2 && (
            <span className="text-slate-500 px-2">...</span>
          )}
        </>
      )}
      
      {/* Page Numbers */}
      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-12 h-12 rounded-xl font-bold transition-all duration-300 ${
            currentPage === page 
              ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white shadow-lg shadow-purple-500/30' 
              : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
          }`}
        >
          {page}
        </button>
      ))}
      
      {/* Last Page */}
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="text-slate-500 px-2">...</span>
          )}
          <button
            onClick={() => onPageChange(totalPages)}
            className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
          >
            {totalPages}
          </button>
        </>
      )}
      
      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
          currentPage === totalPages 
            ? 'bg-white/5 text-slate-600 cursor-not-allowed' 
            : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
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
    const quotesSection = document.getElementById('quotes-section');
    if (quotesSection) {
      quotesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      
      {/* ------------------- HERO SECTION ------------------- */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-24 pb-12">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>

        {/* Large Quote Marks */}
        <div className="absolute top-1/4 left-10 opacity-5">
          <Quote className="w-64 h-64 text-white" strokeWidth={0.5} />
        </div>
        <div className="absolute bottom-1/4 right-10 opacity-5 transform rotate-180">
          <Quote className="w-64 h-64 text-white" strokeWidth={0.5} />
        </div>

        <div className="container mx-auto px-4 z-10 text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-amber-500/10 border border-white/10 backdrop-blur-xl mb-10 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse"></div>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-amber-300 text-xs font-bold tracking-[0.2em] uppercase">
              {QUOTES_DATA.hero.badge}
            </span>
            <Sparkles className="w-4 h-4 text-pink-400" />
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] animate-fade-in">
            <span className="inline-block">{QUOTES_DATA.hero.title_start}</span>
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 drop-shadow-[0_0_50px_rgba(168,85,247,0.5)]">
               {QUOTES_DATA.hero.title_highlight}
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in">
             {QUOTES_DATA.hero.description}
          </p>
        </div>
      </section>

      {/* ------------------- FEATURED QUOTE ------------------- */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-gradient-to-br from-purple-950/30 via-[#0a0e27] to-pink-950/30 p-10 md:p-16">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-amber-500/20 rounded-full blur-[100px] -z-10"></div>
            
            {/* Quote Icon */}
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 p-[2px]">
                <div className="w-full h-full rounded-full bg-[#0a0e27] flex items-center justify-center">
                  <Quote className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
            
            {/* Quote */}
            <blockquote className="text-2xl md:text-4xl text-white font-light text-center leading-relaxed italic mb-8">
              "{QUOTES_DATA.featuredQuote.text}"
            </blockquote>
            
            {/* Author */}
            <div className="text-center">
              <div className="text-lg text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 font-bold">
                — Muhammad Monir Hossain
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- QUOTES GRID ------------------- */}
      <section id="quotes-section" className="py-24 relative scroll-mt-24">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Results Info */}
          <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">All Quotes</h2>
              <p className="text-slate-400">
                Showing <span className="text-white font-bold">{startIndex + 1}-{Math.min(endIndex, totalQuotes)}</span> of <span className="text-white font-bold">{totalQuotes}</span> quotes
              </p>
            </div>
            <div className="text-slate-500 text-sm">
              Page <span className="text-white font-bold">{currentPage}</span> of <span className="text-white font-bold">{totalPages}</span>
            </div>
          </div>
          
          {/* Quotes Grid - 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentQuotes.map((quote, index) => (
              <QuoteCard key={quote.id} quote={quote} index={startIndex + index} />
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
      <section className="py-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <div className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-amber-500/10 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 p-[2px] mb-8">
            <div className="w-full h-full rounded-full bg-[#050511] flex items-center justify-center">
              <Flame className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400">Inspired</span> Daily
          </h2>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Follow Muhammad Monir Hossain for daily motivational quotes and entrepreneurial insights.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="group relative px-10 py-5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white font-bold uppercase tracking-wider overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-105">
              <span className="relative z-10 flex items-center gap-2">
                Follow on Social
                <Share2 className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              </span>
            </button>
            
            <button className="px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-bold uppercase tracking-wider hover:bg-white/10 hover:border-white/20 transition-all duration-300">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </main>
  );
}
