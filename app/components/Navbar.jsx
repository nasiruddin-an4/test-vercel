'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useSiteInfo } from "@/hooks/useSiteInfo";

const navbarData = {
  brand: {
    name: 'MUHAMMAD MONIR HOSSAIN',
    href: '/'
  },
  navItems: [
    { type: 'link', label: 'Home', href: '/' },
    {
      type: 'dropdown',
      label: 'About',
      items: [
        { name: 'Profile', href: '/profile' },
        { name: 'Vision', href: '/vision' },
        { name: 'Entrepreneur Journey', href: '/how-i-became-an-entrepreneur' },
        { name: 'Business Units', href: '/institutions' }
      ]
    },
    { type: 'link', label: 'Formal Photo', href: '/gallery' },
    { type: 'link', label: 'Quotes', href: '/quotes' },
    { type: 'link', label: 'News', href: '/news' },
  ],
  cta: {
    label: 'Request a Meeting',
    href: '/book-appointment'
  }
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { siteInfo } = useSiteInfo();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const toggleDropdown = (label) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  // Static White/Dark Theme helper
  const getTextColor = (active) => {
    return active ? 'text-blue-600' : 'text-slate-600 hover:text-black';
  };

  const getUnderlineColor = (active) => {
    return active ? 'w-full bg-blue-600' : 'w-0 group-hover/link:w-full bg-blue-600';
  };

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[9999] transition-all duration-500  bg-white backdrop-blur-xl border-slate-200 ${scrolled ? 'py-4' : 'py-5 lg:py-6'
          }`}
      >
        {/* Main Navbar Content */}
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex justify-between items-center relative z-[10000]">

          {/* Brand */}
          <Link
            href="/"
            className="flex items-center group relative z-[10000]"
          >
            <div className="leading-none">
              <span className={`text-xl lg:text-2xl font-semibold tracking-[0.05em] transition-all duration-500 text-slate-900 whitespace-nowrap`}>
                Muhammad Monir Hossain
              </span>
              <p className="text-xs text-blue-700 font-medium tracking-[0.2em] uppercase mt-1">
                {siteInfo?.footerText || "Visionary . Leader . Entrepreneur"}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-10">
            {/* Unified Nav Items Loop */}
            {navbarData.navItems.map((item) => {
              if (item.type === 'link') {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`text-xs uppercase tracking-[0.1em] font-bold transition-all duration-300 relative flex items-center gap-1 ${getTextColor(isActive(item.href))} hover:scale-105 group/link`}
                  >
                    {item.label}
                    <span className={`absolute -bottom-2 left-0 h-0.5 transition-all duration-300 ${getUnderlineColor(isActive(item.href))}`}></span>
                  </Link>
                );
              } else if (item.type === 'dropdown') {
                return (
                  <div key={item.label} className="relative group/dropdown py-4">
                    <button
                      className={`text-xs uppercase tracking-[0.1em] font-bold transition-all duration-300 relative flex items-center gap-1 ${getTextColor(openDropdown === item.label)}`}
                    >
                      {item.label}
                      <ChevronDown size={14} className="group-hover/dropdown:rotate-180 transition-transform duration-300" />
                      <span className={`absolute -bottom-2 left-0 w-0 h-0.5 transition-all duration-300 bg-blue-600 group-hover/dropdown:w-full`}></span>
                    </button>

                    {/* Dropdown Content */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 transform translate-y-4 group-hover/dropdown:translate-y-0 min-w-[260px]">
                      <div className={`backdrop-blur border rounded-2xl p-2 shadow-2xl overflow-hidden ring-1 bg-white border-slate-100 shadow-slate-200/50 ring-black/5`}>
                        <div className="flex flex-col gap-1">
                          {item.items.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className={`
                                block px-5 py-3.5 text-[11px] font-bold uppercase tracking-widest rounded-xl transition-all duration-200
                                ${isActive(subItem.href)
                                  ? 'bg-blue-50 text-blue-600'
                                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                                }
                              `}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            })}

            {/* CTA Button */}
            <Link
              href={navbarData.cta.href}
              className="
                relative overflow-hidden group
                bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600
                text-white px-8 py-3.5 rounded-full 
                text-xs font-bold uppercase tracking-[0.2em] 
                shadow-lg shadow-indigo-500/30
                transition-all duration-300
                hover:shadow-indigo-500/50 hover:scale-105 hover:-translate-y-0.5
              "
            >
              <span className="relative z-10">{navbarData.cta.label}</span>
              <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`xl:hidden relative z-[10000] p-2 transition-colors ${!isOpen ? 'text-slate-800' : 'text-slate-900'} hover:text-indigo-400`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#0a0e27]/95 backdrop-blur-2xl z-[9998] transition-all duration-500 xl:hidden ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
          }`}
      >
        <div className="flex flex-col h-full pt-28 pb-10 px-8 overflow-y-auto">
          <div className="flex flex-col space-y-6">

            {/* Unified Mobile Nav Loop */}
            {navbarData.navItems.map((item) => {
              if (item.type === 'link') {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-2xl font-display font-bold text-white hover:text-indigo-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                );
              } else if (item.type === 'dropdown') {
                return (
                  <div key={item.label} className="flex flex-col">
                    <button
                      onClick={() => toggleDropdown(item.label)}
                      className="flex items-center justify-between text-lg font-medium text-slate-200 py-2 group"
                    >
                      <span className="uppercase tracking-widest text-sm font-bold text-indigo-300 group-hover:text-white transition-colors">{item.label}</span>
                      <ChevronDown
                        size={20}
                        className={`text-indigo-400 transition-transform duration-300 ${openDropdown === item.label ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${openDropdown === item.label ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0'
                        }`}
                    >
                      <div className="overflow-hidden flex flex-col gap-2 pl-4 border-l border-indigo-500/30 ml-1">
                        {item.items.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            onClick={() => setIsOpen(false)}
                            className={`text-[16px] font-semibold py-2 px-3 rounded-lg transition-all ${isActive(subItem.href) ? 'text-white bg-white/5' : 'text-slate-400 hover:text-white hover:bg-white/5'
                              }`}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            })}

            <div className="h-px bg-white/10 w-full mt-4" />

            {/* Mobile CTA */}
            <Link
              href={navbarData.cta.href}
              onClick={() => setIsOpen(false)}
              className="w-full bg-linear-to-r from-indigo-600 to-blue-600 text-white py-4 rounded-xl text-center text-sm font-bold uppercase tracking-widest shadow-lg shadow-indigo-900/50 active:scale-95 transition-all mt-4"
            >
              {navbarData.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
