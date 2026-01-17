'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Save,
  Loader2,
  Briefcase,
  GraduationCap,
  Globe,
  Plus,
  Trash2,
  Lightbulb,
  Quote,
  Layout
} from 'lucide-react';
import Swal from 'sweetalert2';

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
});

export default function JourneyManager() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState({
    header: { badge: "", titlePart1: "", titlePart2: "", subtitle: "" },
    timeline: [],
    education: { title: "", credentials: [], quote: "" },
    vision: { title: "", quote: "", items: [] }
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/admin/journey');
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
      const res = await fetch('/api/admin/journey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        Swal.fire({
          icon: 'success',
          title: 'Journey Updated',
          text: 'The entrepreneurial narrative has been synchronized.',
          timer: 1500,
          showConfirmButton: false,
          customClass: { popup: 'rounded-4xl' }
        });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: "Update failed" });
    } finally {
      setSaving(false);
    }
  };

  // Timeline Handlers
  const updateTimeline = (index, field, value) => {
    const newTimeline = [...data.timeline];
    newTimeline[index][field] = value;
    setData({ ...data, timeline: newTimeline });
  };

  const addTimelineItem = () => {
    setData({
      ...data,
      timeline: [...data.timeline, { year: "", role: "", company: "", description: "" }]
    });
  };

  const removeTimelineItem = (index) => {
    setData({
      ...data,
      timeline: data.timeline.filter((_, i) => i !== index)
    });
  };

  // Education Handlers
  const updateCredential = (index, value) => {
    const newCreds = [...data.education.credentials];
    newCreds[index] = value;
    setData({ ...data, education: { ...data.education, credentials: newCreds } });
  };

  const addCredential = () => {
    setData({
      ...data,
      education: { ...data.education, credentials: [...data.education.credentials, ""] }
    });
  };

  const removeCredential = (index) => {
    setData({
      ...data,
      education: { ...data.education, credentials: data.education.credentials.filter((_, i) => i !== index) }
    });
  };

  // Vision Handlers
  const updateVisionItem = (index, field, value) => {
    const newItems = [...data.vision.items];
    newItems[index][field] = value;
    setData({ ...data, vision: { ...data.vision, items: newItems } });
  };

  const addVisionItem = () => {
    setData({
      ...data,
      vision: { ...data.vision, items: [...data.vision.items, { title: "", description: "", color: "blue" }] }
    });
  };

  const removeVisionItem = (index) => {
    setData({
      ...data,
      vision: { ...data.vision, items: data.vision.items.filter((_, i) => i !== index) }
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Loading Journey Data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto pb-20 p-4 space-y-10">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => router.back()} className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl transition-all shadow-sm active:scale-95">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Entrepreneurial Journey</h1>
            <p className="text-slate-500 text-sm font-medium">Manage your career timeline and future vision</p>
          </div>
        </div>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-10 py-4 bg-slate-900 hover:bg-blue-600 disabled:bg-slate-400 text-white rounded-2xl shadow-xl transition-all active:scale-95 font-black uppercase text-[10px] tracking-widest">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? "Synchronizing..." : "Publish Journey"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Section 1: Header & Quote */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-sky-50 rounded-xl"><Layout className="w-5 h-5 text-sky-600" /></div>
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest">Section Header</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Badge Text</label>
                <input value={data.header.badge} onChange={(e) => setData({ ...data, header: { ...data.header, badge: e.target.value } })} className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Accent Title</label>
                <input value={data.header.titlePart2} onChange={(e) => setData({ ...data, header: { ...data.header, titlePart2: e.target.value } })} className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-blue-600" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Main Title Part 1</label>
              <input value={data.header.titlePart1} onChange={(e) => setData({ ...data, header: { ...data.header, titlePart1: e.target.value } })} className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Description / Quote</label>
              <textarea rows={3} value={data.header.subtitle} onChange={(e) => setData({ ...data, header: { ...data.header, subtitle: e.target.value } })} className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-medium text-slate-600" />
            </div>
          </div>

          {/* Section 2: Timeline */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-xl"><Briefcase className="w-5 h-5 text-blue-600" /></div>
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest">Career Timeline</h2>
              </div>
              <button onClick={addTimelineItem} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all"><Plus className="w-5 h-5" /></button>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {data.timeline.map((item, index) => (
                <div key={index} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4 relative group">
                  <button onClick={() => removeTimelineItem(index)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 className="w-4 h-4" /></button>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em]">Time Period</label>
                      <input value={item.year} onChange={(e) => updateTimeline(index, 'year', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 transition-all outline-none" placeholder="2020 - 2024" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em]">Role / Position</label>
                      <input value={item.role} onChange={(e) => updateTimeline(index, 'role', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 transition-all outline-none" placeholder="Founder & CEO" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em]">Organization</label>
                    <input value={item.company} onChange={(e) => updateTimeline(index, 'company', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 transition-all outline-none" placeholder="Global Tech Ltd." />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em]">Context / Highlights</label>
                    <textarea rows={2} value={item.description} onChange={(e) => updateTimeline(index, 'description', e.target.value)} className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium leading-relaxed text-slate-600 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 transition-all outline-none" placeholder="Briefly describe your impact..." />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Education & Vision */}
        <div className="space-y-8">

          {/* Section 3: Education */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 rounded-xl"><GraduationCap className="w-5 h-5 text-amber-600" /></div>
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest">Academic Portfolio</h2>
              </div>
              <button onClick={addCredential} className="p-2 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition-all"><Plus className="w-5 h-5" /></button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Education Legend Quote</label>
                <textarea rows={2} value={data.education.quote} onChange={(e) => setData({ ...data, education: { ...data.education, quote: e.target.value } })} className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl text-xs font-medium italic text-slate-600 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 transition-all outline-none" />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Credentials</label>
                {data.education.credentials.map((cred, index) => (
                  <div key={index} className="flex gap-2 group">
                    <input value={cred} onChange={(e) => updateCredential(index, e.target.value)} className="flex-1 px-5 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all" />
                    <button onClick={() => removeCredential(index)} className="p-3 text-slate-300 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 4: Vision */}
          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-xl border border-white/10"><Globe className="w-5 h-5 text-indigo-400" /></div>
                <h2 className="text-lg font-black text-white uppercase tracking-widest italic">Long Term Vision</h2>
              </div>
              <button onClick={addVisionItem} className="p-2 bg-white/5 text-indigo-400 rounded-lg border border-white/10 hover:bg-white/10 transition-all"><Plus className="w-5 h-5" /></button>
            </div>

            <div className="space-y-4">
              {data.vision.items.map((item, index) => (
                <div key={index} className="p-5 bg-white/5 rounded-3xl border border-white/10 space-y-4 relative group">
                  <button onClick={() => removeVisionItem(index)} className="absolute top-4 right-4 text-white/20 hover:text-red-400 transition-all"><Trash2 className="w-4 h-4" /></button>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-white/40 uppercase tracking-widest">Objective</label>
                      <input value={item.title} onChange={(e) => updateVisionItem(index, 'title', e.target.value)} className="w-full bg-transparent border-b border-white/10 pb-1 text-white text-sm font-bold outline-none focus:border-indigo-500 transition-all" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-white/40 uppercase tracking-widest">Indicator Color</label>
                      <select value={item.color} onChange={(e) => updateVisionItem(index, 'color', e.target.value)} className="w-full bg-slate-800 text-white rounded-lg px-2 py-1 text-xs font-bold outline-none">
                        <option value="blue">Blue (Impact)</option>
                        <option value="emerald">Emerald (Smart City)</option>
                        <option value="amber">Amber (Global)</option>
                        <option value="rose">Rose (Future)</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-white/40 uppercase tracking-widest">Vision Payload</label>
                    <textarea rows={2} value={item.description} onChange={(e) => updateVisionItem(index, 'description', e.target.value)} className="w-full bg-transparent border border-white/5 rounded-xl p-3 text-xs text-slate-300 font-medium leading-relaxed outline-none focus:bg-white/5 transition-all" />
                  </div>
                </div>
              ))}

              <div className="pt-6 border-t border-white/10 text-center">
                <label className="text-[10px] font-black tracking-widest text-white/40 uppercase block mb-3">Manifesto Quote</label>
                <div className="relative">
                  <Quote className="w-10 h-10 text-white/5 absolute -top-4 -left-2" />
                  <textarea rows={2} value={data.vision.quote} onChange={(e) => setData({ ...data, vision: { ...data.vision, quote: e.target.value } })} className="w-full bg-transparent text-center text-indigo-200 font-bold italic outline-none text-sm resize-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
      `}</style>
    </div>
  );
}
