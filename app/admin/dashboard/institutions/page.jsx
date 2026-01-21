'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    Plus,
    Trash2,
    Edit2,
    Save,
    X,
    Building2,
    Upload,
    Loader2,
    ArrowLeft,
    Search,
    Grid3X3,
    LayoutList,
    ExternalLink,
    GripVertical,
    Globe,
    Eye,
    EyeOff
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

export default function InstitutionsManager() {
    const router = useRouter();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [saving, setSaving] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        websiteUrl: '',
        category: 'Technology',
        order: 0,
        isActive: true,
        file: null,
        previewUrl: ''
    });

    const categories = [
        'Technology',
        'Education',
        'Energy',
        'Trade & Commerce',
        'Creative',
        'Real Estate',
        'Agriculture',
        'Lifestyle',
        'Other'
    ];

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const res = await fetch('/api/admin/institutions');
            const data = await res.json();
            if (data.success) {
                setItems(data.data);
            }
        } catch (error) {
            Toast.fire({ icon: 'error', title: 'Failed to load institutions' });
        } finally {
            setLoading(false);
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            Toast.fire({ icon: 'error', title: 'Please select an image file' });
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            Toast.fire({ icon: 'error', title: 'Logo size must be less than 5MB' });
            return;
        }

        const previewUrl = URL.createObjectURL(file);
        setFormData({ ...formData, file, previewUrl });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!editingItem && !formData.file) {
            Toast.fire({ icon: 'error', title: 'Please select a logo image' });
            return;
        }

        if (!formData.name.trim()) {
            Toast.fire({ icon: 'error', title: 'Please enter institution name' });
            return;
        }

        setSaving(true);

        try {
            const uploadFormData = new FormData();
            if (formData.file) {
                uploadFormData.append('file', formData.file);
            }
            uploadFormData.append('name', formData.name);
            uploadFormData.append('description', formData.description);
            uploadFormData.append('websiteUrl', formData.websiteUrl);
            uploadFormData.append('category', formData.category);
            uploadFormData.append('order', formData.order.toString());
            uploadFormData.append('isActive', formData.isActive.toString());

            if (editingItem) {
                uploadFormData.append('_id', editingItem._id);
            }

            const res = await fetch('/api/admin/institutions', {
                method: 'POST',
                body: uploadFormData
            });

            const data = await res.json();

            if (data.success) {
                fetchItems();
                closeModal();
                Swal.fire({
                    icon: 'success',
                    title: editingItem ? 'Institution Updated' : 'Institution Added',
                    text: editingItem ? 'Institution has been updated successfully.' : 'New institution has been added.',
                    timer: 1500,
                    showConfirmButton: false,
                    customClass: { popup: 'rounded-4xl' }
                });
            } else {
                Toast.fire({ icon: 'error', title: data.error || 'Operation failed' });
            }
        } catch (error) {
            Toast.fire({ icon: 'error', title: 'Network failure' });
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Delete this institution?',
            text: "This will permanently remove the institution and its logo.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Yes, delete it!',
            customClass: { popup: 'rounded-4xl' }
        });

        if (!result.isConfirmed) return;

        try {
            const res = await fetch(`/api/admin/institutions?id=${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
                fetchItems();
                Toast.fire({ icon: 'success', title: 'Institution deleted successfully' });
            } else {
                Toast.fire({ icon: 'error', title: data.error || 'Delete failed' });
            }
        } catch (error) {
            Toast.fire({ icon: 'error', title: 'Delete failed' });
        }
    };

    const toggleActive = async (item) => {
        try {
            const uploadFormData = new FormData();
            uploadFormData.append('_id', item._id);
            uploadFormData.append('name', item.name);
            uploadFormData.append('description', item.description || '');
            uploadFormData.append('websiteUrl', item.websiteUrl || '');
            uploadFormData.append('category', item.category || 'Technology');
            uploadFormData.append('order', (item.order || 0).toString());
            uploadFormData.append('isActive', (!item.isActive).toString());

            const res = await fetch('/api/admin/institutions', {
                method: 'POST',
                body: uploadFormData
            });

            const data = await res.json();
            if (data.success) {
                fetchItems();
                Toast.fire({
                    icon: 'success',
                    title: `Institution ${!item.isActive ? 'activated' : 'deactivated'}`
                });
            }
        } catch (error) {
            Toast.fire({ icon: 'error', title: 'Failed to update status' });
        }
    };

    const openModal = (item = null) => {
        if (item) {
            setEditingItem(item);
            setFormData({
                name: item.name || '',
                description: item.description || '',
                websiteUrl: item.websiteUrl || '',
                category: item.category || 'Technology',
                order: item.order || 0,
                isActive: item.isActive !== false,
                file: null,
                previewUrl: item.logoUrl
            });
        } else {
            setEditingItem(null);
            setFormData({
                name: '',
                description: '',
                websiteUrl: '',
                category: 'Technology',
                order: items.length,
                isActive: true,
                file: null,
                previewUrl: ''
            });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        if (formData.previewUrl && formData.file) {
            URL.revokeObjectURL(formData.previewUrl);
        }
        setFormData({
            name: '',
            description: '',
            websiteUrl: '',
            category: 'Technology',
            order: 0,
            isActive: true,
            file: null,
            previewUrl: ''
        });
    };

    const filteredItems = items.filter(item => {
        const matchesSearch = item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
                <p className="text-slate-500 font-medium">Loading institutions...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-4 space-y-8 pb-20">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.back()}
                        className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl transition-all shadow-sm active:scale-95"
                    >
                        <ArrowLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Institutions Manager</h1>
                        <p className="text-slate-500 font-medium">Manage all Betopia Group ventures and institutions</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <a
                        href="/institutions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-2xl transition-all active:scale-95 font-bold text-xs"
                    >
                        <ExternalLink className="w-4 h-4" />
                        <span>View Public Page</span>
                    </a>
                    <button
                        onClick={() => openModal()}
                        className="flex items-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-blue-600 text-white rounded-2xl shadow-xl transition-all active:scale-95 font-black uppercase text-[10px] tracking-widest"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Institution</span>
                    </button>
                </div>
            </div>

            {/* Filters & View Toggle */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex items-center gap-4 flex-wrap">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search institutions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none w-64"
                        />
                    </div>

                    {/* Category Filter */}
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none"
                    >
                        <option value="all">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                {/* View Toggle */}
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`p-2.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <LayoutList className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Institutions</p>
                    <p className="text-2xl font-black text-slate-900 mt-1">{items.length}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Active</p>
                    <p className="text-2xl font-black text-emerald-600 mt-1">{items.filter(i => i.isActive !== false).length}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Categories</p>
                    <p className="text-2xl font-black text-blue-600 mt-1">{[...new Set(items.map(i => i.category))].length}</p>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Showing</p>
                    <p className="text-2xl font-black text-purple-600 mt-1">{filteredItems.length}</p>
                </div>
            </div>

            {/* Grid View */}
            {viewMode === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredItems.map((item) => (
                        <div key={item._id} className={`group bg-white rounded-4xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 ${!item.isActive ? 'opacity-60' : ''}`}>
                            <div className="relative h-32 overflow-hidden bg-slate-50 flex items-center justify-center p-4">
                                {item.logoUrl ? (
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={item.logoUrl}
                                            alt={item.name || 'Institution logo'}
                                            fill
                                            className="object-contain transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </div>
                                ) : (
                                    <Building2 className="w-16 h-16 text-slate-300" />
                                )}

                                {/* Status Badge */}
                                <div className="absolute top-3 left-3">
                                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-sm ${item.isActive !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                                        {item.isActive !== false ? 'Active' : 'Inactive'}
                                    </span>
                                </div>

                                {/* Action Buttons */}
                                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                    <button
                                        onClick={() => toggleActive(item)}
                                        className={`p-2 backdrop-blur-md rounded-xl transition-all active:scale-90 ${item.isActive !== false ? 'bg-amber-50/90 text-amber-600 hover:bg-amber-100' : 'bg-emerald-50/90 text-emerald-600 hover:bg-emerald-100'}`}
                                        title={item.isActive !== false ? 'Deactivate' : 'Activate'}
                                    >
                                        {item.isActive !== false ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                    <button
                                        onClick={() => openModal(item)}
                                        className="p-2 bg-white/90 backdrop-blur-md rounded-xl text-slate-600 hover:text-blue-600 transition-all active:scale-90"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item._id)}
                                        className="p-2 bg-red-50/90 backdrop-blur-md rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all active:scale-90"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="flex items-start justify-between gap-2">
                                    <h3 className="text-sm font-black text-slate-900 truncate flex-1">{item.name || 'Untitled'}</h3>
                                    <span className="px-2 py-0.5 bg-slate-100 rounded text-[9px] font-bold uppercase tracking-wider text-slate-500 shrink-0">
                                        #{item.order || 0}
                                    </span>
                                </div>
                                {item.description && (
                                    <p className="text-xs text-slate-500 mt-2 line-clamp-2">{item.description}</p>
                                )}
                                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        {item.category || 'Uncategorized'}
                                    </span>
                                    {item.websiteUrl && (
                                        <a
                                            href={item.websiteUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:text-blue-800 transition-colors"
                                        >
                                            <Globe className="w-3 h-3" />
                                            Visit
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredItems.length === 0 && (
                        <div className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                            <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-lg font-bold text-slate-900">No institutions found</h3>
                            <p className="text-slate-400 max-w-xs mx-auto mt-2">
                                {items.length === 0 ? 'Add your first institution to get started.' : 'Try adjusting your search or filter.'}
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* List View */}
            {viewMode === 'list' && (
                <div className="bg-white rounded-4xl border border-slate-100 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-slate-50/80">
                            <tr>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Order</th>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Logo</th>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Details</th>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Category</th>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Website</th>
                                <th className="text-right px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredItems.map((item) => (
                                <tr key={item._id} className={`hover:bg-slate-50/50 transition-colors ${!item.isActive ? 'opacity-60' : ''}`}>
                                    <td className="px-6 py-4">
                                        <span className="flex items-center gap-2 text-slate-400">
                                            <GripVertical className="w-4 h-4" />
                                            <span className="font-bold">{item.order || 0}</span>
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-slate-50">
                                            {item.logoUrl ? (
                                                <Image src={item.logoUrl} alt={item.name || 'Logo'} fill className="object-contain p-1" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <Building2 className="w-6 h-6 text-slate-300" />
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-slate-900">{item.name || 'Untitled'}</p>
                                        {item.description && <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.description}</p>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-600">
                                            {item.category || 'Other'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => toggleActive(item)}
                                            className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors ${item.isActive !== false
                                                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                                }`}
                                        >
                                            {item.isActive !== false ? 'Active' : 'Inactive'}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        {item.websiteUrl ? (
                                            <a
                                                href={item.websiteUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
                                            >
                                                <Globe className="w-4 h-4" />
                                                Visit
                                            </a>
                                        ) : (
                                            <span className="text-slate-400 text-sm">—</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => openModal(item)}
                                                className="p-2 hover:bg-blue-50 rounded-lg text-slate-500 hover:text-blue-600 transition-colors"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className="p-2 hover:bg-red-50 rounded-lg text-slate-500 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredItems.length === 0 && (
                        <div className="py-20 text-center">
                            <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-lg font-bold text-slate-900">No institutions found</h3>
                        </div>
                    )}
                </div>
            )}

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
                    <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <h2 className="text-lg font-black text-slate-900 uppercase tracking-widest leading-none">
                                {editingItem ? 'Edit Institution' : 'Add Institution'}
                            </h2>
                            <button onClick={closeModal} className="p-2 hover:bg-slate-100 rounded-full transition-all">
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[80vh]">
                            {/* Logo Upload */}
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">
                                    Institution Logo {!editingItem && '*'}
                                </label>
                                <div className="relative group h-40 border-4 border-dashed border-slate-100 rounded-3xl overflow-hidden bg-slate-50 hover:bg-white transition-all flex flex-col items-center justify-center p-4">
                                    {formData.previewUrl ? (
                                        <div className="relative w-full h-full">
                                            <Image src={formData.previewUrl} alt="Preview" fill className="object-contain rounded-xl" />
                                            <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center cursor-pointer">
                                                <Upload className="w-8 h-8 text-white animate-bounce" />
                                                <input type="file" onChange={handleFileSelect} className="hidden" accept="image/*" />
                                            </label>
                                        </div>
                                    ) : (
                                        <label className="flex flex-col items-center cursor-pointer space-y-3">
                                            <div className="p-5 bg-white rounded-2xl text-blue-600 shadow-sm group-hover:scale-110 transition-all">
                                                <Upload className="w-8 h-8" />
                                            </div>
                                            <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                                                Click to Upload Logo
                                            </span>
                                            <span className="text-[10px] text-slate-400">Max size: 5MB</span>
                                            <input type="file" onChange={handleFileSelect} className="hidden" accept="image/*" />
                                        </label>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Institution Name *</label>
                                    <input
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Enter institution name..."
                                        required
                                        className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Short Description</label>
                                <textarea
                                    rows={3}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Brief description of the institution..."
                                    className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-medium text-slate-600 resize-none leading-relaxed"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Website URL</label>
                                    <input
                                        type="url"
                                        value={formData.websiteUrl}
                                        onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                                        placeholder="https://example.com"
                                        className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Display Order</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={formData.order}
                                        onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                                        className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-600 outline-none transition-all text-sm font-bold text-slate-900"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                                <input
                                    type="checkbox"
                                    id="isActive"
                                    checked={formData.isActive}
                                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                    className="w-5 h-5 rounded-lg border-slate-300 text-blue-600 focus:ring-blue-500"
                                />
                                <label htmlFor="isActive" className="text-sm font-bold text-slate-700 cursor-pointer">
                                    Show on public institutions page
                                </label>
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
                                    disabled={saving || (!editingItem && !formData.file)}
                                    className="px-10 py-4 bg-slate-900 hover:bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl transition-all active:scale-95 disabled:opacity-50 flex items-center gap-3"
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    <span>{editingItem ? 'Update Institution' : 'Add Institution'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
