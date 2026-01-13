import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  ArrowLeft,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  ChevronRight,
} from "lucide-react";

/* ------------------- DATA ------------------- */
// Duplicated data for demo purposes since we don't have a backend/store
const NEWS_DATA = [
  {
    id: 1,
    title: "Betopia Group Expands Operations to Eastern Europe",
    category: "Global Expansion",
    date: "March 12, 2024",
    readTime: "5 min read",
    author: "Sarah Jenkins",
    role: "VP of Operations",
    content: `
            <p class="mb-6"><strong>Warsaw, Poland</strong> — Marking a significant milestone in our global growth strategy, Betopia Group is proud to announce the opening of its new regional headquarters in Warsaw, Poland. This strategic move aims to bolster our presence in the European market and provide localized support to our growing client base in the region.</p>
            
            <p class="mb-6">The new branch will serve as a central hub for our software development and fintech operations, leveraging Poland's rich talent pool of engineering professionals. "Eastern Europe has emerged as a powerhouse for technology talent," said Muhammad Monir Hossain, Founder & Chairman of Betopia Group. "By establishing a strong foothold here, we are not just expanding our geographical footprint; we are integrating diverse perspectives and skills into our global ecosystem."</p>
            
            <h3 class="text-2xl font-bold text-slate-900 mt-10 mb-6">Strategic Importance</h3>
            <p class="mb-6">This expansion aligns with Betopia's "Vision 2030" roadmap, which targets presence in 60 countries. The Warsaw office will initially house 150 employees, with plans to double that number by the end of 2025. Key focus areas for this branch will include:</p>
            <ul class="list-disc pl-6 mb-8 space-y-2">
                <li><strong>AI Research & Development:</strong> collaborating with local universities.</li>
                <li><strong>Cloud Infrastructure Services:</strong> supporting enterprise clients in the EU.</li>
                <li><strong>Fintech Solutions:</strong> developing compliant payment gateways for cross-border trade.</li>
            </ul>

            <h3 class="text-2xl font-bold text-slate-900 mt-10 mb-6">Looking Ahead</h3>
            <p class="mb-6">The launch was celebrated with a gala event attended by local dignitaries and tech leaders. As Betopia Group continues to grow, the focus remains on sustainable scaling—ensuring that our culture of innovation and excellence permeates every new office we open.</p>
            <p>We invite our partners and clients to visit us at our new location and explore the opportunities this expansion brings to the table.</p>
        `,
    image: "https://i.postimg.cc/v8pRnvSY/news2.webp",
  },
  {
    id: 2,
    title: "Mr. Monir Hossain Receives 'Tech Entrepreneur of the Year' Award",
    category: "Awards & Recognition",
    date: "February 28, 2024",
    readTime: "3 min read",
    author: "Editorial Team",
    role: "Betopia News",
    content: `
            <p class="mb-6">We are thrilled to announce that our Founder & Chairman, <strong>Muhammad Monir Hossain</strong>, has been honored with the prestigious "Tech Entrepreneur of the Year" award. The recognition comes as a testament to his outstanding contribution to the IT export sector and his relentless drive to digitally transform Bangladesh's economy.</p>
            <p class="mb-6">The award ceremony, held at the International Convention City Bashundhara, brought together industry leaders, policymakers, and innovators. In his acceptance speech, Mr. Monir emphasized that individual success is meaningless without collective progress.</p>
            <blockquote class="border-l-4 border-blue-500 pl-6 italic text-xl text-slate-700 my-10">"This award belongs to the 4,000+ professionals at Betopia Group who work day and night to put our nation on the global map. Innovation is a team sport, and I am merely the captain of an extraordinary team."</blockquote>
            <p class="mb-6">The jury cited Bdcalling IT's rapid growth and the successful launch of multiple ventures under the Betopia umbrella as key factors for the decision. This accolade adds to a series of recognitions Mr. Monir has received over the past decade, further solidifying his status as a visionary leader in the tech industry.</p>
        `,
    image: "https://i.postimg.cc/nV68m1wc/news4.webp",
  },
  {
    id: 3,
    title: "Launch of Monir Foundation's Digital Literacy Program",
    category: "CSR Initiative",
    date: "January 15, 2024",
    readTime: "4 min read",
    author: "Community Outreach",
    role: "Monir Foundation",
    content: `
            <p class="mb-6">Education is the bedrock of a progressive society. With this belief, the Monir Foundation has launched a nationwide "Digital Literacy Program" aimed at providing free computer education to 10,000 students in rural areas over the next two years.</p>
            <p class="mb-6">The initiative targets underprivileged youth who lack access to modern digital tools. By equipping them with essential skills—from basic computer operation to introductory coding—the foundation hopes to open doors to freelance careers and remote work opportunities.</p>
            <h3 class="text-2xl font-bold text-slate-900 mt-10 mb-6">Program Highlights</h3>
            <ul class="list-disc pl-6 mb-8 space-y-2">
                <li><strong>Mobile Labs:</strong> Buses equipped with laptops and internet traveling to remote villages.</li>
                <li><strong>Certified Curruclum:</strong> Courses designed by industry experts from Bdcalling Academy.</li>
                <li><strong>Mentorship:</strong> Top performers will be mentored by senior engineers from our companies.</li>
            </ul>
            <p>This program is more than just charity; it is an investment in the future human capital of the nation.</p>
        `,
    image: "https://i.postimg.cc/WpQRZ7fs/news1.webp",
  },
  {
    id: 4,
    title: "Innovating for Tomorrow: The Future of AI in Business",
    category: "Technology",
    date: "December 10, 2023",
    readTime: "6 min read",
    author: "Research Team",
    role: "JVAI Lab",
    content: `<p class="mb-6">Artificial Intelligence is reshaping the landscape of modern business...</p>`, // Content truncated for brevity in this demo
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Sustainable Tech: Reducing Carbon Footprint in Data Centers",
    category: "Sustainability",
    date: "November 22, 2023",
    readTime: "5 min read",
    author: "Green Ops Team",
    role: "Infrastructure",
    content: `<p class="mb-6">Sustainability is a core value at Betopia...</p>`,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Partnership Announcement with Leading UX Design Certification Body",
    category: "Education",
    date: "October 05, 2023",
    readTime: "2 min read",
    author: "Bdcalling Academy",
    role: "Education Dept",
    content: `<p class="mb-6">We are excited to partner with...</p>`,
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=2000&auto=format&fit=crop",
  },
];

export default async function NewsDetailsPage({ params }) {
  // Await params in Next.js 15+
  const resolvedParams = await params;
  const newsId = parseInt(resolvedParams.id);
  const newsItem = NEWS_DATA.find((item) => item.id === newsId);

  if (!newsItem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Article Not Found
          </h1>
          <Link href="/news" className="text-blue-600 hover:underline">
            Back to News
          </Link>
        </div>
      </div>
    );
  }

  // Get related news (excluding current)
  const relatedNews = NEWS_DATA.filter((item) => item.id !== newsId).slice(
    0,
    3
  );

  return (
    <main className="min-h-screen bg-white text-slate-600 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* ------------------- HEADER / NAV BACK ------------------- */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <div className="p-2 rounded-full bg-slate-50 group-hover:bg-slate-100 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </div>
            Back to News
          </Link>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ------------------- ARTICLE HERO ------------------- */}
      <article className="container mx-auto px-4 max-w-4xl pt-12 pb-24">
        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 mb-8 text-sm font-semibold tracking-wide uppercase">
          <span className="px-3 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
            {newsItem.category}
          </span>
          <span className="flex items-center gap-1.5 text-slate-400">
            <Calendar className="w-4 h-4" />
            {newsItem.date}
          </span>
          <span className="flex items-center gap-1.5 text-slate-400">
            <Clock className="w-4 h-4" />
            {newsItem.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-8 leading-tight">
          {newsItem.title}
        </h1>

        {/* Author */}
        <div className="flex items-center gap-4 mb-12 pb-12 border-b border-slate-100">
          <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-500 text-lg">
            {newsItem.author.charAt(0)}
          </div>
          <div>
            <div className="text-slate-900 font-bold">{newsItem.author}</div>
            <div className="text-slate-500 text-sm">{newsItem.role}</div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-video rounded-3xl overflow-hidden mb-16 border border-slate-200 shadow-none">
          <Image
            src={newsItem.image}
            alt={newsItem.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Content Body */}
        <div
          className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-blue-600 hover:prose-a:text-blue-700 prose-img:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: newsItem.content }}
        />

        {/* Share Footer */}
        <div className="mt-16 pt-8 border-t border-slate-200">
          <h4 className="text-slate-900 font-bold mb-4">Share this article</h4>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 font-bold hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-all">
              <Facebook className="w-4 h-4" />
              <span>Facebook</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 font-bold hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2] transition-all">
              <Twitter className="w-4 h-4" />
              <span>Twitter</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 font-bold hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] transition-all">
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 font-bold hover:bg-slate-200 hover:border-slate-300 transition-all">
              <LinkIcon className="w-4 h-4" />
              <span>Copy Link</span>
            </button>
          </div>
        </div>
      </article>

      {/* ------------------- RELATED NEWS ------------------- */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900">
              Related Articles
            </h3>
            <Link
              href="/news"
              className="hidden md:flex items-center gap-2 text-slate-600 font-bold hover:text-blue-600 transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {relatedNews.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="group block bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-slate-300 transition-all duration-300"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold uppercase tracking-wider rounded border border-slate-100">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> {item.date}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-center md:hidden">
            <Link
              href="/news"
              className="flex items-center gap-2 text-slate-600 font-bold hover:text-blue-600 transition-colors"
            >
              View All News <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
