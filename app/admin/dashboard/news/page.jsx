'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  Newspaper,
  Upload,
  Loader2,
  ArrowLeft,
  Calendar,
  ExternalLink,
  ChevronDown,
  Link as LinkIcon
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

export default function NewsManager() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    image: '',
    date: '',
    category: '',
    externalLink: ''
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/admin/news');
      const data = await res.json();
      if (data.success) {
        setItems(data.data);
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Failed to load news items' });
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
        setFormData({ ...formData, image: data.data.url });
        Toast.fire({ icon: 'success', title: 'Media uploaded successfully' });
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
    setSaving(true);

    // Format date back to human readable (e.g., "Jan 12, 2026") before saving
    const displayDate = new Date(formData.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    try {
      const res = await fetch('/api/admin/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingItem ? { ...formData, _id: editingItem._id, date: displayDate } : { ...formData, date: displayDate })
      });
      const data = await res.json();
      if (data.success) {
        fetchItems();
        closeModal();
        Swal.fire({
          icon: 'success',
          title: editingItem ? 'News Updated' : 'News Created',
          text: 'The news article has been synchronized successfully.',
          timer: 1500,
          showConfirmButton: false,
          customClass: { popup: 'rounded-4xl' }
        });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Operation failed' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete this article?',
      text: "This action will remove the news item permanently.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Yes, delete it!',
      customClass: { popup: 'rounded-4xl' }
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`/api/admin/news?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchItems();
        Toast.fire({ icon: 'success', title: 'Article deleted' });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Delete failed' });
    }
  };

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      // Convert stored date (e.g., "Jan 12, 2026") to input date format (YYYY-MM-DD)
      const dateForInput = item.date ? new Date(item.date).toISOString().split('T')[0] : '';
      setFormData({
        title: item.title,
        summary: item.summary,
        image: item.image,
        date: dateForInput,
        category: item.category,
        externalLink: item.externalLink || ''
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        summary: '',
        image: '',
        date: new Date().toISOString().split('T')[0],
        category: '',
        externalLink: ''
      });
    }
    setIsModalOpen(true);
    setIsAddingCategory(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setIsAddingCategory(false);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Loading news articles...</p>
      </div>
    );
  }

  const categories = [...new Set(items.map(item => item.category))].filter(Boolean).sort();

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-8 pb-20">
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
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">News & Insights</h1>
            <p className="text-slate-500 font-medium">Manage latest updates, press releases and stories</p>
          </div>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-blue-600 text-white rounded-2xl shadow-xl transition-all active:scale-95 font-black uppercase text-[10px] tracking-widest"
        >
          <Plus className="w-4 h-4" />
          <span>Add News Article</span>
        </button>
      </div>

      {/* Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <div key={item._id} className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
            <div className="relative h-56 overflow-hidden">
              <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent"></div>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                  {item.category}
                </span>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <a
                  href={`/news/${item._id}`}
                  className="p-2.5 bg-white/90 backdrop-blur-md rounded-xl text-slate-400 hover:text-blue-600 transition-all active:scale-90"
                  title="View Live"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => openModal(item)}
                  className="p-2.5 bg-white/90 backdrop-blur-md rounded-xl text-slate-600 hover:text-blue-600 transition-all active:scale-90"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="p-2.5 bg-red-50/90 backdrop-blur-md rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all active:scale-90"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-8 space-y-4 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                <Calendar className="w-3 h-3 text-blue-500" />
                {item.date}
              </div>
              <h3 className="text-lg font-black text-slate-900 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">{item.title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-3">
                {item.summary}
              </p>
              {item.externalLink && (
                <div className="pt-4 mt-auto">
                  <a href={item.externalLink} target="_blank" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">
                    <ExternalLink className="w-3 h-3" /> View Source
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}

        {items.length === 0 && (loading === false) && (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <Newspaper className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900">No news articles yet</h3>
            <p className="text-slate-400 max-w-xs mx-auto mt-2">Publish your first insight or news update to get started.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
          <div className="bg-white w-full max-w-3xl rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest leading-none">
                {editingItem ? 'Edit Insight' : 'Compose Insight'}
              </h2>
              <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[80vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Article Title</label>
                  <input
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">
                    Category {isAddingCategory ? '(New)' : ''}
                  </label>
                  {!isAddingCategory ? (
                    <div className="relative">
                      <select
                        required
                        value={formData.category}
                        onChange={(e) => {
                          if (e.target.value === 'NEW') {
                            setIsAddingCategory(true);
                            setFormData({ ...formData, category: '' });
                          } else {
                            setFormData({ ...formData, category: e.target.value });
                          }
                        }}
                        className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900 appearance-none"
                      >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                        <option value="NEW" className="text-blue-600 font-black">+ Create New Category</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <ChevronDown size={16} />
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        required
                        autoFocus
                        placeholder="Enter category name"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="flex-1 px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => setIsAddingCategory(false)}
                        className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 border border-slate-200 rounded-2xl transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Publish Date</label>
                  <input
                    required
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Source Link (Optional)</label>
                  <div className="relative">
                    <input
                      value={formData.externalLink}
                      onChange={(e) => setFormData({ ...formData, externalLink: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-10 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                    />
                    <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Summary / Excerpt</label>
                <textarea
                  required
                  rows={4}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-medium text-slate-600 resize-none leading-relaxed"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Cover Asset</label>
                <div className="relative group h-48 border-4 border-dashed border-slate-100 rounded-4xl overflow-hidden bg-slate-50 hover:bg-white transition-all flex flex-col items-center justify-center p-4">
                  {formData.image ? (
                    <div className="relative w-full h-full">
                      <Image src={formData.image} alt="Preview" fill className="object-cover rounded-xl" />
                      <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center cursor-pointer">
                        <Upload className="w-8 h-8 text-white animate-bounce" />
                        <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" />
                      </label>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center cursor-pointer space-y-3">
                      <div className="p-5 bg-white rounded-2xl text-blue-600 shadow-sm group-hover:scale-110 transition-all">
                        {uploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Upload className="w-8 h-8" />}
                      </div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{uploading ? 'Publishing to Cloudinary...' : 'Upload Cover Image'}</span>
                      <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" />
                    </label>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-4 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={closeModal}
                  className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="px-10 py-4 bg-slate-900 hover:bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl transition-all active:scale-95 disabled:opacity-50 flex items-center gap-3"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>{editingItem ? 'Publish Update' : 'Publish Article'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
