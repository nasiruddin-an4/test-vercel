'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRight, Play, TrendingUp, Globe, Award, Facebook, Linkedin, Youtube, Target, Twitter } from "lucide-react";
import Image from "next/image";
import { useSiteInfo } from "@/hooks/useSiteInfo";


export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const { siteInfo } = useSiteInfo();


  useEffect(() => {
    setMounted(true);
    fetchHeroData();

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const fetchHeroData = async () => {
    try {
      const res = await fetch('/api/admin/hero');
      const data = await res.json();
      if (data.success && data.data.length > 0) {
        setSlides(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch hero data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  // Default slide data if none in database
  const defaultSlide = {
    titleLine1: "The Architect",
    titleLine2: "of Branding",
    highlightText: "Bangladesh",
    description: "Founder of 22 worldwide ventures, leads Bangladesh's global rise. His work champions sustainable growth through industrial innovation and community empowerment.",
    imageUrl: "/Ceo Image.png"
  };

  const activeSlide = slides.length > 0 ? slides[0] : defaultSlide;

  return (
    <section className="relative min-h-dvh lg:min-h-[85vh] lg:h-[85vh] h-auto pt-10 pb-12 lg:pt-32 lg:pb-0 overflow-hidden bg-white flex flex-col justify-center">

      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Main Gradient Field */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-slate-100"></div>

        <div
          className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] rounded-full bg-blue-600/5 blur-[80px] lg:blur-[120px] animate-pulse-slow"
          style={{
            transform: mounted ? `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * -0.02}px)` : 'none'
          }}
        ></div>
        <div
          className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-purple-600/5 blur-[100px] animate-pulse-slow delay-1000"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10 h-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">

        {/* Left Content */}
        <div key={activeSlide._id || 'default'} className="w-full lg:w-1/2 text-center lg:text-left z-20 order-2 lg:order-1 transition-all duration-700">
          {/* Main Heading */}
          <div className="relative">
            {/* Decorative Blur behind text */}
            <div className="absolute -inset-10 bg-indigo-500/5 blur-[80px] lg:blur-[100px] -z-10 rounded-full opacity-50"></div>

            <div className="flex flex-col">
              <span className="block text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-slate-900 opacity-0 animate-slide-in-left [animation-delay:400ms] drop-shadow-sm">
                {activeSlide.titleLine1}
              </span>
              <span className="block text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-slate-900 opacity-0 animate-slide-in-left [animation-delay:400ms] pb-2">
                {activeSlide.titleLine2}
              </span>
              <span className="block text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-600 from-20% to-green-600 to-80% opacity-0 animate-slide-in-left [animation-delay:800ms] leading-tight">
                {activeSlide.highlightText}
              </span>
            </div>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-lg lg:max-w-xl mx-auto lg:mx-0 leading-relaxed opacity-0 animate-fade-in [animation-delay:1000ms] font-light pt-4">
              {activeSlide.description}
            </p>
          </div>

          {/* CTA Buttons & Socials */}
          <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-8 justify-center lg:justify-start pt-4 opacity-0 animate-fade-in [animation-delay:1200ms]">
            <Link
              href="/profile"
              className="group relative inline-flex items-center gap-2 text-lg text-slate-900 font-medium transition-all duration-300 hover:text-blue-600"
            >
              <span>Read Biography</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {[
                { Icon: Facebook, href: siteInfo?.socials?.facebook },
                { Icon: Linkedin, href: siteInfo?.socials?.linkedin },
                { Icon: Youtube, href: siteInfo?.socials?.youtube },
                { Icon: Twitter, href: siteInfo?.socials?.twitter || siteInfo?.socials?.x }
              ].filter(social => social.href).map(({ Icon, href }, index) => (
                <Link
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-slate-200 bg-slate-50 hover:bg-white hover:border-blue-400 text-slate-500 hover:text-blue-600 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 group"
                  aria-label="Social Link"
                >
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </Link>
              ))}
            </div>

          </div>
        </div>

        {/* Right Visual - Optimized Image Control */}
        <div className="w-full lg:w-1/2 relative h-[40vh] sm:h-[50vh] lg:h-[90vh] flex items-end justify-center lg:justify-end order-1 lg:order-2">
          <div key={activeSlide.imageUrl} className="relative w-[85%] max-w-[400px] sm:w-[500px] md:w-[600px] lg:w-[1200px] lg:max-w-none aspect-[4/5] lg:aspect-auto lg:h-full lg:absolute lg:bottom-10 lg:-right-48 opacity-0 animate-scale-in [animation-delay:600ms]">
            <Image
              src={activeSlide.imageUrl}
              alt={activeSlide.titleLine1}
              fill
              className="object-contain object-bottom drop-shadow-[0_15px_25px_rgba(0,0,0,0.15)]"
              sizes="(max-width: 768px) 100vw, (max-width: 1300px) 50vw, 40vw"
              priority
            />
            {/* Gradient overlay at bottom to blend with section */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent lg:h-48"></div>
          </div>
        </div>

      </div>
    </section >
  );
}

