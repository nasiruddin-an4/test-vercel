'use client';

import { useState, useEffect } from 'react';
import {
  User,
  Mail,
  MapPin,
  Briefcase,
  Globe,
  Image as ImageIcon,
  Upload,
  Save,
  Loader2,
  Calendar,
  Phone,
  Linkedin,
  Twitter,
  ExternalLink,
  ShieldCheck,
  Heart,
  Plus,
  Trash2,
  Target,
  Lightbulb,
  Quote,
  GraduationCap,
  TrendingUp,
  Zap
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

export default function AdminProfileManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    avatar: '',
    visionQuote: '',
    beliefQuote: '',
    journeyQuote: '',
    social: {
      linkedin: '',
      twitter: '',
      website: ''
    },
    partnership: {
      name: "",
      role: "",
      bio: "",
      description: ""
    },
    ventures: [],
    academics: {
      quote: '',
      credentials: []
    },
    visionItems: []
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/admin/profile');
      const result = await res.json();
      if (result.success) {
        setFormData(result.data);
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
      Toast.fire({ icon: 'error', title: 'Failed to load profile' });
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
      const data = await res.json();
      if (data.success) {
        setFormData(prev => ({ ...prev, avatar: data.data.url }));
        Toast.fire({ icon: 'success', title: 'Avatar updated' });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await res.json();
      if (result.success) {
        Swal.fire({
          icon: 'success',
          title: 'Identity Updated',
          text: 'Global profile data has been synchronized.',
          timer: 1500,
          showConfirmButton: false,
          customClass: { popup: 'rounded-4xl' }
        });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Update failed' });
    } finally {
      setSaving(false);
    }
  };

  // Ventures Handling
  const addVenture = () => setFormData(prev => ({ ...prev, ventures: [...(prev.ventures || []), ""] }));
  const updateVenture = (index, value) => {
    const newVentures = [...formData.ventures];
    newVentures[index] = value;
    setFormData(prev => ({ ...prev, ventures: newVentures }));
  };
  const removeVenture = (index) => setFormData(prev => ({ ...prev, ventures: prev.ventures.filter((_, i) => i !== index) }));

  // Academics Handling
  const addAcademic = () => setFormData(prev => ({
    ...prev,
    academics: {
      ...prev.academics,
      credentials: [...(prev.academics?.credentials || []), ""]
    }
  }));
  const updateAcademic = (index, value) => {
    const newCreds = [...formData.academics.credentials];
    newCreds[index] = value;
    setFormData(prev => ({ ...prev, academics: { ...prev.academics, credentials: newCreds } }));
  };
  const removeAcademic = (index) => setFormData(prev => ({
    ...prev,
    academics: {
      ...prev.academics,
      credentials: prev.academics.credentials.filter((_, i) => i !== index)
    }
  }));

  // Vision Items Handling
  const addVisionItem = () => setFormData(prev => ({
    ...prev,
    visionItems: [...(prev.visionItems || []), { title: '', description: '', color: 'blue' }]
  }));
  const updateVisionItem = (index, field, value) => {
    const newItems = [...formData.visionItems];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData(prev => ({ ...prev, visionItems: newItems }));
  };
  const removeVisionItem = (index) => setFormData(prev => ({ ...prev, visionItems: prev.visionItems.filter((_, i) => i !== index) }));

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">Accessing Profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto pb-20 p-4 space-y-8">
      {/* Page Header */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
        <div className="flex items-center gap-6 relative z-10">
          <div className="relative w-24 h-24 rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 group shadow-lg">
            {formData.avatar ? (
              <Image src={formData.avatar} alt="Profile" fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-300">
                <User className="w-10 h-10" />
              </div>
            )}
            <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center cursor-pointer">
              <Upload className="w-6 h-6 text-white" />
              <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" />
            </label>
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Profile Identity Center</h1>
            <div className="flex flex-wrap gap-3 mt-2">
              <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Administrative Node
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full">
                <Globe className="w-3.5 h-3.5" />
                Live Environment
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-10 py-5 bg-slate-900 hover:bg-blue-600 disabled:bg-slate-400 text-white rounded-4xl shadow-xl transition-all active:scale-95 font-black uppercase text-[10px] tracking-[0.2em] relative z-10 overflow-hidden group/btn"
        >
          <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
          <span className="relative z-10 flex items-center gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? 'Synchronizing...' : 'Deploy Profile Updates'}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area (8 cols) */}
        <div className="lg:col-span-8 space-y-8">

          {/* Identity & Bio */}
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-2xl"><User className="w-5 h-5" /></div>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Core Persona</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Legal Full Name</label>
                <input
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Muhammad Monir Hossain"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Executive Designation</label>
                <input
                  value={formData.role || ''}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="e.g. Founder & CEO"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Professional Narrative</label>
              <textarea
                rows={6}
                value={formData.bio || ''}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Write your professional biography here..."
                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-3xl focus:bg-white focus:border-blue-600 outline-none transition-all text-sm font-medium text-slate-600 leading-relaxed resize-none"
              />
            </div>
          </div>

          {/* Academic Foundation */}
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-2xl"><GraduationCap className="w-5 h-5" /></div>
                <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Academic Foundation</h2>
              </div>
              <button
                onClick={addAcademic}
                className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Foundational Philosophy (Quote)</label>
                <input
                  value={formData.academics?.quote || ''}
                  onChange={(e) => setFormData({ ...formData, academics: { ...formData.academics, quote: e.target.value } })}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-emerald-600 outline-none transition-all text-sm font-bold italic text-slate-700"
                />
              </div>

              <div className="grid grid-cols-1 gap-4">
                {formData.academics?.credentials?.map((cred, index) => (
                  <div key={index} className="flex gap-3 group items-center">
                    <div className="w-full">
                      <input
                        value={cred}
                        onChange={(e) => updateAcademic(index, e.target.value)}
                        placeholder={`Credential #${index + 1}`}
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-800 focus:bg-white focus:border-emerald-500 transition-all outline-none"
                      />
                    </div>
                    <button
                      onClick={() => removeAcademic(index)}
                      className="p-3 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Global Future Horizon */}
          <div className="bg-slate-900 p-10 rounded-[4rem] border border-white/10 shadow-2xl space-y-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-indigo-600 via-purple-600 to-blue-600"></div>

            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 text-white rounded-3xl backdrop-blur-xl border border-white/20"><TrendingUp className="w-6 h-6" /></div>
                <div>
                  <h2 className="text-sm font-black text-white uppercase tracking-[0.3em]">Global Future Horizon</h2>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Strategic Multi-Node Vision</p>
                </div>
              </div>
              <button
                onClick={addVisionItem}
                className="p-3 bg-white/10 text-white rounded-2xl hover:bg-white/20 transition-all border border-white/10"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              {formData.visionItems?.map((item, index) => (
                <div key={index} className="bg-white/5 border border-white/10 p-6 rounded-[2.5rem] space-y-4 group/item hover:bg-white/[0.07] transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <select
                        value={item.color}
                        onChange={(e) => updateVisionItem(index, 'color', e.target.value)}
                        className="bg-transparent text-[10px] font-black uppercase text-blue-400 border border-white/10 rounded-lg px-2 py-1 outline-none transition-all focus:border-blue-500"
                      >
                        <option value="blue" className="bg-slate-900">Blue Node</option>
                        <option value="emerald" className="bg-slate-900">Emerald Node</option>
                        <option value="amber" className="bg-slate-900">Amber Node</option>
                        <option value="rose" className="bg-slate-900">Rose Node</option>
                      </select>
                      <Zap className={`w-3.5 h-3.5 ${item.color === 'emerald' ? 'text-emerald-400' : item.color === 'rose' ? 'text-rose-400' : item.color === 'amber' ? 'text-amber-400' : 'text-blue-400'}`} />
                    </div>
                    <button onClick={() => removeVisionItem(index)} className="p-2 text-white/20 hover:text-red-400 transition-colors opacity-0 group-item/hover:opacity-100">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    value={item.title}
                    onChange={(e) => updateVisionItem(index, 'title', e.target.value)}
                    placeholder="Vision Node Title"
                    className="w-full bg-transparent border-b border-white/10 py-2 text-white font-black text-xs uppercase tracking-widest focus:border-blue-500 outline-none transition-all placeholder:text-white/20"
                  />
                  <textarea
                    rows={3}
                    value={item.description}
                    onChange={(e) => updateVisionItem(index, 'description', e.target.value)}
                    placeholder="Strategic Description..."
                    className="w-full bg-transparent text-white/50 text-[11px] font-medium leading-relaxed outline-none resize-none placeholder:text-white/10"
                  />
                </div>
              ))}
            </div>

            {(!formData.visionItems || formData.visionItems.length === 0) && (
              <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[3rem]">
                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.4em]">No Vision Nodes Configured</p>
              </div>
            )}
          </div>

          {/* Partnership */}
          <div className="bg-pink-50/50 p-8 rounded-[3rem] border border-pink-100 space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-pink-100 text-pink-600 rounded-2xl"><Heart className="w-5 h-5" /></div>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Leadership Partnership</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-pink-400 pl-1">Partner Name</label>
                <input
                  value={formData.partnership?.name || ''}
                  onChange={(e) => setFormData({ ...formData, partnership: { ...formData.partnership, name: e.target.value } })}
                  className="w-full px-6 py-4 bg-white border border-pink-100 rounded-2xl focus:border-pink-500 outline-none transition-all text-sm font-bold text-slate-900"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-pink-400 pl-1">Corporate Role</label>
                <input
                  value={formData.partnership?.role || ''}
                  onChange={(e) => setFormData({ ...formData, partnership: { ...formData.partnership, role: e.target.value } })}
                  className="w-full px-6 py-4 bg-white border border-pink-100 rounded-2xl focus:border-pink-500 outline-none transition-all text-sm font-bold text-slate-900"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-pink-400 pl-1">Partner Narrative</label>
              <textarea
                rows={4}
                value={formData.partnership?.description || ''}
                onChange={(e) => setFormData({ ...formData, partnership: { ...formData.partnership, description: e.target.value } })}
                className="w-full px-6 py-4 bg-white border border-pink-100 rounded-3xl focus:border-pink-500 outline-none transition-all text-sm font-medium text-slate-600 leading-relaxed resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-pink-400 pl-1">Manifesto Quote</label>
              <input
                value={formData.partnership?.bio || ''}
                onChange={(e) => setFormData({ ...formData, partnership: { ...formData.partnership, bio: e.target.value } })}
                className="w-full px-6 py-4 bg-white border border-pink-100 rounded-2xl focus:border-pink-500 outline-none transition-all text-sm font-bold italic text-pink-600"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Space (4 cols) */}
        <div className="lg:col-span-4 space-y-8">

          {/* Main Info Sidecard */}
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-50 text-amber-600 rounded-2xl"><Lightbulb className="w-5 h-5" /></div>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Core Philosophy</h2>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1 flex items-center gap-2">
                  <Target className="w-3 h-3" /> Vision Quote
                </label>
                <textarea
                  rows={2}
                  value={formData.visionQuote || ''}
                  onChange={(e) => setFormData({ ...formData, visionQuote: e.target.value })}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-amber-500 outline-none transition-all text-xs font-bold italic text-slate-700 resize-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1 flex items-center gap-2">
                  <Zap className="w-3 h-3 text-amber-500" /> Key Belief
                </label>
                <textarea
                  rows={2}
                  value={formData.beliefQuote || ''}
                  onChange={(e) => setFormData({ ...formData, beliefQuote: e.target.value })}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-amber-500 outline-none transition-all text-xs font-bold italic text-slate-700 resize-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1 flex items-center gap-2">
                  <Quote className="w-3 h-3" /> Journey Philo
                </label>
                <textarea
                  rows={2}
                  value={formData.journeyQuote || ''}
                  onChange={(e) => setFormData({ ...formData, journeyQuote: e.target.value })}
                  className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:border-amber-500 outline-none transition-all text-xs font-bold italic text-slate-700 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Ventures List */}
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl"><Briefcase className="w-5 h-5" /></div>
                <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em]">Global Ventures</h2>
              </div>
              <button
                onClick={addVenture}
                className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {formData.ventures?.map((venture, index) => (
                <div key={index} className="flex gap-2 group">
                  <input
                    value={venture}
                    onChange={(e) => updateVenture(index, e.target.value)}
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black text-slate-700 focus:bg-white focus:border-indigo-500 outline-none transition-all uppercase tracking-wider"
                    placeholder="Venture Name"
                  />
                  <button
                    onClick={() => removeVenture(index)}
                    className="p-3 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Social Infrastructure */}
          <div className="bg-slate-900 p-8 rounded-[3rem] shadow-2xl space-y-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
            <h2 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">Network Topology</h2>

            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] pl-1">LinkedIn ID</label>
                <div className="relative">
                  <input
                    value={formData.social?.linkedin || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, social: { ...prev.social, linkedin: e.target.value } }))}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none text-[10px] text-white focus:bg-white/10 focus:border-blue-500 transition-all font-mono"
                  />
                  <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] pl-1">Global Portal (X)</label>
                <div className="relative">
                  <input
                    value={formData.social?.twitter || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, social: { ...prev.social, twitter: e.target.value } }))}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none text-[10px] text-white focus:bg-white/10 focus:border-sky-500 transition-all font-mono"
                  />
                  <Twitter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-400" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] pl-1">Official Domain</label>
                <div className="relative">
                  <input
                    value={formData.social?.website || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, social: { ...prev.social, website: e.target.value } }))}
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none text-[10px] text-white focus:bg-white/10 focus:border-emerald-500 transition-all font-mono"
                  />
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest text-center">Contact Protocol</h2>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">Primary Email</label>
                <div className="relative">
                  <input
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-11 py-4 bg-slate-50 rounded-2xl text-[10px] font-black text-slate-900 border border-slate-100 focus:bg-white transition-all outline-none"
                  />
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">Active Mobile</label>
                <div className="relative">
                  <input
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-11 py-4 bg-slate-50 rounded-2xl text-[10px] font-black text-slate-900 border border-slate-100 focus:bg-white transition-all outline-none"
                  />
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">Location Node</label>
                <div className="relative">
                  <input
                    value={formData.location || ''}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full pl-11 py-4 bg-slate-50 rounded-2xl text-[10px] font-black text-slate-900 border border-slate-100 focus:bg-white transition-all outline-none"
                  />
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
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
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3b82f6; }
      `}</style>
    </div>
  );
}
