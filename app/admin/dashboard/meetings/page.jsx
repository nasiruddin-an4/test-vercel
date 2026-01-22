'use client';

import { useState, useEffect } from 'react';
import {
    CalendarCheck,
    Check,
    X,
    Clock,
    Video,
    MapPin,
    Mail,
    Phone,
    Briefcase,
    Calendar,
    Search,
    Filter,
    MoreVertical,
    AlertCircle,
    CheckCircle2,
    XCircle,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    CalendarDays,
    RotateCcw
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function MeetingsPage() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('pending'); // Default to pending
    const [searchQuery, setSearchQuery] = useState('');

    // Date Filter State
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Modal State for Approval
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [approvalModalOpen, setApprovalModalOpen] = useState(false);
    const [approvalForm, setApprovalForm] = useState({
        date: '',
        time: '',
        link: '' // or location
    });
    console.log("selectedRequest", selectedRequest);

    useEffect(() => {
        fetchRequests();
    }, []);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [filter, searchQuery, dateFrom, dateTo]);

    const fetchRequests = async () => {
        try {
            const res = await fetch('/api/admin/appointments');
            const data = await res.json();
            if (Array.isArray(data)) {
                setRequests(data);
            }
        } catch (error) {
            console.error('Error fetching requests:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleReject = async (id) => {
        const result = await Swal.fire({
            title: 'Reject Request?',
            input: 'textarea',
            inputLabel: 'Rejection Message',
            inputPlaceholder: 'Enter the reason for rejection (optional)...',
            inputValue: 'Unfortunately, we are unable to schedule the meeting at this time due to schedule conflicts.',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#64748b',
            confirmButtonText: 'Yes, Reject',
            preConfirm: (text) => {
                return text; // Return the text value
            }
        });

        if (result.isConfirmed) {
            try {
                const rejectionMessage = result.value;
                console.log("Rejecting ID:", id);
                console.log("Reason:", rejectionMessage);

                const res = await fetch(`/api/admin/appointments/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        status: 'rejected',
                        adminNotes: rejectionMessage
                    })
                });

                if (!res.ok) {
                    const err = await res.text();
                    console.error("Reject failed:", err);
                    throw new Error("Failed to reject");
                }

                if (res.ok) {
                    Swal.fire('Rejected!', 'Request has been rejected and email sent.', 'success');
                    fetchRequests();
                }
            } catch (error) {
                Swal.fire('Error', 'Failed to update status', 'error');
            }
        }
    };

    const openApprovalModal = (request) => {
        setSelectedRequest(request);
        setApprovalForm({
            date: '',
            time: '',
            link: request.meetingType === 'Online' ? '' : 'Main Office, Dhaka'
        });
        setApprovalModalOpen(true);
    };

    const handleApproveSubmit = async (e) => {
        e.preventDefault();
        if (!selectedRequest) return;

        try {
            setApprovalModalOpen(false);
            Swal.fire({
                title: 'Scheduling...',
                text: 'Sending email notification to user.',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                },
            });

            const res = await fetch(`/api/admin/appointments/${selectedRequest._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    status: 'approved',
                    scheduledDate: approvalForm.date,
                    scheduledTime: approvalForm.time,
                    meetingLink: approvalForm.link
                })
            });

            const data = await res.json();

            if (res.ok) {
                if (data.emailSent) {
                    Swal.fire('Scheduled!', 'Meeting confirmed and email sent.', 'success');
                } else {
                    // Status updated but email failed
                    Swal.fire({
                        icon: 'warning',
                        title: 'Meeting Scheduled',
                        html: `<p>Status updated to <strong>approved</strong>, but email could not be sent.</p>
                               <p class="text-sm text-gray-500 mt-2">Please check EMAIL_USER and EMAIL_PASS environment variables on your hosting provider.</p>`,
                    });
                }
                fetchRequests();
            } else {
                Swal.fire('Error', data.error || 'Failed to schedule meeting', 'error');
            }
        } catch (error) {
            Swal.fire('Error', 'Something went wrong: ' + error.message, 'error');
        }
    };

    const filteredRequests = requests.filter(req => {
        const matchesFilter = filter === 'all' || req.status === filter;
        const matchesSearch =
            req.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            req.organization.toLowerCase().includes(searchQuery.toLowerCase());

        // Date range filtering
        let matchesDate = true;
        if (dateFrom || dateTo) {
            const requestDate = new Date(req.createdAt);
            requestDate.setHours(0, 0, 0, 0);

            if (dateFrom) {
                const fromDate = new Date(dateFrom);
                fromDate.setHours(0, 0, 0, 0);
                if (requestDate < fromDate) matchesDate = false;
            }
            if (dateTo) {
                const toDate = new Date(dateTo);
                toDate.setHours(23, 59, 59, 999);
                if (requestDate > toDate) matchesDate = false;
            }
        }

        return matchesFilter && matchesSearch && matchesDate;
    });

    // Pagination calculations
    const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentRequests = filteredRequests.slice(startIndex, endIndex);

    // Clear all filters
    const clearFilters = () => {
        setDateFrom('');
        setDateTo('');
        setSearchQuery('');
        setFilter('pending');
        setCurrentPage(1);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'bg-green-100 text-green-700 border-green-200';
            case 'rejected': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-amber-50 text-amber-600 border-amber-100';
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <CalendarCheck className="text-blue-600" />
                        Meeting Requests
                    </h1>
                    <p className="text-slate-500 mt-1">Manage and schedule incoming appointment requests</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search requests..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-64"
                        />
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Status Filter Pills */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
                        {['pending', 'approved', 'rejected', 'all'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wide transition-all whitespace-nowrap ${filter === f
                                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
                                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="hidden lg:block w-px h-8 bg-slate-200"></div>

                    {/* Date Range Filter */}
                    <div className="flex items-center gap-3 flex-wrap">
                        <div className="flex items-center gap-2">
                            <CalendarDays size={16} className="text-slate-400" />
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">From:</span>
                            <input
                                type="date"
                                value={dateFrom}
                                onChange={(e) => setDateFrom(e.target.value)}
                                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium text-slate-700"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">To:</span>
                            <input
                                type="date"
                                value={dateTo}
                                onChange={(e) => setDateTo(e.target.value)}
                                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium text-slate-700"
                            />
                        </div>
                    </div>

                    {/* Clear Filters Button */}
                    {(dateFrom || dateTo || searchQuery || filter !== 'pending') && (
                        <button
                            onClick={clearFilters}
                            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all ml-auto"
                        >
                            <RotateCcw size={14} />
                            Reset Filters
                        </button>
                    )}
                </div>

                {/* Active Filters Summary */}
                {(dateFrom || dateTo) && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-sm text-slate-600">
                        <Filter size={14} className="text-blue-500" />
                        <span>Showing requests {dateFrom && `from ${new Date(dateFrom).toLocaleDateString()}`} {dateTo && `to ${new Date(dateTo).toLocaleDateString()}`}</span>
                        <span className="text-slate-400">•</span>
                        <span className="font-medium text-blue-600">{filteredRequests.length} result{filteredRequests.length !== 1 ? 's' : ''}</span>
                    </div>
                )}
            </div>

            {/* List */}
            {loading ? (
                <div className="text-center py-20">
                    <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-500">Loading requests...</p>
                </div>
            ) : filteredRequests.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">No Requests Found</h3>
                    <p className="text-slate-500">There are no meeting requests matching your criteria.</p>
                </div>
            ) : (
                <>
                    <div className="grid gap-4">
                        {currentRequests.map((req) => (
                            <div key={req._id} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:shadow-slate-200/50 transition-all group">
                                <div className="flex flex-col lg:flex-row gap-6">
                                    {/* Left: Info */}
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg">
                                                    {req.fullName.charAt(0)}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-slate-900 text-lg">{req.fullName}</h3>
                                                    <p className="text-slate-500 text-sm flex items-center gap-2">
                                                        <Briefcase size={14} /> {req.organization}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-1">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(req.status)}`}>
                                                    {req.status}
                                                </span>
                                                <span className="text-xs text-slate-400">
                                                    {new Date(req.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-y-2 gap-x-8 text-sm text-slate-600 mb-4">
                                            <div className="flex items-center gap-2">
                                                <Mail size={16} className="text-slate-400" />
                                                <span className="select-all">{req.email}</span>
                                            </div>
                                            {req.phone && (
                                                <div className="flex items-center gap-2">
                                                    <Phone size={16} className="text-slate-400" />
                                                    <span className="select-all">{req.phone}</span>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-2">
                                                {req.meetingType === 'Online' ? <Video size={16} className="text-blue-500" /> : <MapPin size={16} className="text-orange-500" />}
                                                <span className="font-medium">{req.meetingType} Meeting</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock size={16} className="text-slate-400" />
                                                <span>Preferred: {req.preferredTime || 'Anytime'}</span>
                                            </div>
                                        </div>

                                        <div className="bg-slate-50 rounded-xl p-4 text-sm relative">
                                            <span className="absolute top-4 left-4 text-slate-300 font-serif text-4xl leading-none">"</span>
                                            <p className="relative z-10 text-slate-700 italic pl-6">
                                                <strong className="block text-slate-900 not-italic mb-1 font-sans text-xs uppercase tracking-wider">Purpose: {req.purpose}</strong>
                                                {req.message}
                                            </p>
                                        </div>

                                        {req.status === 'approved' && (
                                            <div className="mt-4 flex items-center gap-4 text-sm bg-green-50 text-green-800 p-3 rounded-lg border border-green-100">
                                                <CheckCircle2 size={16} />
                                                <span>Scheduled: <strong>{req.scheduledDate}</strong> at <strong>{req.scheduledTime}</strong></span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Right: Actions */}
                                    <div className="flex flex-row lg:flex-col justify-center gap-3 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6 min-w-[140px]">
                                        {req.status === 'pending' && (
                                            <>
                                                <button
                                                    onClick={() => openApprovalModal(req)}
                                                    className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-blue-500/20"
                                                >
                                                    <Check size={16} /> Approve
                                                </button>
                                                <button
                                                    onClick={() => handleReject(req._id)}
                                                    className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 border border-slate-200 hover:border-red-200 px-4 py-2 rounded-lg text-sm font-bold transition-all"
                                                >
                                                    <X size={16} /> Reject
                                                </button>
                                            </>
                                        )}
                                        {req.status === 'approved' && (
                                            <button
                                                disabled
                                                className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-400 px-4 py-2 rounded-lg text-sm font-bold cursor-not-allowed"
                                            >
                                                <CheckCircle2 size={16} /> Accepted
                                            </button>
                                        )}
                                        {req.status === 'rejected' && (
                                            <button
                                                disabled
                                                className="w-full flex items-center justify-center gap-2 bg-slate-100 text-slate-400 px-4 py-2 rounded-lg text-sm font-bold cursor-not-allowed"
                                            >
                                                <XCircle size={16} /> Rejected
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                                {/* Left Side - Info & Per Page */}
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl">
                                        <span className="text-sm text-slate-500">Showing</span>
                                        <span className="text-sm font-bold text-slate-900">{startIndex + 1} - {Math.min(endIndex, filteredRequests.length)}</span>
                                        <span className="text-sm text-slate-500">of</span>
                                        <span className="text-sm font-bold text-blue-600">{filteredRequests.length}</span>
                                        <span className="text-sm text-slate-500">requests</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Per page</span>
                                        <select
                                            value={itemsPerPage}
                                            onChange={(e) => {
                                                setItemsPerPage(Number(e.target.value));
                                                setCurrentPage(1);
                                            }}
                                            className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer hover:bg-slate-50 transition-all"
                                        >
                                            {[5, 10, 20, 50].map((num) => (
                                                <option key={num} value={num}>{num}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Right Side - Navigation */}
                                <div className="flex items-center gap-1">
                                    {/* First Page */}
                                    <button
                                        onClick={() => setCurrentPage(1)}
                                        disabled={currentPage === 1}
                                        className="flex items-center gap-1 px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-200 transition-all"
                                        title="First page"
                                    >
                                        <ChevronsLeft size={16} />
                                        <span className="hidden sm:inline">First</span>
                                    </button>

                                    {/* Previous Page */}
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                        disabled={currentPage === 1}
                                        className="flex items-center gap-1 px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-200 transition-all"
                                        title="Previous page"
                                    >
                                        <ChevronLeft size={16} />
                                        <span className="hidden sm:inline">Prev</span>
                                    </button>

                                    {/* Page Numbers */}
                                    <div className="flex items-center gap-1 mx-2">
                                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                            let pageNum;
                                            if (totalPages <= 5) {
                                                pageNum = i + 1;
                                            } else if (currentPage <= 3) {
                                                pageNum = i + 1;
                                            } else if (currentPage >= totalPages - 2) {
                                                pageNum = totalPages - 4 + i;
                                            } else {
                                                pageNum = currentPage - 2 + i;
                                            }
                                            return (
                                                <button
                                                    key={pageNum}
                                                    onClick={() => setCurrentPage(pageNum)}
                                                    className={`w-10 h-10 rounded-xl text-sm font-bold transition-all duration-200 ${currentPage === pageNum
                                                        ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                                                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900'
                                                        }`}
                                                >
                                                    {pageNum}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Next Page */}
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                        disabled={currentPage === totalPages}
                                        className="flex items-center gap-1 px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-200 transition-all"
                                        title="Next page"
                                    >
                                        <span className="hidden sm:inline">Next</span>
                                        <ChevronRight size={16} />
                                    </button>

                                    {/* Last Page */}
                                    <button
                                        onClick={() => setCurrentPage(totalPages)}
                                        disabled={currentPage === totalPages}
                                        className="flex items-center gap-1 px-3 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:border-slate-200 transition-all"
                                        title="Last page"
                                    >
                                        <span className="hidden sm:inline">Last</span>
                                        <ChevronsRight size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Page Indicator Bar */}
                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Page</span>
                                    <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-300"
                                            style={{ width: `${(currentPage / totalPages) * 100}%` }}
                                        />
                                    </div>
                                    <span className="text-sm font-bold text-slate-700">{currentPage} <span className="text-slate-400 font-normal">of</span> {totalPages}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Approval Modal */}
            {approvalModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setApprovalModalOpen(false)}></div>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-slate-900">Confirm Appointment</h3>
                            <button onClick={() => setApprovalModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleApproveSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">For</label>
                                <div className="font-medium text-slate-900">{selectedRequest?.fullName}</div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={approvalForm.date}
                                        onChange={e => setApprovalForm({ ...approvalForm, date: e.target.value })}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all font-medium text-slate-700"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Time</label>
                                    <input
                                        type="time"
                                        required
                                        value={approvalForm.time}
                                        onChange={e => setApprovalForm({ ...approvalForm, time: e.target.value })}
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all font-medium text-slate-700"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Meeting Link / Location</label>
                                <input
                                    type="text"
                                    required
                                    value={approvalForm.link}
                                    onChange={e => setApprovalForm({ ...approvalForm, link: e.target.value })}
                                    placeholder={selectedRequest?.meetingType === 'Online' ? "Google Meet / Zoom Link" : "Office Address"}
                                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all font-medium text-slate-700"
                                />
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setApprovalModalOpen(false)}
                                    className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-lg shadow-blue-500/25"
                                >
                                    Confirm & Send Email
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
