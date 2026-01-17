'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Save,
  Loader2,
  Globe,
  Upload,
  Plus,
  Trash2,
  Briefcase,
  FileText
} from 'lucide-react';
import Image from 'next/image';
import Swal from 'sweetalert2';

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
});

export default function OriginStoryManager() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [data, setData] = useState({
    badge: "",
    titlePart1: "",
    titlePart2: "",
    description: "",
    image: "",
    stats: []
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/admin/origin');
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

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const uploadFormData = new FormData();
    uploadFormData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData
      });
      const result = await res.json();
      if (result.success) {
        setData({ ...data, image: result.data.url });
        Toast.fire({ icon: 'success', title: 'Asset uploaded to Cloudinary' });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  const handleStatChange = (index, field, value) => {
    const newStats = [...data.stats];
    newStats[index][field] = value;
    setData({ ...data, stats: newStats });
  };

  const addStat = () => {
    if (data.stats.length >= 4) {
      Toast.fire({ icon: 'warning', title: "Maximum 4 stats allowed" });
      return;
    }
    setData({
      ...data,
      stats: [...data.stats, { value: "", label: "", icon: "Briefcase" }]
    });
  };

  const removeStat = (index) => {
    const newStats = data.stats.filter((_, i) => i !== index);
    setData({ ...data, stats: newStats });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/origin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        Swal.fire({
          icon: 'success',
          title: 'Section Published',
          text: 'Origin Story content is now live globally.',
          timer: 1500,
          showConfirmButton: false,
          customClass: { popup: 'rounded-4xl' }
        });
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
        <p className="text-slate-500 font-medium animate-pulse uppercase tracking-[0.2em] text-xs">Synchronizing Core Narrative...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-20 p-4 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl transition-all shadow-sm active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Origin Story Editor</h1>
            <p className="text-slate-500 text-sm font-medium">Manage the global impact narrative and brand visual</p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || uploading}
          className="flex items-center gap-2 px-10 py-4 bg-slate-900 hover:bg-blue-600 disabled:bg-slate-400 text-white rounded-2xl shadow-xl transition-all active:scale-95 font-black uppercase text-[10px] tracking-widest"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? "Deploying..." : "Publish Changes"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Form */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-50 rounded-xl">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest italic">Core Parameters</h2>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Badge Narrative</label>
                <input
                  type="text"
                  value={data.badge}
                  onChange={(e) => setData({ ...data, badge: e.target.value })}
                  className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Main Accent Part 1</label>
                <input
                  type="text"
                  value={data.titlePart1}
                  onChange={(e) => setData({ ...data, titlePart1: e.target.value })}
                  className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-blue-600"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Heading Part 2</label>
              <input
                type="text"
                value={data.titlePart2}
                onChange={(e) => setData({ ...data, titlePart2: e.target.value })}
                className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Detailed Description</label>
              <textarea
                rows={5}
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
                className="w-full px-6 py-4 bg-white border border-slate-200 rounded-3xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-medium text-slate-600 leading-relaxed"
              />
            </div>
          </div>

          {/* Stats Manager */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 rounded-xl">
                  <Briefcase className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest italic">Performance Metrics</h2>
              </div>
              <button
                onClick={addStat}
                className="p-2 hover:bg-slate-50 rounded-full border border-slate-100 transition-all text-blue-600"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.stats?.map((stat, index) => (
                <div key={index} className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 space-y-4 relative group">
                  <button
                    onClick={() => removeStat(index)}
                    className="absolute -top-2 -right-2 w-8 h-8 bg-white text-red-500 rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity border border-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Metric Value</label>
                    <input
                      type="text"
                      value={stat.value}
                      placeholder="e.g. 22+"
                      onChange={(e) => handleStatChange(index, 'value', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-none text-lg font-black text-amber-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Metric Label</label>
                    <input
                      type="text"
                      value={stat.label}
                      placeholder="e.g. Global Ventures"
                      onChange={(e) => handleStatChange(index, 'label', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl outline-none text-xs font-bold text-slate-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Image Visual */}
        <div className="space-y-8">
          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl space-y-6 flex flex-col items-center text-center">
            <h2 className="text-white text-lg font-black uppercase tracking-widest italic">Experience Visual</h2>
            <div className="relative w-full aspect-3/4 rounded-3xl overflow-hidden group">
              {data.image ? (
                <>
                  <Image src={data.image} alt="Origin" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                    <label className="p-4 bg-white/20 backdrop-blur-md rounded-full cursor-pointer hover:bg-white/30 transition-all">
                      <Upload className="w-6 h-6 text-white" />
                      <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" />
                    </label>
                  </div>
                </>
              ) : (
                <label className="w-full h-full border-4 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-all text-white/40 gap-4">
                  <div className="p-5 bg-white/5 rounded-2xl">
                    {uploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Plus className="w-8 h-8" />}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">{uploading ? "CLOUD_PROCESS..." : "INIT_VISUAL"}</span>
                  <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" />
                </label>
              )}
            </div>

            <div className="w-full p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">Global CDN Delivery</span>
              </div>
              <p className="text-[10px] font-medium text-slate-400 text-left leading-relaxed">
                Images are automatically optimized for mobile and desktop screens via Cloudinary edge nodes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
