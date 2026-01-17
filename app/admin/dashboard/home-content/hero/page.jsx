'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  Image as ImageIcon,
  Upload,
  Loader2,
  MoveUp,
  MoveDown,
  Eye,
  Sparkles,
  Zap,
  Layout,
  Globe,
  Monitor,
  MousePointer2,
  Check
} from 'lucide-react';
import Image from 'next/image';
import Swal from 'sweetalert2';

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer);
    toast.addEventListener('mouseleave', Swal.resumeTimer);
  }
});

export default function AdminHeroPage() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [activePreview, setActivePreview] = useState(null);

  const [formData, setFormData] = useState({
    titleLine1: '',
    titleLine2: '',
    highlightText: '',
    description: '',
    imageUrl: '',
    order: 0
  });

  useEffect(() => {
    fetchSlides();
  }, []);

  const fetchSlides = async () => {
    try {
      const res = await fetch('/api/admin/hero');
      const data = await res.json();
      if (data.success) {
        setSlides(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch slides:', error);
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
        setFormData({ ...formData, imageUrl: data.data.url });
        Toast.fire({
          icon: 'success',
          title: 'Media Sync Complete',
          background: '#f8fafc',
          color: '#0f172a'
        });
      } else {
        Toast.fire({ icon: 'error', title: data.error || 'Upload failed' });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Network failure' });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const url = editingSlide
      ? `/api/admin/hero/${editingSlide._id}`
      : '/api/admin/hero';
    const method = editingSlide ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        fetchSlides();
        closeModal();
        Swal.fire({
          icon: 'success',
          title: 'Interface Updated',
          text: `Hero configuration successfully ${editingSlide ? 'optimized' : 'published'}.`,
          showConfirmButton: false,
          timer: 1500,
          customClass: {
            popup: 'rounded-[2rem]',
          }
        });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Operation failed' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Remove Asset?',
      text: "This visual will be permanently purged from the live experience.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Confirm Removal',
      cancelButtonText: 'Cancel',
      background: '#ffffff',
      customClass: {
        popup: 'rounded-[2rem]',
        title: 'text-slate-900 font-black',
        confirmButton: 'rounded-xl px-6 py-3 font-bold',
        cancelButton: 'rounded-xl px-6 py-3 font-bold'
      }
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`/api/admin/hero/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchSlides();
        Toast.fire({ icon: 'success', title: 'Asset Purged' });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Delete failed' });
    }
  };

  const openModal = (slide = null) => {
    if (slide) {
      setEditingSlide(slide);
      setFormData({
        titleLine1: slide.titleLine1 || '',
        titleLine2: slide.titleLine2 || '',
        highlightText: slide.highlightText || '',
        description: slide.description || '',
        imageUrl: slide.imageUrl || '',
        order: slide.order || 0
      });
    } else {
      setEditingSlide(null);
      setFormData({
        titleLine1: '',
        titleLine2: '',
        highlightText: '',
        description: '',
        imageUrl: '',
        order: slides.length
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSlide(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in pb-20 p-4">

      {/* Dynamic Background Ornament */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/20 rounded-full blur-3xl opacity-50 -mr-64 -mt-64"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50/20 rounded-full blur-3xl opacity-50 -ml-64 -mb-64"></div>
      </div>

      {/* Glassmorphism Header */}
      <div className="backdrop-blur-xl bg-white/70 p-6 lg:p-8 rounded-[2.5rem] border border-white shadow-[0_8px_32px_rgba(0,0,0,0.03)] flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden relative group">
        <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
        <div className="relative z-10 flex items-start gap-4">
          <div className="p-4 bg-blue-50 rounded-2xl text-blue-600 shadow-inner group-hover:scale-110 transition-transform duration-500">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2 flex items-center gap-2">
              Hero Experience <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-0.5 rounded-full tracking-widest uppercase">Live Editor</span>
            </h1>
            <p className="text-sm text-slate-500 font-medium max-w-md">
              Synchronize your homepage cinematic visuals and branding narratives with the global edge delivery.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 relative z-10">
          <a
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-100 text-slate-600 rounded-2xl font-bold text-xs hover:bg-slate-50 hover:shadow-lg hover:shadow-slate-200/20 transition-all active:scale-95 group"
          >
            <Eye className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
            <span>Preview Site</span>
          </a>
          <button
            onClick={() => openModal()}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-2xl font-black hover:bg-blue-600 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.1)] text-xs active:scale-95 relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <Plus className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Add Cinematic Slide</span>
          </button>
        </div>
      </div>

      {/* Main Grid View */}
      {loading && slides.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 bg-white/40 backdrop-blur-sm rounded-[3rem] border border-dashed border-slate-200">
          <div className="relative">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
            <div className="absolute inset-0 w-12 h-12 border-4 border-blue-50 rounded-full"></div>
          </div>
          <p className="text-slate-400 font-black text-[10px] tracking-[0.3em] uppercase mt-6 animate-pulse">Establishing Secure Sync...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {slides.map((slide, index) => (
            <div
              key={slide._id}
              className="group bg-white rounded-[2.5rem] border border-white shadow-[0_4px_24px_rgba(0,0,0,0.02)] overflow-hidden hover:shadow-[0_32px_64px_rgba(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col h-full"
            >
              {/* Media Container */}
              <div className="relative h-56 bg-slate-50 overflow-hidden">
                {slide.imageUrl ? (
                  <Image src={slide.imageUrl} alt={slide.titleLine1} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-200">
                    <ImageIcon className="w-12 h-12 opacity-10" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] mt-2">Buffer Empty</span>
                  </div>
                )}

                {/* Floating Indices */}
                <div className="absolute top-4 left-4 z-20">
                  <div className={`px-4 py-1.5 backdrop-blur-md rounded-full border text-[10px] font-black tracking-widest flex items-center gap-2 shadow-sm ${index === 0 ? 'bg-blue-600/90 text-white border-blue-500/50' : 'bg-white/90 text-slate-900 border-white'
                    }`}>
                    {index === 0 ? <Zap className="w-3.5 h-3.5 fill-current" /> : <Monitor className="w-3.5 h-3.5" />}
                    {index === 0 ? 'ACTIVE VISUAL' : `SLIDE ${index + 1}`}
                  </div>
                </div>

                {/* Micro Action Overlay */}
                <div className="absolute inset-x-4 bottom-4 z-20 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="p-2 bg-white/80 backdrop-blur-xl rounded-2xl flex gap-2 shadow-2xl border border-white">
                    <button onClick={() => openModal(slide)} className="flex-1 bg-slate-900 hover:bg-blue-600 text-white py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest active:scale-95 shadow-lg">
                      <Edit2 className="w-3.5 h-3.5" /> Configure
                    </button>
                    <button onClick={() => handleDelete(slide._id)} className="w-12 bg-red-50 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all flex items-center justify-center active:scale-95 group/del">
                      <Trash2 className="w-4 h-4 group-hover/del:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>

                <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Data Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex-1">
                  <h3 className="text-lg font-black text-slate-900 leading-tight mb-2 line-clamp-2">
                    {slide.titleLine1} <span className="text-blue-600">{slide.titleLine2}</span>
                  </h3>
                  <div className="px-2 py-0.5 bg-blue-50 inline-block rounded-md mb-3">
                    <p className="text-[10px] font-bold text-blue-600 italic tracking-tight">"{slide.highlightText}"</p>
                  </div>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed line-clamp-2 italic mb-4">
                    {slide.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.15em]">Modified {new Date(slide.updatedAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-blue-50 rounded-xl transition-all text-slate-300 hover:text-blue-600 active:scale-90"><MoveUp className="w-3.5 h-3.5" /></button>
                    <button className="p-2 hover:bg-blue-50 rounded-xl transition-all text-slate-300 hover:text-blue-600 active:scale-90"><MoveDown className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {slides.length === 0 && !loading && (
            <div className="col-span-full py-32 bg-white/40 backdrop-blur-sm rounded-[3rem] border-4 border-dashed border-slate-100 flex flex-col items-center justify-center text-center px-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
              <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-600 mb-6 group-hover:rotate-12 transition-transform duration-500 shadow-inner">
                <Monitor className="w-10 h-10" />
              </div>
              <h2 className="text-xl font-black text-slate-900 mb-2 tracking-tight uppercase">Void Experience Detected</h2>
              <p className="text-slate-500 text-sm max-w-sm mb-8 font-medium">Your homepage is currently utilizing local buffer content. Initialize a cloud-synced hero visual to claim your brand identity.</p>
              <button
                onClick={() => openModal()}
                className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-900 transition-all shadow-2xl shadow-blue-500/30 active:scale-95"
              >
                Flash Initialize Visual
              </button>
            </div>
          )}
        </div>
      )}

      {/* Premium Advanced Modal (The "Better Modal") */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xl animate-fade-in" onClick={closeModal}></div>

          <div className="bg-white w-[60vw] h-[65vh] min-h-[500px] max-w-4xl rounded-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.2)] relative z-10 overflow-hidden flex flex-col animate-modal-in border border-white/20">

            {/* Modal Header: Glassmorphism Accent */}
            <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30 relative">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-xl shadow-blue-500/20 animate-pulse-slow">
                  {editingSlide ? <Edit2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
                <div>
                  <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest leading-none">
                    {editingSlide ? 'Asset Configuration' : 'Cloud Visual Initialization'}
                  </h2>
                  <p className="text-[10px] font-black text-blue-600/60 mt-2 uppercase tracking-[0.2em]">Interface Core 3.0 // Ready to Sync</p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="w-10 h-10 flex items-center justify-center bg-white hover:bg-red-50 hover:text-red-500 rounded-full shadow-sm border border-slate-100 transition-all group"
              >
                <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-hidden flex flex-col">

              <div className="flex-1 p-8 grid grid-cols-5 gap-10 overflow-y-auto custom-scrollbar">

                {/* Left Side: Parameters (Width 3/5) */}
                <div className="col-span-3 space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Layout className="w-3.5 h-3.5 text-blue-600" />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visual Semantics</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="group space-y-2">
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 pl-1">Title Fragment Alpha</label>
                        <input
                          required
                          value={formData.titleLine1}
                          onChange={(e) => setFormData({ ...formData, titleLine1: e.target.value })}
                          placeholder="e.g. The Architect"
                          className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:bg-white focus:border-blue-500 focus:shadow-[0_0_20px_rgba(37,99,235,0.05)] outline-none transition-all text-xs font-black text-slate-900 placeholder:text-slate-300 shadow-inner"
                        />
                      </div>
                      <div className="group space-y-2">
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 pl-1">Title Fragment Beta</label>
                        <input
                          required
                          value={formData.titleLine2}
                          onChange={(e) => setFormData({ ...formData, titleLine2: e.target.value })}
                          placeholder="e.g. of Branding"
                          className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:bg-white focus:border-blue-500 focus:shadow-[0_0_20px_rgba(37,99,235,0.05)] outline-none transition-all text-xs font-black text-slate-900 placeholder:text-slate-300 shadow-inner"
                        />
                      </div>
                    </div>

                    <div className="group space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 pl-1">Interface Highlight Accent</label>
                      <div className="relative">
                        <input
                          required
                          value={formData.highlightText}
                          onChange={(e) => setFormData({ ...formData, highlightText: e.target.value })}
                          placeholder="e.g. Bangladesh"
                          className="w-full px-5 py-3.5 bg-blue-50/30 border border-blue-100/50 rounded-2xl focus:bg-white focus:border-blue-600 focus:shadow-[0_0_20px_rgba(37,99,235,0.1)] outline-none transition-all text-sm font-black text-blue-600 placeholder:text-blue-200 shadow-inner pl-12"
                        />
                        <Zap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-2">
                      <Monitor className="w-3.5 h-3.5 text-blue-600" />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Narrative Payload</span>
                    </div>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Input cinematic narrative for global delivery..."
                      className="w-full px-5 py-4 bg-white border border-slate-200 rounded-4xl focus:bg-white focus:border-blue-500 focus:shadow-[0_0_20px_rgba(37,99,235,0.05)] outline-none transition-all resize-none text-[11px] font-bold leading-relaxed text-slate-900 shadow-inner placeholder:text-slate-300"
                    />
                  </div>
                </div>

                {/* Right Side: Asset Upload (Width 2/5) */}
                <div className="col-span-2 flex flex-col gap-6">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Media Buffer</span>
                  </div>

                  <div className="flex-1 relative group cursor-pointer">
                    <div className="absolute inset-0 bg-blue-600 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                    <div className="h-full relative z-10 border-4 border-dashed border-slate-100 group-hover:border-blue-200 rounded-[2.5rem] bg-slate-50 group-hover:bg-white transition-all overflow-hidden flex flex-col items-center justify-center p-6 text-center shadow-inner">
                      {formData.imageUrl ? (
                        <div className="relative w-full h-full flex flex-col items-center">
                          <div className="relative flex-1 w-full scale-95 group-hover:scale-100 transition-transform duration-500">
                            <Image src={formData.imageUrl} alt="Asset" fill className="object-contain drop-shadow-2xl" />
                          </div>
                          <label className="mt-4 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-black/20 cursor-pointer">
                            Replace Buffer
                            <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" />
                          </label>
                        </div>
                      ) : (
                        <label className="flex flex-col items-center cursor-pointer w-full h-full justify-center">
                          <div className={`p-6 rounded-4xl shadow-xl border border-white transition-all duration-500 group-hover:rotate-6 ${uploading ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'}`}>
                            {uploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Upload className="w-8 h-8" />}
                          </div>
                          <h4 className="text-xs font-black text-slate-900 mt-6 uppercase tracking-widest">Capture Asset</h4>
                          <p className="text-[10px] font-bold text-slate-400 mt-2 max-w-[150px] leading-relaxed">Recommended: 2000x2000px PNG (Alpha Channel Supported)</p>
                          <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" />
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-2xl flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <Globe className="w-4 h-4 text-blue-400 animate-pulse" />
                    </div>
                    <p className="text-[9px] font-black text-white uppercase tracking-[0.2em] leading-tight">Edge Ready // Cloudinary Optimized Service</p>
                  </div>
                </div>
              </div>

              {/* Bottom Command Bar */}
              <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Interface Ready for Deployment</span>
                </div>
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] hover:text-slate-900 transition-all active:scale-90"
                  >
                    Abort Changes
                  </button>
                  <button
                    type="submit"
                    disabled={loading || uploading}
                    className="px-10 py-4 bg-blue-600 text-white rounded-3xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-slate-900 transition-all shadow-[0_20px_40px_rgba(37,99,235,0.2)] hover:shadow-none active:scale-95 disabled:opacity-50 flex items-center gap-3"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Check className="w-4 h-4" />
                    )}
                    {editingSlide ? 'Push Infrastructure Sync' : 'Deploy Cinematic Asset'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modern Scrollbar Fix */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3b82f6;
        }
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modal-in {
          animation: modal-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
}
