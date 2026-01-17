'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Save,
  Loader2,
  Info,
  Quote as QuoteIcon,
  TrendingUp,
  Plus,
  Trash2,
  Users,
  Globe,
  CheckCircle2,
  Award
} from 'lucide-react';
import Swal from 'sweetalert2';

const ICON_OPTIONS = {
  Users: Users,
  Globe: Globe,
  CheckCircle2: CheckCircle2,
  Award: Award,
};

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
});

export default function AboutManager() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState({
    badge: "",
    name: "",
    description: "",
    journeyIntro: "",
    quote: "",
    journeyTitle: "",
    journeyDescription: "",
    stats: []
  });

  useEffect(() => {
    fetchAboutData();
  }, []);

  const fetchAboutData = async () => {
    try {
      const res = await fetch('/api/admin/about');
      const result = await res.json();
      if (result.success) {
        setData(result.data);
      } else {
        Toast.fire({ icon: 'error', title: "Failed to load about data" });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: "An error occurred" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/about', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        Swal.fire({
          icon: 'success',
          title: 'Section Updated',
          text: 'About content successfully synchronized.',
          timer: 1500,
          showConfirmButton: false,
          customClass: {
            popup: 'rounded-[2rem]',
          }
        });
      } else {
        Toast.fire({ icon: 'error', title: result.error || "Update failed" });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: "An error occurred during save" });
    } finally {
      setSaving(false);
    }
  };

  const updateStat = (index, field, value) => {
    const newStats = [...data.stats];
    newStats[index] = { ...newStats[index], [field]: value };
    setData({ ...data, stats: newStats });
  };

  const addStat = () => {
    if (data.stats.length >= 4) {
      Toast.fire({ icon: 'error', title: "Maximum 4 stats allowed" });
      return;
    }
    setData({
      ...data,
      stats: [...data.stats, { label: "New Stat", value: "0", icon: "Users", color: "text-blue-600" }]
    });
  };

  const removeStat = (index) => {
    const newStats = data.stats.filter((_, i) => i !== index);
    setData({ ...data, stats: newStats });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 animate-pulse">Loading about content...</p>
      </div>
    );
  }

  return (
    <div className="pb-20 px-16 py-2">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">About Section Manager</h1>
            <p className="text-slate-500">Customize the homepage about section content</p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-md cursor-pointer transition-all active:scale-95"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? "Saving Changes..." : "Save Changes"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column - Text Content */}
        <div className="lg:col-span-2 space-y-6">

          {/* Personality Box */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">Personal Info</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Badge Text</label>
                <input
                  type="text"
                  value={data.badge}
                  onChange={(e) => setData({ ...data, badge: e.target.value })}
                  placeholder="e.g. About Muhammad Monir Hossain's"
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-slate-900"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Name</label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-slate-900"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Main Description</label>
              <textarea
                rows={3}
                value={data.description}
                onChange={(e) => setData({ ...data, description: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-slate-900"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Intro Paragraph (Journey Start)</label>
              <textarea
                rows={3}
                value={data.journeyIntro}
                onChange={(e) => setData({ ...data, journeyIntro: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-slate-900"
              />
            </div>
          </div>

          {/* Inspirational Quote */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <QuoteIcon className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-bold text-slate-900">Inspirational Quote</h2>
            </div>
            <textarea
              rows={2}
              value={data.quote}
              onChange={(e) => setData({ ...data, quote: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-xl font-medium italic text-indigo-900"
            />
          </div>

          {/* Journey Card Edit */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-bold text-slate-900">Journey Details</h2>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-purple-900">Journey Title</label>
                <input
                  type="text"
                  value={data.journeyTitle}
                  onChange={(e) => setData({ ...data, journeyTitle: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all text-slate-900"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Journey Description</label>
                <textarea
                  rows={3}
                  value={data.journeyDescription}
                  onChange={(e) => setData({ ...data, journeyDescription: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all text-slate-900"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Column - Stats */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900">Stats</h2>
              </div>
              <button
                onClick={addStat}
                className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                title="Add Stat"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {data.stats.map((stat, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3 relative group">
                  <button
                    onClick={() => removeStat(idx)}
                    className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400">Value</label>
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => updateStat(idx, 'value', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-slate-200 rounded-md text-sm font-bold text-slate-900"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400">Label</label>
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => updateStat(idx, 'label', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-slate-200 rounded-md text-sm text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400">Icon</label>
                      <select
                        value={stat.icon}
                        onChange={(e) => updateStat(idx, 'icon', e.target.value)}
                        className="w-full px-2 py-1 bg-white border border-slate-200 rounded-md text-sm text-slate-900"
                      >
                        {Object.keys(ICON_OPTIONS).map(icon => (
                          <option key={icon} value={icon}>{icon}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400">Color (Text Class)</label>
                      <input
                        type="text"
                        value={stat.color}
                        onChange={(e) => updateStat(idx, 'color', e.target.value)}
                        placeholder="text-blue-600"
                        className="w-full px-2 py-1 bg-white border border-slate-200 rounded-md text-sm text-slate-900"
                      />
                    </div>
                  </div>
                </div>
              ))}

              {data.stats.length === 0 && (
                <p className="text-center text-slate-400 text-sm py-4">No stats added yet.</p>
              )}
            </div>
          </div>

          <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 space-y-2">
            <h3 className="font-bold text-blue-900 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Pro Tip
            </h3>
            <p className="text-sm text-blue-700 leading-relaxed">
              Updates made here will reflect immediately on the homepage. Keep the descriptions concise for the best visual appearance.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
