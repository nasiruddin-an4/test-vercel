'use client';

import { useState, useEffect } from 'react';
import {
  CalendarCheck,
  Newspaper,
  Image,
  Building2,
  Route,
  Calendar,
  ArrowRight,
  Users,
  Award,
  Compass
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch('/api/admin/dashboard');
      const data = await res.json();
      if (data.stats) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-500 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const sections = [
    {
      title: 'Meeting Requests',
      description: 'Manage appointment requests from visitors',
      count: stats?.totalAppointments || 0,
      pending: stats?.pendingAppointments || 0,
      icon: CalendarCheck,
      color: 'blue',
      gradient: 'from-blue-500 to-blue-600',
      href: '/admin/dashboard/meetings'
    },
    {
      title: 'News & Insights',
      description: 'Publish and manage news articles',
      count: stats?.newsCount || 0,
      icon: Newspaper,
      color: 'purple',
      gradient: 'from-purple-500 to-purple-600',
      href: '/admin/dashboard/news'
    },
    {
      title: 'Photo Gallery',
      description: 'Manage gallery images and albums',
      count: stats?.galleryCount || 0,
      icon: Image,
      color: 'pink',
      gradient: 'from-pink-500 to-pink-600',
      href: '/admin/dashboard/gallery'
    },
    {
      title: 'Journey Milestones',
      description: 'Timeline of achievements and milestones',
      count: stats?.journeyCount || 0,
      icon: Route,
      color: 'cyan',
      gradient: 'from-cyan-500 to-cyan-600',
      href: '/admin/dashboard/journey'
    },
    {
      title: 'Institutions',
      description: 'Affiliated organizations and partners',
      count: stats?.institutionsCount || 0,
      icon: Building2,
      color: 'indigo',
      gradient: 'from-indigo-500 to-indigo-600',
      href: '/admin/dashboard/institutions'
    },
    {
      title: 'Hero Section',
      description: 'Manage homepage hero visuals',
      count: null,
      icon: Compass,
      color: 'emerald',
      gradient: 'from-emerald-500 to-emerald-600',
      href: '/admin/dashboard/hero'
    }
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back! Here's your site overview.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm">
          <Calendar size={16} className="text-slate-400" />
          <span className="text-sm font-medium text-slate-600">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Section Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <Link
              key={section.title}
              href={section.href}
              className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 overflow-hidden"
            >
              {/* Card Header with Gradient */}
              <div className={`bg-gradient-to-br ${section.gradient} p-6 text-white`}>
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  {section.count !== null && (
                    <div className="text-right">
                      <p className="text-3xl font-bold">{section.count}</p>
                      <p className="text-white/80 text-xs">Total Items</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">
                      {section.title}
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">{section.description}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-50 group-hover:bg-blue-50 flex items-center justify-center transition-all group-hover:translate-x-1">
                    <ArrowRight size={18} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>

                {/* Pending Badge for Meetings */}
                {section.pending > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-full text-xs font-bold">
                      <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                      {section.pending} pending requests
                    </span>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom Quick Info */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">Need Help?</h2>
            <p className="text-slate-300 text-sm mt-1">
              Click on any section above to manage its content. Each section has detailed controls.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center px-4 py-2 bg-white/10 rounded-xl">
              <p className="text-2xl font-bold">{stats?.todayAppointments || 0}</p>
              <p className="text-xs text-slate-300">Today</p>
            </div>
            <div className="text-center px-4 py-2 bg-white/10 rounded-xl">
              <p className="text-2xl font-bold">{stats?.thisWeekAppointments || 0}</p>
              <p className="text-xs text-slate-300">This Week</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
