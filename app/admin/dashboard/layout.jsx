'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Image as ImageIcon,
  Sparkles,
  Settings,
  LogOut,
  Menu,
  X,
  FileText,
  Users,
  Bell,
  Search,
  ExternalLink,
  ChevronDown,
  User,
  Award,
  Video,
  ChevronRight,
  Home,
  Newspaper,
  Briefcase,
  Heart,
  Lightbulb,
  ShieldCheck,
  GalleryHorizontalEnd,
  Download,
  Building2,
  CalendarCheck
} from 'lucide-react';

export default function AdminDashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    {
      name: 'Profile',
      isHeader: true,
      subItems: [
        { name: 'Profile Settings', href: '/admin/dashboard/profile', icon: ShieldCheck },
        { name: 'Biography', href: '/admin/dashboard/home-content/about', icon: User },
        { name: 'Awards & Honors', href: '/admin/dashboard/home-content/awards', icon: Award },
        { name: 'Lifestyle Explorer', href: '/admin/dashboard/home-content/lifestyle', icon: Heart },
        { name: 'Entrepreneurial Journey', href: '/admin/dashboard/home-content/journey', icon: Lightbulb },
        { name: 'Global Impact', href: '/admin/dashboard/home-content/origin', icon: FileText },
        { name: 'Hero Visuals', href: '/admin/dashboard/home-content/hero', icon: Sparkles },
      ]
    },
    {
      name: 'System Content',
      isHeader: true,
      subItems: [
        { name: 'Institutions', href: '/admin/dashboard/institutions', icon: Building2 },
        { name: 'Meeting Requests', href: '/admin/dashboard/meetings', icon: CalendarCheck },
        { name: 'Site Information', href: '/admin/dashboard/settings', icon: Settings },
        { name: 'News & Insights', href: '/admin/dashboard/news', icon: Newspaper },
        { name: 'Photo Gallery', href: '/admin/dashboard/gallery', icon: GalleryHorizontalEnd },
        { name: 'Media Library', href: '/admin/dashboard/media', icon: ImageIcon },
        { name: 'User Access', href: '/admin/dashboard/users', icon: Users },
        { name: 'System Settings', href: '/admin/dashboard/settings', icon: Settings },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-slate-200 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-64' : 'w-20'
          } lg:sticky lg:top-0 lg:h-screen shadow-sm`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100">
            {isSidebarOpen ? (
              <span className="text-xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                AdminPanel
              </span>
            ) : (
              <span className="mx-auto font-bold text-blue-600 text-xl">AP</span>
            )}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hidden lg:block transition-colors"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
            {navItems.map((item, idx) => {
              if (item.isHeader) {
                return (
                  <div key={idx} className="space-y-1 mt-4">
                    {isSidebarOpen && (
                      <div className="px-3 py-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                          {item.name}
                        </p>
                      </div>
                    )}
                    {item.subItems.map((sub, subIdx) => {
                      const isSubActive = pathname === sub.href;
                      return (
                        <Link
                          key={subIdx}
                          href={sub.href}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${isSubActive
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                            : 'text-slate-600 hover:bg-slate-50'
                            }`}
                        >
                          <sub.icon className={`w-4 h-4 ${isSubActive ? 'text-white' : 'text-slate-500 group-hover:text-blue-600'} transition-colors`} />
                          {isSidebarOpen && <span className="text-sm font-medium">{sub.name}</span>}

                          {!isSidebarOpen && (
                            <div className="absolute left-full ml-4 px-3 py-1 bg-slate-900 text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap pointer-events-none font-bold uppercase tracking-wider border border-white/10 shadow-xl">
                              {sub.name}
                            </div>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                );
              }

              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative ${isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-700'}`} />
                  {isSidebarOpen && <span className="font-medium text-sm">{item.name}</span>}

                  {!isSidebarOpen && (
                    <div className="absolute left-full ml-4 px-3 py-1 bg-slate-900 text-white text-[10px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap pointer-events-none font-bold uppercase tracking-wider border border-white/10 shadow-xl">
                      {item.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-40 px-6 flex items-center justify-between shadow-sm/50">
          {/* Left: Search (Optional placeholder) */}
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100 transition-all w-64">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-sm text-slate-700 w-full placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            {/* Visit Website */}
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <span>Visit Website</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

            {/* Notifications */}
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                onBlur={() => setTimeout(() => setIsProfileOpen(false), 200)}
                className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-full hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
              >
                <div className="w-9 h-9 rounded-full bg-linear-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-md">
                  <span className="font-semibold text-sm">MH</span>
                </div>
                <div className="hidden md:block text-left mr-2">
                  <p className="text-sm font-semibold text-slate-700 leading-none">Monir Hossain</p>
                  <p className="text-xs text-slate-500 mt-0.5">Admin</p>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-3 border-b border-slate-50">
                    <p className="text-sm font-medium text-slate-900">Signed in as</p>
                    <p className="text-sm text-slate-500 truncate">ceo@betopia.com</p>
                  </div>

                  <div className="p-1">
                    <Link
                      href="/admin/dashboard/profile"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Your Profile
                    </Link>
                    <Link
                      href="/admin/dashboard/settings"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                  </div>

                  <div className="border-t border-slate-50 p-1 mt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50/50 p-6">
          {children}
        </main>
      </div>
    </div >
  );
}
