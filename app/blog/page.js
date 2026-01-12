'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  BookOpen,
  Calendar,
  Clock,
  User,
  ArrowRight,
  Search,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Eye
} from 'lucide-react';

/* ------------------- DATA DEFINITION ------------------- */
export const BLOG_POSTS = [
  {
    id: 1,
    slug: "the-future-of-ai-in-business",
    title: "The Future of AI in Business: Transforming Industries",
    excerpt: "Artificial Intelligence is no longer a futuristic concept—it's reshaping how businesses operate, make decisions, and serve customers. Discover how AI is revolutionizing industries.",
    content: `Artificial Intelligence is no longer a futuristic concept—it's reshaping how businesses operate, make decisions, and serve customers. From automating routine tasks to providing deep insights through data analysis, AI is becoming an indispensable tool for modern enterprises.

## The AI Revolution in Business

The integration of AI into business operations has accelerated dramatically in recent years. Companies across all sectors are leveraging machine learning algorithms, natural language processing, and predictive analytics to gain competitive advantages.

### Key Areas of AI Impact

1. **Customer Service**: AI-powered chatbots and virtual assistants are providing 24/7 customer support, handling queries efficiently while freeing human agents for complex issues.

2. **Data Analytics**: Machine learning algorithms can process vast amounts of data to identify patterns, predict trends, and inform strategic decisions.

3. **Operations Optimization**: From supply chain management to resource allocation, AI helps businesses operate more efficiently and reduce costs.

4. **Personalization**: AI enables businesses to deliver personalized experiences at scale, improving customer satisfaction and loyalty.

## Preparing for an AI-Driven Future

To thrive in an AI-driven world, businesses must:
- Invest in AI education and training for their workforce
- Develop clear AI strategies aligned with business goals
- Ensure ethical AI practices and data privacy
- Start with pilot projects before scaling AI initiatives

The future belongs to those who embrace AI thoughtfully and strategically. The question is not whether to adopt AI, but how to do it effectively.`,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
    category: "Technology",
    author: "Muhammad Monir Hossain",
    authorImage: "/images/monir.jpg",
    date: "January 10, 2026",
    readTime: "8 min read",
    views: 2450,
    featured: true
  },
  {
    id: 2,
    slug: "building-a-successful-startup-ecosystem",
    title: "Building a Successful Startup Ecosystem in Bangladesh",
    excerpt: "Bangladesh is emerging as a vibrant hub for startups and innovation. Learn about the key factors driving this growth and how entrepreneurs can leverage the ecosystem.",
    content: `Bangladesh is rapidly emerging as one of the most exciting startup destinations in South Asia. With a young, tech-savvy population and increasing access to digital infrastructure, the country is witnessing a startup revolution.

## The Rise of Bangladesh's Startup Scene

Over the past decade, Bangladesh has seen remarkable growth in its startup ecosystem. From fintech to e-commerce, health tech to EdTech, Bangladeshi entrepreneurs are building innovative solutions for local and global markets.

### Key Success Factors

1. **Young Demographics**: With over 60% of the population under 35, Bangladesh has a natural advantage in terms of adaptable workforce and digital adoption.

2. **Growing Digital Infrastructure**: Improved internet connectivity and smartphone penetration are enabling digital businesses to reach more customers.

3. **Government Support**: Initiatives like the Startup Bangladesh program and favorable policies are creating a conducive environment for entrepreneurs.

4. **Access to Capital**: The venture capital ecosystem is maturing, with more local and international investors showing interest in Bangladeshi startups.

## Challenges and Opportunities

While progress is encouraging, challenges remain:
- Access to skilled talent
- Regulatory complexities
- Limited exit opportunities

However, these challenges also present opportunities for those willing to address them.`,
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop",
    category: "Entrepreneurship",
    author: "Muhammad Monir Hossain",
    authorImage: "/images/monir.jpg",
    date: "January 5, 2026",
    readTime: "6 min read",
    views: 1890,
    featured: false
  },
  {
    id: 3,
    slug: "leadership-lessons-from-decade-of-entrepreneurship",
    title: "Leadership Lessons from a Decade of Entrepreneurship",
    excerpt: "After 11 years of building businesses and leading teams, here are the most valuable leadership lessons I've learned on this incredible journey.",
    content: `After more than a decade of building businesses and leading teams across multiple ventures, I've gathered insights that no business school could teach. These lessons came through experience, mistakes, and countless learning moments.

## The Foundation of Great Leadership

Leadership isn't about titles or positions—it's about influence, inspiration, and impact. True leaders create more leaders, not followers.

### Essential Leadership Principles

1. **Lead by Example**: Your team watches what you do more than what you say. Be the standard you want to see.

2. **Embrace Vulnerability**: Admitting you don't have all the answers creates trust and encourages open communication.

3. **Invest in People**: The best investment you can make is in developing your team's capabilities and potential.

4. **Stay Humble**: Success can breed arrogance. Stay grounded, keep learning, and remain accessible.

## Building High-Performance Teams

The strength of any organization lies in its people. Here's how to build teams that excel:

- Hire for attitude, train for skills
- Create psychological safety
- Celebrate wins and learn from failures
- Communicate vision clearly and consistently

## The Leadership Journey Never Ends

Leadership is not a destination but a continuous journey of growth and improvement. Every day brings new lessons if you're open to learning them.`,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2070&auto=format&fit=crop",
    category: "Leadership",
    author: "Muhammad Monir Hossain",
    authorImage: "/images/monir.jpg",
    date: "December 28, 2025",
    readTime: "10 min read",
    views: 3210,
    featured: true
  },
  {
    id: 4,
    slug: "digital-transformation-roadmap",
    title: "A Complete Roadmap for Digital Transformation in 2026",
    excerpt: "Digital transformation is no longer optional—it's essential for survival. Here's a comprehensive guide to navigating your organization's digital journey.",
    content: `Digital transformation has moved from a buzzword to a business imperative. Organizations that fail to adapt to the digital age risk becoming obsolete. But transformation isn't just about technology—it's about reimagining how you create value.

## Understanding Digital Transformation

Digital transformation is the integration of digital technology into all areas of a business, fundamentally changing how you operate and deliver value to customers.

### The Four Pillars of Digital Transformation

1. **Process Transformation**: Reimagining internal processes using digital tools and automation.

2. **Business Model Transformation**: Using technology to create new business models and revenue streams.

3. **Domain Transformation**: Expanding into new digital domains and markets.

4. **Cultural Transformation**: Creating a digital-first mindset across the organization.

## Implementation Roadmap

Phase 1: Assessment and Strategy
- Evaluate current digital maturity
- Define clear objectives and KPIs
- Align stakeholders on vision

Phase 2: Foundation Building
- Upgrade infrastructure
- Implement core platforms
- Train workforce

Phase 3: Optimization and Innovation
- Analyze results and iterate
- Scale successful initiatives
- Continuously innovate`,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    category: "Technology",
    author: "Muhammad Monir Hossain",
    authorImage: "/images/monir.jpg",
    date: "December 20, 2025",
    readTime: "12 min read",
    views: 2780,
    featured: false
  },
  {
    id: 5,
    slug: "power-of-networking-in-business",
    title: "The Power of Networking: Building Relationships That Matter",
    excerpt: "In business, your network is your net worth. Learn how to build meaningful professional relationships that drive success and open doors to opportunities.",
    content: `They say your network is your net worth, and after years in business, I can confirm this is absolutely true. But effective networking isn't about collecting business cards or LinkedIn connections—it's about building genuine relationships.

## Rethinking Networking

Traditional networking often feels transactional and shallow. The key is to shift from "what can I get" to "what can I give" mindset.

### Principles of Effective Networking

1. **Be Genuinely Interested**: Ask questions, listen actively, and show authentic curiosity about others.

2. **Provide Value First**: Look for ways to help others before expecting anything in return.

3. **Follow Up Consistently**: The initial connection is just the beginning. Nurture relationships over time.

4. **Quality Over Quantity**: A smaller network of deep relationships is more valuable than thousands of superficial connections.

## Building Your Network Strategy

- Set clear networking goals
- Identify key communities and events
- Develop your personal brand
- Be consistent and patient

## The Long-Term Perspective

Great professional relationships take years to develop. Invest in them consistently, and they will pay dividends throughout your career.`,
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=2070&auto=format&fit=crop",
    category: "Business",
    author: "Muhammad Monir Hossain",
    authorImage: "/images/monir.jpg",
    date: "December 15, 2025",
    readTime: "7 min read",
    views: 1650,
    featured: false
  },
  {
    id: 6,
    slug: "sustainable-business-practices",
    title: "Embracing Sustainable Business Practices for Long-Term Success",
    excerpt: "Sustainability isn't just good for the planet—it's good for business. Discover how adopting sustainable practices can drive growth and create lasting value.",
    content: `Sustainability has evolved from a corporate buzzword to a business imperative. Companies that prioritize environmental and social responsibility are not just doing good—they're positioning themselves for long-term success.

## The Business Case for Sustainability

Sustainable business practices deliver multiple benefits:
- Reduced operational costs through efficiency
- Enhanced brand reputation and customer loyalty
- Attraction and retention of top talent
- Access to sustainability-focused investors

### Implementing Sustainable Practices

1. **Energy Efficiency**: Invest in renewable energy and energy-efficient operations.

2. **Waste Reduction**: Implement circular economy principles and minimize waste.

3. **Sustainable Supply Chain**: Partner with suppliers who share your sustainability values.

4. **Employee Engagement**: Involve your team in sustainability initiatives.

## Measuring Impact

What gets measured gets managed. Establish clear sustainability metrics and report progress transparently. This builds trust with stakeholders and drives continuous improvement.

## The Future is Sustainable

The businesses that thrive in the coming decades will be those that successfully balance profit with purpose. Sustainability is not a constraint on business—it's an opportunity for innovation and growth.`,
    image: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=2560&auto=format&fit=crop",
    category: "Business",
    author: "Muhammad Monir Hossain",
    authorImage: "/images/monir.jpg",
    date: "December 10, 2025",
    readTime: "9 min read",
    views: 1420,
    featured: false
  }
];

// Categories
const CATEGORIES = ["All", "Technology", "Entrepreneurship", "Leadership", "Business"];

// Blog Card Component
function BlogCard({ post, featured = false }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <article className={`relative h-full bg-[#0a0e27] border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 ${featured ? 'lg:flex' : 'flex flex-col'}`}>
        
        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-amber-500/0 group-hover:from-purple-500/5 group-hover:via-pink-500/5 group-hover:to-amber-500/5 transition-all duration-500 pointer-events-none"></div>
        
        {/* Image Container */}
        <div className={`relative overflow-hidden ${featured ? 'lg:w-1/2 h-56 lg:h-auto lg:min-h-[320px]' : 'h-52'}`}>
          <Image 
            src={post.image} 
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-[#0a0e27]/20 to-transparent"></div>
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-4 py-2 rounded-lg bg-purple-500/90 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider shadow-lg">
              {post.category}
            </span>
          </div>
          
          {/* Featured Badge */}
          {post.featured && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                <TrendingUp className="w-3.5 h-3.5" />
                Featured
              </span>
            </div>
          )}
          
          {/* Read Time Pill - Bottom of Image */}
          <div className="absolute bottom-4 left-4">
            <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>
        </div>
        
        {/* Content */}
        <div className={`relative z-10 p-6 flex flex-col flex-grow ${featured ? 'lg:w-1/2 lg:p-8 lg:justify-center' : ''}`}>
          
          {/* Date & Views */}
          <div className="flex items-center gap-4 text-slate-500 text-sm mb-4">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              <span>{post.views.toLocaleString()} views</span>
            </div>
          </div>
          
          {/* Title */}
          <h3 className={`font-bold text-white mb-3 leading-tight group-hover:text-purple-400 transition-colors duration-300 ${featured ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>
            {post.title}
          </h3>
          
          {/* Excerpt */}
          <p className={`text-slate-400 leading-relaxed text-sm flex-grow ${featured ? 'text-base' : 'line-clamp-3'}`}>
            {post.excerpt}
          </p>
          
          {/* Author & Read More */}
          <div className="flex items-center justify-between pt-5 mt-5 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold ring-2 ring-purple-500/20">
                M
              </div>
              <div>
                <span className="text-sm text-white font-medium block">{post.author}</span>
                <span className="text-xs text-slate-500">Author</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 text-sm font-semibold group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
              <span>Read</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

// Pagination Component
function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="flex items-center justify-center gap-2 mt-16">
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
      
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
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

export default function BlogPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const postsPerPage = 6;
  
  // Filter posts
  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  // Get featured posts
  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);
  
  // Pagination
  const totalPages = Math.ceil(regularPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = regularPosts.slice(startIndex, startIndex + postsPerPage);
  
  const handlePageChange = (page) => {
    setCurrentPage(page);
    const blogSection = document.getElementById('blog-section');
    if (blogSection) {
      blogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

        <div className="container mx-auto px-4 z-10 text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-amber-500/10 border border-white/10 backdrop-blur-xl mb-10 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse"></div>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-amber-300 text-xs font-bold tracking-[0.2em] uppercase">
              Insights & Articles
            </span>
            <BookOpen className="w-4 h-4 text-pink-400" />
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] animate-fade-in">
            <span className="inline-block">The</span>
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 drop-shadow-[0_0_50px_rgba(168,85,247,0.5)]">
              Blog
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in mb-10">
            Thoughts, insights, and perspectives on entrepreneurship, technology, leadership, and building successful businesses.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto animate-fade-in">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- CATEGORY FILTER ------------------- */}
      <section className="py-8 sticky top-20 z-30 bg-[#050511]/80 backdrop-blur-xl border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat, i) => (
              <button
                key={i}
                onClick={() => {
                  setActiveCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white shadow-lg shadow-purple-500/30' 
                    : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------- FEATURED POSTS ------------------- */}
      {featuredPosts.length > 0 && currentPage === 1 && activeCategory === "All" && !searchQuery && (
        <section className="py-16 relative">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <h2 className="text-2xl font-bold text-white">Featured Articles</h2>
            </div>
            
            <div className="grid grid-cols-1 gap-8">
              {featuredPosts.map(post => (
                <BlogCard key={post.id} post={post} featured={true} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ------------------- BLOG POSTS GRID ------------------- */}
      <section id="blog-section" className="py-16 relative scroll-mt-24">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {activeCategory === "All" ? "All Articles" : activeCategory}
              </h2>
              <p className="text-slate-400">
                Showing <span className="text-white font-bold">{filteredPosts.length}</span> articles
              </p>
            </div>
          </div>
          
          {/* Posts Grid */}
          {currentPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentPosts.map(post => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination 
                  currentPage={currentPage} 
                  totalPages={totalPages} 
                  onPageChange={handlePageChange} 
                />
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <BookOpen className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">No articles found.</p>
            </div>
          )}
        </div>
      </section>

      {/* ------------------- NEWSLETTER CTA ------------------- */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          <div className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-amber-500/10 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 p-[2px] mb-8">
            <div className="w-full h-full rounded-full bg-[#050511] flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400">Updated</span>
          </h2>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Subscribe to get the latest articles, insights, and updates delivered directly to your inbox.
          </p>
          
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50"
            />
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white font-bold uppercase tracking-wider hover:scale-105 transition-transform duration-300">
              Subscribe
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
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </main>
  );
}
