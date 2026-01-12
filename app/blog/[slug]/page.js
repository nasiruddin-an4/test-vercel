'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Copy,
  Check,
  Eye,
  BookOpen,
  ChevronRight,
  Heart,
  Bookmark,
  MessageCircle,
  ArrowRight,
  Quote,
  Sparkles
} from 'lucide-react';

// Import blog posts data
const BLOG_POSTS = [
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
    authorBio: "Entrepreneur, visionary leader, and founder of Betopia Group. Passionate about technology, innovation, and building sustainable businesses.",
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
    authorBio: "Entrepreneur, visionary leader, and founder of Betopia Group. Passionate about technology, innovation, and building sustainable businesses.",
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
    authorBio: "Entrepreneur, visionary leader, and founder of Betopia Group. Passionate about technology, innovation, and building sustainable businesses.",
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
    authorBio: "Entrepreneur, visionary leader, and founder of Betopia Group. Passionate about technology, innovation, and building sustainable businesses.",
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
    authorBio: "Entrepreneur, visionary leader, and founder of Betopia Group. Passionate about technology, innovation, and building sustainable businesses.",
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
    authorBio: "Entrepreneur, visionary leader, and founder of Betopia Group. Passionate about technology, innovation, and building sustainable businesses.",
    date: "December 10, 2025",
    readTime: "9 min read",
    views: 1420,
    featured: false
  }
];

// Enhanced Content Renderer
function ContentRenderer({ content }) {
  const lines = content.split('\n');
  
  return (
    <div className="article-content">
      {lines.map((line, index) => {
        // H2 Headers
        if (line.startsWith('## ')) {
          return (
            <h2 key={index} className="text-3xl md:text-4xl font-bold text-white mt-16 mb-6 first:mt-0 relative">
              <span className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full hidden md:block"></span>
              {line.replace('## ', '')}
            </h2>
          );
        }
        // H3 Headers
        if (line.startsWith('### ')) {
          return (
            <h3 key={index} className="text-2xl font-bold text-white mt-10 mb-4 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-purple-400" />
              {line.replace('### ', '')}
            </h3>
          );
        }
        // List items
        if (line.startsWith('- ')) {
          return (
            <li key={index} className="text-slate-300 text-lg leading-relaxed ml-6 mb-3 list-none relative before:content-[''] before:absolute before:-left-4 before:top-3 before:w-2 before:h-2 before:rounded-full before:bg-purple-500">
              {line.replace('- ', '')}
            </li>
          );
        }
        // Numbered list with bold
        if (/^\d+\.\s\*\*/.test(line)) {
          const match = line.match(/^(\d+)\.\s\*\*(.+?)\*\*:\s*(.*)$/);
          if (match) {
            return (
              <div key={index} className="flex gap-4 mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-purple-500/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {match[1]}
                </div>
                <div>
                  <span className="font-bold text-white text-lg block mb-1">{match[2]}</span>
                  <span className="text-slate-400">{match[3]}</span>
                </div>
              </div>
            );
          }
        }
        // Phase headers
        if (line.startsWith('Phase ')) {
          return (
            <div key={index} className="mt-8 mb-4 px-4 py-2 bg-purple-500/10 border-l-4 border-purple-500 rounded-r-lg">
              <span className="font-bold text-purple-400 text-lg">{line}</span>
            </div>
          );
        }
        // Empty line
        if (line.trim() === '') {
          return <div key={index} className="h-6"></div>;
        }
        // Regular paragraph
        return (
          <p key={index} className="text-slate-300 text-lg leading-relaxed mb-6">
            {line}
          </p>
        );
      })}
    </div>
  );
}

// Floating Action Bar
function FloatingActions({ onShare, onBookmark, onLike }) {
  const [liked, setLiked] = React.useState(false);
  const [bookmarked, setBookmarked] = React.useState(false);
  
  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3">
      <button 
        onClick={() => setLiked(!liked)}
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
          liked 
            ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/30' 
            : 'bg-[#0a0e27] border border-white/10 text-slate-400 hover:text-pink-400 hover:border-pink-500/50'
        }`}
      >
        <Heart className={`w-5 h-5 ${liked ? 'fill-white' : ''}`} />
      </button>
      
      <button 
        onClick={() => setBookmarked(!bookmarked)}
        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
          bookmarked 
            ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' 
            : 'bg-[#0a0e27] border border-white/10 text-slate-400 hover:text-amber-400 hover:border-amber-500/50'
        }`}
      >
        <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-white' : ''}`} />
      </button>
      
      <button 
        onClick={onShare}
        className="w-12 h-12 rounded-xl bg-[#0a0e27] border border-white/10 text-slate-400 hover:text-purple-400 hover:border-purple-500/50 flex items-center justify-center transition-all duration-300"
      >
        <Share2 className="w-5 h-5" />
      </button>
      
      <button className="w-12 h-12 rounded-xl bg-[#0a0e27] border border-white/10 text-slate-400 hover:text-blue-400 hover:border-blue-500/50 flex items-center justify-center transition-all duration-300">
        <MessageCircle className="w-5 h-5" />
      </button>
    </div>
  );
}

export default function BlogDetailPage() {
  const params = useParams();
  const [copied, setCopied] = React.useState(false);
  
  const post = BLOG_POSTS.find(p => p.slug === params.slug);
  
  if (!post) {
    return (
      <main className="min-h-screen bg-[#050511] text-slate-300 font-sans flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Article Not Found</h1>
          <p className="text-slate-400 mb-8">The article you're looking for doesn't exist.</p>
          <Link href="/blog" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold hover:scale-105 transition-transform">
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }
  
  // Get related posts
  const relatedPosts = BLOG_POSTS
    .filter(p => p.category === post.category && p.id !== post.id)
    .slice(0, 3);
  
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <main className="min-h-screen bg-[#050511] text-slate-300 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      
      {/* Floating Action Bar */}
      <FloatingActions onShare={copyLink} />
      
      {/* ------------------- HERO IMAGE ------------------- */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Image 
          src={post.image} 
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050511] via-[#050511]/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050511]/50 to-transparent"></div>
        
        {/* Back Button */}
        <Link 
          href="/blog" 
          className="absolute top-24 left-6 md:left-12 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white hover:bg-black/50 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden md:inline">Back to Blog</span>
        </Link>
        
        {/* Category Badge */}
        <div className="absolute top-24 right-6 md:right-12 z-20">
          <span className="px-4 py-2 rounded-lg bg-purple-500/90 backdrop-blur-sm text-white text-sm font-bold uppercase tracking-wider">
            {post.category}
          </span>
        </div>
      </section>

      {/* ------------------- ARTICLE HEADER ------------------- */}
      <section className="relative -mt-32 z-10 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Title Card */}
          <div className="bg-[#0a0e27] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-purple-400">{post.category}</span>
            </div>
            
            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-8">
              {post.title}
            </h1>
            
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-white/10">
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold ring-4 ring-purple-500/20">
                  M
                </div>
                <div>
                  <span className="text-white font-semibold block">{post.author}</span>
                  <span className="text-slate-500 text-sm">Author</span>
                </div>
              </div>
              
              {/* Date */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-slate-400">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              
              {/* Read Time */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-slate-400">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
              
              {/* Views */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-slate-400">
                <Eye className="w-4 h-4" />
                <span>{post.views.toLocaleString()} views</span>
              </div>
            </div>
            
            {/* Share Buttons */}
            <div className="flex items-center justify-between pt-6">
              <span className="text-slate-500">Share this article:</span>
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300">
                  <Facebook className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-300">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300">
                  <Linkedin className="w-4 h-4" />
                </button>
                <button 
                  onClick={copyLink}
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                    copied 
                      ? 'bg-emerald-500 text-white border-emerald-500' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-purple-500 hover:text-white hover:border-purple-500'
                  }`}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- ARTICLE CONTENT ------------------- */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <article>
            {/* Excerpt / Lead */}
            <div className="relative mb-16 p-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20">
              <Quote className="absolute -top-4 -left-4 w-10 h-10 text-purple-500 bg-[#050511] rounded-full p-2" />
              <p className="text-xl md:text-2xl text-slate-200 leading-relaxed font-light italic">
                {post.excerpt}
              </p>
            </div>
            
            {/* Main Content */}
            <ContentRenderer content={post.content} />
          </article>
        </div>
      </section>

      {/* ------------------- TAGS & SHARE ------------------- */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 bg-[#0a0e27] border border-white/10 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-slate-500">Tags:</span>
              <span className="px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium">
                {post.category}
              </span>
              <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-400 text-sm font-medium">
                Insights
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-500">Share:</span>
              <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-blue-500 hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </button>
              <button className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- AUTHOR BOX ------------------- */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="relative bg-gradient-to-br from-purple-500/10 via-[#0a0e27] to-pink-500/10 border border-white/10 rounded-3xl p-8 md:p-10 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
            
            <div className="relative flex flex-col md:flex-row gap-8 items-center md:items-start">
              {/* Avatar */}
              <div className="relative">
                <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl font-bold ring-4 ring-purple-500/30">
                  M
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center ring-4 ring-[#0a0e27]">
                  <Check className="w-4 h-4 text-white" />
                </div>
              </div>
              
              {/* Info */}
              <div className="flex-1 text-center md:text-left">
                <span className="text-sm text-purple-400 font-medium uppercase tracking-wider">About the Author</span>
                <h3 className="text-2xl font-bold text-white mt-2 mb-3">{post.author}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">{post.authorBio}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold hover:scale-105 transition-transform">
                    Follow
                  </button>
                  <Link href="/profile" className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-colors">
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- RELATED POSTS ------------------- */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
          <div className="container mx-auto px-4 max-w-7xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="text-purple-400 font-medium uppercase tracking-wider text-sm">Continue Reading</span>
                <h2 className="text-3xl font-bold text-white mt-2">Related Articles</h2>
              </div>
              <Link href="/blog" className="hidden md:flex items-center gap-2 text-purple-400 hover:text-white transition-colors">
                View All
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map(relatedPost => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="group block">
                  <article className="h-full bg-[#0a0e27] border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image 
                        src={relatedPost.image} 
                        alt={relatedPost.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] to-transparent"></div>
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1.5 rounded-lg bg-purple-500/90 text-white text-xs font-bold uppercase">
                          {relatedPost.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-slate-500 text-sm mb-3">
                        <span>{relatedPost.date}</span>
                        <span>•</span>
                        <span>{relatedPost.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-2 mb-4">
                        {relatedPost.title}
                      </h3>
                      <div className="flex items-center gap-2 text-purple-400 text-sm font-medium">
                        <span>Read Article</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ------------------- NEWSLETTER CTA ------------------- */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="relative bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-amber-500/20 rounded-3xl p-10 md:p-16 text-center overflow-hidden">
            {/* Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/30 rounded-full blur-[100px]"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 mb-6">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Enjoyed this article?
              </h2>
              <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto">
                Subscribe to get more insights on entrepreneurship, leadership, and technology delivered to your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                />
                <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold hover:scale-105 transition-transform">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------- BACK TO BLOG ------------------- */}
      <section className="py-12 border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to All Articles
          </Link>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </main>
  );
}
