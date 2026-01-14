'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, Play, Cpu, Heart, Briefcase, Globe, ArrowRight, Activity } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// --- SHARED DATA ---
const lifestyleData = {
  "tech-enthusiast": {
    title: "Tech Enthusiast",
    subtitle: "Embracing Future Technologies",
    description: "Technology is not just a tool; it's the bridge to a better tomorrow. As a tech enthusiast, I am deeply invested in exploring emerging technologies like AI, Blockchain, and IoT to solve real-world problems. My journey involves not just adopting new tech, but understanding how it can reshape industries and improve lives.",
    details: [
      "Advocate for AI-driven business solutions.",
      "Exploring the potential of Blockchain for secure transactions.",
      "Promoting digital literacy in developing communities.",
      "Investing in startups that prioritize technological innovation."
    ],
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2000&auto=format&fit=crop",
    videoThumbnail: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2000&auto=format&fit=crop", // Tech conference
    videoTitle: "Keynote on The Future of AI in Business",
    galleryImages: [
      "https://images.unsplash.com/photo-1531297461136-820727139904?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  "health-ingenious": {
    title: "Health Ingenious",
    subtitle: "Championing Wellness & Vitality",
    description: "True success is built on a foundation of good health. I believe in a holistic approach to wellness that balances physical fitness, mental clarity, and nutritional mindfulness. My goal is to inspire others to prioritize their health as their greatest asset.",
    details: [
      "Daily commitment to physical fitness and mindfulness.",
      "Advocating for sustainable and organic food sources.",
      "Supporting mental health awareness initiatives.",
      "Promoting a balanced lifestyle for long-term vitality."
    ],
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2000&auto=format&fit=crop",
    videoThumbnail: "https://images.unsplash.com/photo-1574680096141-1cddd052194b?q=80&w=2000&auto=format&fit=crop",
    videoTitle: "Morning Routine & Success Mindset",
    galleryImages: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1498837167908-407b4693de39?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  "family-man": {
    title: "Family Man",
    subtitle: "Building a Legacy of Love",
    description: "At the core of all my endeavors is my family. They are my rock, my inspiration, and my greatest achievement. Balancing professional ambitions with family responsibilities is a challenge I embrace, believing that strong family values are the cornerstone of a stable society.",
    details: [
      "Prioritizing quality time with loved ones.",
      "Instilling values of integrity and empathy in the next generation.",
      "Creating a supportive environment for family growth.",
      "Believing that success starts at home."
    ],
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2000&auto=format&fit=crop",
    videoThumbnail: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?q=80&w=2000&auto=format&fit=crop",
    videoTitle: "Weekend Getaway with Family",
    galleryImages: [
      "https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1476703993278-85f19ed1d2d8?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  "business-vision": {
    title: "Business Vision",
    subtitle: "Foreseeing Market Trends",
    description: "Visionary leadership is about seeing what others don't. It's about anticipating market shifts and positioning businesses to thrive in changing landscapes. My focus is on sustainable growth, ethical practices, and creating value that transcends financial metrics.",
    details: [
      "Strategic planning for long-term business sustainability.",
      "Fostering a culture of innovation and agility.",
      "Building partnerships based on trust and mutual growth.",
      "Driving economic development through responsible enterprise."
    ],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop",
    videoThumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop",
    videoTitle: "Strategic Vision 2030",
    galleryImages: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406140926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  "philanthropist": {
    title: "Philanthropist",
    subtitle: "Empowering Communities",
    description: "Success is best measured by the impact we have on others. I am dedicated to giving back to the community, supporting educational initiatives, and empowering the underprivileged. Philanthropy, to me, is an obligation to lift others as we climb.",
    details: [
      "Supporting educational scholarships for underprivileged youth.",
      "Funding healthcare initiatives in rural areas.",
      "Mentoring young entrepreneurs from diverse backgrounds.",
      "Advocating for social justice and equality."
    ],
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2000&auto=format&fit=crop",
    videoThumbnail: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=2000&auto=format&fit=crop",
    videoTitle: "Community Outreach Program",
    galleryImages: [
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542810634-71277d95dc24?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594708767771-a7502209ff51?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop"
    ]
  }
};

// --- LAYOUTS ---

// 1. TECH LAYOUT: Darker theme, crisp edges, blue/cyan gradients, grid motifs
const TechLayout = ({ data }) => (
  <div className="bg-slate-900 text-white min-h-screen font-sans selection:bg-cyan-500 selection:text-black">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
    {/* Tech Header */}
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      <Image src={data.image} alt="Tech" fill className="object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/80"></div>
      <div className="relative z-10 text-center px-4 max-w-4xl pt-20">
        <span className="inline-block py-1 px-3 rounded-md bg-cyan-500/20 border border-cyan-500 text-cyan-400 text-xs font-mono tracking-widest mb-4">SYSTEM_MODE: INNOVATION</span>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
          {data.title.toUpperCase()}
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 font-light">{data.subtitle}</p>
      </div>
    </section>

    {/* Tech Content Grid */}
    <section className="container mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="flex items-center gap-4 mb-6">
            <Cpu className="w-10 h-10 text-cyan-500" />
            <h2 className="text-3xl font-bold">System Overview</h2>
          </div>
          <p className="text-slate-400 leading-relaxed text-lg mb-8 border-l-2 border-cyan-500 pl-6">
            {data.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.details.map((item, i) => (
              <div key={i} className="bg-slate-800/50 p-4 border border-slate-700 hover:border-cyan-500 transition-colors rounded-lg">
                <p className="text-cyan-100 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Video */}
        <div className="relative group rounded-xl overflow-hidden border border-slate-800 bg-black">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
          <div className="relative aspect-video opacity-80 group-hover:opacity-100 transition-opacity">
            <Image src={data.videoThumbnail} alt="Video" fill className="object-cover" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 md:bg-black/50 backdrop-blur border border-cyan-500/50 flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
                <Play className="w-6 h-6 text-cyan-400 ml-1 fill-cyan-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Tech Gallery - Grid Layout */}
    <section className="bg-slate-950 py-24 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl font-mono text-cyan-500 mb-12 flex items-center gap-2">
          <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></span>
          VISUAL_LOGS
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.galleryImages.map((img, idx) => (
            <div key={idx} className="relative aspect-square group overflow-hidden border border-slate-800 rounded-sm">
              <Image src={img} alt="Tech" fill className="object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-60" />
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/80 translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-xs text-cyan-400 font-mono">IMG_SOURCE_0{idx + 1}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

// 2. HEALTH LAYOUT: Clean, whitespace, organic shapes, green/teal, soft shadows
const HealthLayout = ({ data }) => (
  <div className="bg-white text-slate-800 min-h-screen font-sans">
    {/* Split Hero */}
    <section className="relative pt-20 lg:pt-0 min-h-[90vh] flex flex-col lg:flex-row">
      <div className="w-full lg:w-1/2 bg-[#f0f9f6] flex flex-col justify-center px-6 lg:px-24 py-12 lg:py-0 relative">
        <Link href="/#lifestyle" className="absolute top-8 left-8 text-slate-400 hover:text-emerald-600 transition-colors flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> Back
        </Link>
        <div className="flex items-center gap-3 mb-6 text-emerald-600">
          <Activity className="w-6 h-6" />
          <span className="font-semibold tracking-wide uppercase text-sm">Vitality & Wellness</span>
        </div>
        <h1 className="text-5xl lg:text-7xl font-serif text-slate-900 mb-6 leading-tight">
          {data.title}
        </h1>
        <p className="text-xl text-slate-600 mb-8 font-light leading-relaxed border-l-4 border-emerald-300 pl-6">
          {data.subtitle}
        </p>
        <div className="flex gap-4">
          <button className="px-8 py-4 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition shadow-lg shadow-emerald-200">
            Start Journey
          </button>
        </div>
      </div>
      <div className="w-full lg:w-1/2 relative min-h-[500px]">
        <Image src={data.image} alt="Health" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f0f9f6] via-transparent to-transparent"></div>
      </div>
    </section>

    {/* Floating Content */}
    <section className="container mx-auto px-6 lg:px-24 py-24 -mt-20 relative z-10">
      <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-16">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-serif text-slate-800 mb-6">Philosophy of Being</h2>
          <p className="text-lg text-slate-500 leading-relaxed">{data.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {data.details.map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-emerald-50 transition-colors">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                {i + 1}
              </div>
              <p className="text-slate-700 pt-1">{item}</p>
            </div>
          ))}
        </div>

        {/* Wellness Video */}
        <div className="relative rounded-2xl overflow-hidden aspect-[21/9] shadow-2xl">
          <Image src={data.videoThumbnail} alt="Video" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
              <Play className="w-8 h-8 text-emerald-600 ml-1 fill-emerald-600" />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Masonry Gallery Style */}
    <section className="container mx-auto px-6 pb-24">
      <h3 className="text-center font-serif text-3xl mb-12 text-slate-800">Moments of Zen</h3>
      <div className="columns-1 md:columns-2 lg:columns-4 gap-4 space-y-4">
        {data.galleryImages.map((img, idx) => (
          <div key={idx} className="break-inside-avoid relative rounded-2xl overflow-hidden group">
            <Image src={img} alt="Health" width={500} height={500} className="w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-emerald-900/0 group-hover:bg-emerald-900/20 transition-colors"></div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// 3. FAMILY LAYOUT: Warm, cozy, scrapbook/collage style, amber/orange accents
const FamilyLayout = ({ data }) => (
  <div className="bg-[#fffbf0] text-slate-800 min-h-screen font-sans pattern-paper">
    <section className="container mx-auto px-6 py-12 lg:py-20 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full mb-6">
        <Heart className="w-8 h-8 fill-current" />
      </div>
      <h1 className="text-6xl lg:text-8xl font-serif text-slate-900 mb-6 tracking-tight">{data.title}</h1>
      <p className="text-2xl text-orange-800/60 font-serif italic max-w-2xl mx-auto">{data.subtitle}</p>
    </section>

    {/* Collage Hero */}
    <section className="container mx-auto px-6 pb-20">
      <div className="relative h-[600px] w-full rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
        <Image src={data.image} alt="Family" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-orange-900/60 to-transparent flex items-end justify-center pb-12">
          <button className="bg-white text-orange-900 px-8 py-3 rounded-full font-bold shadow-lg hover:px-10 transition-all">
            View Family Album
          </button>
        </div>
      </div>
    </section>

    <section className="container mx-auto px-6 lg:px-32 py-12 flex flex-col lg:flex-row gap-16">
      <div className="lg:w-1/2 order-2 lg:order-1">
        {/* Polaroid Video */}
        <div className="bg-white p-4 shadow-xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500 max-w-lg mx-auto">
          <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
            <Image src={data.videoThumbnail} alt="Thumbnail" fill className="object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <Play className="w-16 h-16 text-white drop-shadow-lg" />
            </div>
          </div>
          <div className="pt-6 font-handwriting text-center text-2xl text-slate-600 font-serif italic">
            {data.videoTitle}
          </div>
        </div>
      </div>
      <div className="lg:w-1/2 order-1 lg:order-2 flex flex-col justify-center">
        <h2 className="text-4xl font-serif mb-8 text-orange-950">A Home Filled With Love</h2>
        <p className="text-lg text-slate-700 mb-8 leading-relaxed">
          {data.description}
        </p>
        <div className="space-y-4">
          {data.details.map((item, i) => (
            <div key={i} className="flex items-center gap-4 text-slate-800">
              <Heart className="w-5 h-5 text-orange-500 fill-orange-500" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="container mx-auto px-6 py-24">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {data.galleryImages.map((img, i) => (
          <div key={i} className={`relative aspect-square rounded-xl overflow-hidden shadow-lg border-4 border-white transform transition-transform hover:z-10 hover:scale-110 ${i % 2 === 0 ? 'rotate-2' : '-rotate-2'}`}>
            <Image src={img} alt="Family" fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  </div>
);

// 4. BUSINESS LAYOUT: Professional, blue/gray, structured, corporate feel
const BusinessLayout = ({ data }) => (
  <div className="bg-slate-50 text-slate-900 min-h-screen font-sans">
    {/* Corporate Header */}
    <header className="bg-slate-900 text-white pt-32 pb-24 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-slate-800 skew-x-12 translate-x-32 opacity-50"></div>
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <div className="flex items-center gap-2 text-blue-400 mb-4 font-semibold uppercase tracking-wider text-xs">
            <Briefcase className="w-4 h-4" /> Professional Portfolio
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">{data.title}</h1>
          <p className="text-xl text-slate-300 font-light">{data.subtitle}</p>
        </div>
        <div className="md:w-1/2 flex justify-end">
          <div className="w-full max-w-md bg-white/10 backdrop-blur border border-white/20 p-8 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Market Focus</h3>
            <div className="flex flex-wrap gap-2">
              {['Strategy', 'Innovation', 'Growth', 'Leadership'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-white/10 rounded text-sm">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>

    <div className="container mx-auto px-6 -mt-12 relative z-20">
      <div className="relative h-[500px] w-full shadow-2xl">
        <Image src={data.image} alt="Business" fill className="object-cover" />
      </div>
    </div>

    <section className="container mx-auto px-6 py-24">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="lg:w-2/3">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b border-slate-200">Executive Summary</h2>
          <p className="text-lg text-slate-700 leading-relaxed mb-12">
            {data.description}
          </p>

          <h3 className="text-2xl font-bold mb-6">Strategic Initiatives</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {data.details.map((item, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-blue-600 font-bold text-xl">0{i + 1}</span>
                <p className="text-slate-700 font-medium">{item}</p>
              </div>
            ))}
          </div>

          {/* Business Video */}
          <div className="bg-slate-900 text-white p-8 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-slate-800 transition">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                <Play className="w-6 h-6 ml-1 fill-white" />
              </div>
              <div>
                <p className="text-slate-400 text-sm uppercase">Featured Keynote</p>
                <h4 className="text-xl font-bold">{data.videoTitle}</h4>
              </div>
            </div>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition" />
          </div>
        </div>

        <div className="lg:w-1/3 space-y-8">
          <div className="bg-white p-6 shadow-lg border-t-4 border-blue-600">
            <h4 className="font-bold text-slate-900 mb-4">Highlights</h4>
            <div className="grid grid-cols-2 gap-2">
              {data.galleryImages.map((img, i) => (
                <div key={i} className="relative aspect-[4/3] bg-slate-100">
                  <Image src={img} alt="Gallery" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

// 5. PHILANTHROPY LAYOUT: Impactful, large text, purple/rose, centered, storytelling
const PhilanthropyLayout = ({ data }) => (
  <div className="bg-[#faf5ff] text-slate-800 min-h-screen font-sans">
    {/* Impact Hero */}
    <section className="relative h-[85vh] flex flex-col items-center justify-center text-center px-6">
      <Image src={data.image} alt="Impact" fill className="object-cover" />
      <div className="absolute inset-0 bg-purple-900/60 mix-blend-multiply"></div>
      <div className="relative z-10 max-w-4xl">
        <Globe className="w-12 h-12 text-purple-300 mx-auto mb-8" />
        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-tight tracking-tight">
          {data.title}
        </h1>
        <p className="text-2xl md:text-3xl text-purple-100 font-light leading-snug">
          "{data.subtitle}"
        </p>
      </div>
      <div className="absolute bottom-10 left-0 w-full text-center animate-bounce text-white/50">
        <ArrowRight className="w-6 h-6 rotate-90 mx-auto" />
      </div>
    </section>

    <section className="max-w-4xl mx-auto px-6 py-24 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-purple-950 mb-12">Our Mission for Change</h2>
      <p className="text-xl text-slate-600 leading-loose mb-16">
        {data.description}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-24">
        {data.details.map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-purple-100 hover:shadow-md transition">
            <h3 className="text-purple-600 font-bold mb-3 text-lg">Impact Area 0{i + 1}</h3>
            <p className="text-slate-700">{item}</p>
          </div>
        ))}
      </div>

      {/* Full Width Video */}
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl mb-24 group">
        <Image src={data.videoThumbnail} alt="Charity" fill className="object-cover" />
        <div className="absolute inset-0 bg-purple-900/40 group-hover:bg-purple-900/30 transition-colors flex items-center justify-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform">
            <Play className="w-8 h-8 text-purple-700 ml-1 fill-purple-700" />
          </div>
        </div>
        <div className="absolute bottom-8 left-8 text-white text-left">
          <p className="text-sm font-bold uppercase tracking-widest mb-1">Impact Story</p>
          <h3 className="text-2xl font-bold">{data.videoTitle}</h3>
        </div>
      </div>

      {/* Gallery Slider illusion */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {data.galleryImages.map((img, i) => (
          <div key={i} className={`relative aspect-[3/4] rounded-lg overflow-hidden ${i % 2 === 0 ? 'mt-8' : ''}`}>
            <Image src={img} alt="Charity" fill className="object-cover hover:scale-110 transition-transform duration-700" />
          </div>
        ))}
      </div>
    </section>
  </div>
);

// --- MAIN PAGE COMPONENT ---
export default function LifestyleDetail({ params }) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;
  const data = lifestyleData[slug];

  if (!data) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col">
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-800 mb-4">Page Not Found</h1>
            <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-full">Home</Link>
          </div>
        </div>
      </main>
    );
  }

  // Switch Layout based on Slug
  switch (slug) {
    case 'tech-enthusiast':
      return <TechLayout data={data} />;
    case 'health-ingenious':
      return <HealthLayout data={data} />;
    case 'family-man':
      return <FamilyLayout data={data} />;
    case 'business-vision':
      return <BusinessLayout data={data} />;
    case 'philanthropist':
      return <PhilanthropyLayout data={data} />;
    default:
      return <BusinessLayout data={data} />; // Default fallback
  }
}
