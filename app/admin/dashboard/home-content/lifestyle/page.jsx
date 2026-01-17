'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  Image as ImageIcon,
  Upload,
  Loader2,
  ArrowLeft,
  Heart,
  ExternalLink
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

export default function LifestyleManager() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    link: '',
    order: 0
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/admin/lifestyle');
      const data = await res.json();
      if (data.success) {
        setItems(data.data);
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Failed to load items' });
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

    try {
      const res = await fetch('/api/admin/lifestyle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingItem ? { ...formData, id: editingItem._id } : formData)
      });
      const data = await res.json();
      if (data.success) {
        fetchItems();
        closeModal();
        Swal.fire({
          icon: 'success',
          title: 'Lifestyle Updated',
          text: 'The lifestyle card has been successfully saved.',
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
      title: 'Delete lifestyle item?',
      text: "This action cannot be undone.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Yes, delete it!',
      customClass: { popup: 'rounded-4xl' }
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`/api/admin/lifestyle?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchItems();
        Toast.fire({ icon: 'success', title: 'Item deleted' });
      }
    } catch (error) {
      Toast.fire({ icon: 'error', title: 'Delete failed' });
    }
  };

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        description: item.description,
        image: item.image,
        link: item.link,
        order: item.order || 0
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        description: '',
        image: '',
        link: '',
        order: items.length
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 animate-pulse font-medium">Loading lifestyle data...</p>
      </div>
    );
  }

  return (
    <div className="pb-20 px-16 py-2 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-md border border-slate-100">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-md cursor-pointer transition-all active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Lifestyle Explorer</h1>
            <p className="text-slate-500 font-medium">Manage how your personal stories are showcased</p>
          </div>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-800 text-white rounded-md cursor-pointer transition-all active:scale-95 font-bold uppercase text-[10px] tracking-widest"
        >
          <Plus className="w-4 h-4" />
          <span>Add Lifestyle Card</span>
        </button>
      </div>

      {/* Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item) => (
          <div key={item._id} className="group bg-white rounded-md overflow-hidden border border-slate-100 shadow transition-all duration-500 flex flex-col h-full">
            <div className="relative h-64 overflow-hidden">
              <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent"></div>
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => openModal(item)}
                  className="p-3 bg-white/90 backdrop-blur-md rounded-xl text-slate-600 hover:text-blue-600 transition-all active:scale-90"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="p-3 bg-red-50/90 backdrop-blur-md rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all active:scale-90"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-8 space-y-4 flex-1 flex flex-col">
              <h3 className="text-xl font-black text-slate-900">{item.title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-2">
                {item.description}
              </p>
              <div className="pt-4 mt-auto">
                <a href={item.link} target="_blank" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">
                  <ExternalLink className="w-3 h-3" /> View Detail Page
                </a>
              </div>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <div className="col-span-full py-20 text-center bg-slate-50 rounded-md border-2 border-dashed border-slate-200">
            <Heart className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900">No lifestyle items yet</h3>
            <p className="text-slate-400 max-w-xs mx-auto mt-2">Start showcasing your personality by adding your first lifestyle card.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
          <div className="bg-white w-full max-w-2xl rounded-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest leading-none">
                {editingItem ? 'Configure Lifestyle Card' : 'Add Lifestyle Card'}
              </h2>
              <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full transition-all cursor-pointer">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 pl-1">Card Title</label>
                  <input
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-md focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 pl-1">Route Link</label>
                  <input
                    required
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    placeholder="/lifestyle/..."
                    className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-md focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 pl-1">Short Narrative</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-md focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-medium text-slate-600 resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 pl-1">Background Visual</label>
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
                      <div className="p-5 bg-white rounded-md text-blue-600 shadow-sm group-hover:scale-110 transition-all">
                        {uploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Upload className="w-8 h-8" />}
                      </div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{uploading ? 'Processing Cloud Storage...' : 'Click to Upload Asset'}</span>
                      <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" />
                    </label>
                  )}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-4">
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
                  className="px-10 py-4 bg-blue-600 hover:bg-blue-800 text-white rounded-md font-bold uppercase cursor-pointer tracking-widest text-[10px] shadow-2xl transition-all active:scale-95 disabled:opacity-50 flex items-center gap-3"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  <span>{editingItem ? 'Update Card' : 'Deploy Card'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
