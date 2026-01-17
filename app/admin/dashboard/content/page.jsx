'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Image as ImageIcon,
  Video,
  Newspaper,
  Award,
  BookOpen,
  Briefcase,
  PenTool,
  ArrowRight,
  Plus
} from 'lucide-react';

export default function ContentManager() {
  const sections = [
    {
      title: "News & Insights",
      description: "Post news articles and updates",
      icon: Newspaper,
      color: "purple",
      items: 12,
      lastUpdated: "1 day ago"
    },
    {
      title: "Biography",
      description: "Edit personal bio and timeline",
      icon: FileText,
      color: "emerald",
      items: 1,
      lastUpdated: "1 week ago"
    },
    {
      title: "Awards",
      description: "Manage awards and recognitions",
      icon: Award,
      color: "amber",
      items: 8,
      lastUpdated: "3 days ago"
    },
    {
      title: "Gallery",
      description: "Update photo gallery albums",
      icon: ImageIcon,
      color: "rose",
      items: 45,
      lastUpdated: "5 hours ago"
    },
    {
      title: "Videos",
      description: "Manage Featured videos and links",
      icon: Video,
      color: "red",
      items: 10,
      lastUpdated: "2 days ago"
    },
    {
      title: "About Section",
      description: "Manage homepage about section content",
      icon: Briefcase,
      color: "indigo",
      items: 1,
      lastUpdated: "Just now",
      href: "/admin/dashboard/content/about"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Content Manager</h1>
          <p className="text-slate-500 mt-1">Select a section to edit content</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg shadow-blue-500/20 transition-all active:scale-95">
          <Plus className="w-4 h-4" />
          <span>New Entry</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section, idx) => (
          <Link
            key={idx}
            href={section.href || "#"}
            className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${section.color}-50 text-${section.color}-600 group-hover:scale-110 transition-transform`}>
                <section.icon className="w-6 h-6" />
              </div>
              <span className="px-2.5 py-1 text-xs font-semibold bg-slate-50 text-slate-500 rounded-full border border-slate-100">
                {section.items} items
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
              {section.title}
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              {section.description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <span className="text-xs text-slate-400">
                Updated {section.lastUpdated}
              </span>
              <div className="flex items-center gap-1 text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">
                Edit
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
