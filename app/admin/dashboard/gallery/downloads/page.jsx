'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    ArrowLeft,
    Download,
    Mail,
    User,
    Loader2,
    Trash2,
    Calendar,
    TrendingUp,
    Users,
    BarChart3,
    ChevronLeft,
    ChevronRight,
    Search,
    Image as ImageIcon,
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

export default function DownloadsManager() {
    const router = useRouter();
    const [downloads, setDownloads] = useState([]);
    const [stats, setStats] = useState(null);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchDownloads();
    }, [currentPage]);

    const fetchDownloads = async () => {
        try {
            setLoading(true);
            const res = await fetch(`/api/admin/gallery/download?page=${currentPage}&limit=20`);
            const data = await res.json();
            if (data.success) {
                setDownloads(data.data);
                setStats(data.stats);
                setPagination(data.pagination);
            }
        } catch (error) {
            Toast.fire({ icon: 'error', title: 'Failed to load downloads' });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const result = await Swal.fire({
            title: 'Delete this record?',
            text: "This will remove the download entry from the database.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#94a3b8',
            confirmButtonText: 'Yes, delete it!',
            customClass: { popup: 'rounded-4xl' }
        });

        if (!result.isConfirmed) return;

        try {
            const res = await fetch(`/api/admin/gallery/download?id=${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
                fetchDownloads();
                Toast.fire({ icon: 'success', title: 'Record deleted' });
            }
        } catch (error) {
            Toast.fire({ icon: 'error', title: 'Delete failed' });
        }
    };

    const filteredDownloads = downloads.filter(item =>
        item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.imageTitle?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading && downloads.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-4" />
                <p className="text-slate-500 font-medium">Loading download records...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-4 space-y-8 pb-20">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.push('/admin/dashboard/gallery')}
                        className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl transition-all shadow-sm active:scale-95"
                    >
                        <ArrowLeft className="w-5 h-5 text-slate-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Download Analytics</h1>
                        <p className="text-slate-500 font-medium">Track who downloaded images from your gallery</p>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 rounded-[2rem] text-white shadow-xl shadow-blue-500/20">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Total Downloads</p>
                                <p className="text-4xl font-black mt-2">{stats.totalDownloads}</p>
                            </div>
                            <div className="p-4 bg-white/20 rounded-2xl">
                                <Download className="w-7 h-7" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-500 to-green-600 p-6 rounded-[2rem] text-white shadow-xl shadow-emerald-500/20">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Unique Users</p>
                                <p className="text-4xl font-black mt-2">{stats.uniqueUsers}</p>
                            </div>
                            <div className="p-4 bg-white/20 rounded-2xl">
                                <Users className="w-7 h-7" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-6 rounded-[2rem] text-white shadow-xl shadow-purple-500/20">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">This Week</p>
                                <p className="text-4xl font-black mt-2">{stats.recentStats?.reduce((acc, day) => acc + day.count, 0) || 0}</p>
                            </div>
                            <div className="p-4 bg-white/20 rounded-2xl">
                                <TrendingUp className="w-7 h-7" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-orange-500 to-red-500 p-6 rounded-[2rem] text-white shadow-xl shadow-orange-500/20">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Top Image</p>
                                <p className="text-xl font-black mt-2 line-clamp-1">
                                    {stats.topDownloaded?.[0]?.imageTitle || 'N/A'}
                                </p>
                                <p className="text-sm font-bold opacity-80 mt-1">
                                    {stats.topDownloaded?.[0]?.count || 0} downloads
                                </p>
                            </div>
                            <div className="p-4 bg-white/20 rounded-2xl">
                                <ImageIcon className="w-7 h-7" />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Top Downloaded Images */}
            {stats?.topDownloaded && stats.topDownloaded.length > 0 && (
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6">Most Downloaded Images</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {stats.topDownloaded.map((item, idx) => (
                            <div key={idx} className="relative group">
                                <div className="relative aspect-square rounded-2xl overflow-hidden">
                                    {item.imageUrl ? (
                                        <Image src={item.imageUrl} alt={item.imageTitle || 'Image'} fill className="object-cover" />
                                    ) : (
                                        <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                                            <ImageIcon className="w-8 h-8 text-slate-300" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-all" />
                                </div>
                                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                                    <span className="px-2 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-lg">
                                        #{idx + 1}
                                    </span>
                                    <span className="px-2 py-1 bg-white/90 text-slate-900 text-[10px] font-bold rounded-lg flex items-center gap-1">
                                        <Download className="w-3 h-3" /> {item.count}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Search Bar */}
            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by name, email, or image title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none"
                    />
                </div>
            </div>

            {/* Downloads Table */}
            <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
                <div className="px-8 py-5 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Download History</h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">User</th>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Email</th>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Image</th>
                                <th className="text-left px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Downloaded At</th>
                                <th className="text-right px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredDownloads.map((item) => (
                                <tr key={item._id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                                                {item.name?.charAt(0).toUpperCase() || 'U'}
                                            </div>
                                            <span className="font-bold text-slate-900">{item.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <a href={`mailto:${item.email}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors">
                                            <Mail className="w-4 h-4" />
                                            {item.email}
                                        </a>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {item.imageUrl && (
                                                <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                                    <Image src={item.imageUrl} alt={item.imageTitle || 'Image'} fill className="object-cover" />
                                                </div>
                                            )}
                                            <div>
                                                <p className="text-sm font-medium text-slate-900 line-clamp-1">{item.imageTitle || 'Untitled'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-500">
                                            <Calendar className="w-4 h-4" />
                                            {new Date(item.downloadedAt).toLocaleString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className="p-2 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredDownloads.length === 0 && (
                        <div className="py-20 text-center">
                            <Download className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-lg font-bold text-slate-900">No downloads yet</h3>
                            <p className="text-slate-400 max-w-xs mx-auto mt-2">
                                When users download images from your gallery, their records will appear here.
                            </p>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                    <div className="px-8 py-5 border-t border-slate-100 flex items-center justify-between">
                        <p className="text-sm text-slate-500">
                            Showing <span className="font-bold text-slate-900">{((pagination.page - 1) * pagination.limit) + 1}</span> to{' '}
                            <span className="font-bold text-slate-900">{Math.min(pagination.page * pagination.limit, pagination.totalCount)}</span> of{' '}
                            <span className="font-bold text-slate-900">{pagination.totalCount}</span> results
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                                className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <span className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-bold text-slate-700">
                                {pagination.page} / {pagination.totalPages}
                            </span>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(pagination.totalPages, prev + 1))}
                                disabled={currentPage === pagination.totalPages}
                                className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
