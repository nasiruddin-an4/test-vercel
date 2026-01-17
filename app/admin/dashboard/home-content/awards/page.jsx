'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Save,
  Loader2,
  Trophy,
  Youtube,
  Info,
  Play
} from 'lucide-react';
import Swal from 'sweetalert2';

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
});

export default function AwardsManager() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState({
    badge: "",
    titleLine1: "",
    titleLine2: "",
    description: "",
    videoUrl: ""
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/admin/awards');
      const result = await res.json();
      if (result.success) {
        setData(result.data);
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: "Failed to load content" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/awards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        Swal.fire({
          icon: 'success',
          title: 'Section Updated',
          text: 'Vision to Venture content successfully updated.',
          timer: 1500,
          showConfirmButton: false,
          customClass: {
            popup: 'rounded-4xl',
          }
        });
      } else {
        Toast.fire({ icon: 'error', title: "Update failed" });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: "An error occurred" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 animate-pulse font-medium">Synchronizing content...</p>
      </div>
    );
  }

  return (
    <div className="pb-20 px-16 py-2">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-md cursor-pointer transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Vision to Venture Editor</h1>
            <p className="text-slate-500 text-sm font-medium">Manage the origin story and featured video</p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-900 disabled:bg-slate-400 text-white rounded-md cursor-pointer transition-all active:scale-95 font-black uppercase text-[10px] tracking-widest"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? "Deploying..." : "Save Changes"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Text Content */}
        <div className="bg-white p-8 rounded-md border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-xl">
              <Trophy className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest italic">Narrative Parameters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Badge Indicator</label>
              <input
                type="text"
                value={data.badge}
                onChange={(e) => setData({ ...data, badge: e.target.value })}
                className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-md focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Title Fragment (Venture)</label>
              <input
                type="text"
                value={data.titleLine2}
                onChange={(e) => setData({ ...data, titleLine2: e.target.value })}
                className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-md focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-blue-600"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Main Heading Part 1</label>
            <input
              type="text"
              value={data.titleLine1}
              onChange={(e) => setData({ ...data, titleLine1: e.target.value })}
              className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-md focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Narrative Content</label>
            <textarea
              rows={4}
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              className="w-full px-6 py-4 bg-white border border-slate-200 rounded-md focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-medium text-slate-600 leading-relaxed"
            />
          </div>
        </div>

        {/* Video Config */}
        <div className="bg-slate-900 p-8 rounded-md border border-white/10 space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-500 rounded-xl">
              <Youtube className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-black text-white uppercase tracking-widest italic">Media Integration</h2>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1 font-mono">SOURCE_URL // YouTube</label>
              <div className="relative">
                <input
                  type="text"
                  value={data.videoUrl}
                  onChange={(e) => setData({ ...data, videoUrl: e.target.value })}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-md focus:bg-white focus:text-slate-900 outline-none transition-all text-sm font-mono text-blue-400 pl-12 shadow-inner"
                />
                <Play className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
            </div>

            <div className="p-6 bg-white/5 rounded-md border border-white/5 flex items-start gap-4">
              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-black text-white uppercase tracking-wider">Sync Information</p>
                <p className="text-[10px] font-medium text-slate-400 leading-relaxed uppercase tracking-wide">
                  Ensure the URL is a direct link to the video. The system will automatically generate the thumbnail and extract the embed ID for the live site.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
