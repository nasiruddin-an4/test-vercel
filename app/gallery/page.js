"use client";

import React, { useState, useEffect } from "react";
import {
  Download,
  ZoomIn,
  X,
  Loader2,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Mail,
  User,
  Check,
  AlertCircle,
} from "lucide-react";

// Download Modal Component
function DownloadModal({ isOpen, onClose, onSubmit, loading, image }) {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="relative bg-gradient-to-br from-blue-600 to-indigo-600 px-8 py-10 text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-16 h-16 mx-auto bg-white/20 rounded-2xl flex items-center justify-center mb-4">
            <Download className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Download Image</h2>
          <p className="text-blue-100 text-sm">
            Please provide your details to download
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {/* Name Field */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Your Name *
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
                className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.name ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                  } rounded-xl text-slate-900 font-medium focus:ring-4 focus:ring-blue-500/10 outline-none transition-all`}
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-xs flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.name}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email address"
                className={`w-full pl-12 pr-4 py-3.5 bg-slate-50 border ${errors.email ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-blue-500'
                  } rounded-xl text-slate-900 font-medium focus:ring-4 focus:ring-blue-500/10 outline-none transition-all`}
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.email}
              </p>
            )}
          </div>

          {/* Privacy Note */}
          <p className="text-xs text-slate-400 text-center">
            Your information is secure and will not be shared with third parties.
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Download Now
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

// Success Toast Component
function SuccessToast({ show, onHide }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onHide, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onHide]);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[10002] animate-in slide-in-from-bottom-4 duration-300">
      <div className="bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-xl shadow-emerald-500/30 flex items-center gap-3">
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          <Check className="w-5 h-5" />
        </div>
        <div>
          <p className="font-bold">Download Started!</p>
          <p className="text-emerald-100 text-sm">Thank you for your interest.</p>
        </div>
      </div>
    </div>
  );
}

function Lightbox({ image, onClose, onNext, onPrev, onDownload, downloading }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrev]);

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-white/95 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Controls */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 transition-all transform hover:rotate-90 z-50 border border-slate-200"
      >
        <X className="w-6 h-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 lg:left-8 p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 transition-all hover:-translate-x-1 z-50 group border border-slate-200"
      >
        <ChevronLeft className="w-8 h-8 group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 lg:right-8 p-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 transition-all hover:translate-x-1 z-50 group border border-slate-200"
      >
        <ChevronRight className="w-8 h-8 group-hover:scale-110 transition-transform" />
      </button>

      {/* Main Image */}
      <div className="relative w-full h-full p-4 md:p-12 flex items-center justify-center">
        <img
          src={image.imageUrl || image}
          alt={image.title || "Gallery Lightbox"}
          className="max-w-full max-h-full object-contain rounded-md select-none border border-slate-200"
        />

        {/* Helper Actions */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border border-slate-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDownload();
            }}
            disabled={downloading}
            className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
          >
            {downloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            Download Original
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [downloading, setDownloading] = useState(null);
  const [downloadModal, setDownloadModal] = useState({ isOpen: false, image: null });
  const [showSuccess, setShowSuccess] = useState(false);

  // Fetch gallery images from API
  useEffect(() => {
    fetchGalleryImages();
  }, []);

  const fetchGalleryImages = async () => {
    try {
      const res = await fetch('/api/admin/gallery');
      const data = await res.json();
      if (data.success) {
        setGalleryImages(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch gallery images:', error);
    } finally {
      setLoading(false);
    }
  };

  const initiateDownload = (image, e) => {
    if (e) e.stopPropagation();
    setDownloadModal({ isOpen: true, image });
  };

  const handleDownloadSubmit = async (formData) => {
    const image = downloadModal.image;
    setDownloading(image._id || image.imageUrl);

    try {
      // Record the download first
      const recordRes = await fetch('/api/admin/gallery/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          imageId: image._id || null,
          imageUrl: image.imageUrl || image,
          imageTitle: image.title || 'Untitled'
        })
      });

      const recordData = await recordRes.json();

      if (recordData.success) {
        // Proceed with download
        const imageUrl = image.imageUrl || image;
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = blobUrl;
        const fileName = image.title ? `${image.title}.jpg` : imageUrl.split("/").pop() || "gallery-image.jpg";
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);

        setDownloadModal({ isOpen: false, image: null });
        setShowSuccess(true);
      } else {
        alert(recordData.error || 'Failed to process download');
      }
    } catch (error) {
      console.error("Download failed", error);
      alert('Download failed. Please try again.');
    } finally {
      setDownloading(null);
    }
  };

  const nextImage = () => {
    setLightboxIndex((prev) =>
      prev === null || prev === galleryImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevImage = () => {
    setLightboxIndex((prev) =>
      prev === null || prev === 0 ? galleryImages.length - 1 : prev - 1,
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Loading gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-600 font-sans">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden border-b border-slate-100">
        {/* Hero Background - Light & Clean */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl opacity-60"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-50/50 rounded-full blur-3xl opacity-60"></div>
          {/* Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 mb-6">
            <ImageIcon className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-bold tracking-widest uppercase text-slate-500">
              Formal Gallery
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-slate-900">
            Moments in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              Focus
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A curated collection of professional highlights, formal engagements,
            and significant milestones in the journey of excellence.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="container mx-auto px-4 py-20">
        {galleryImages.length > 0 ? (
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {galleryImages.map((image, index) => (
              <div
                key={image._id || index}
                className="relative group break-inside-avoid rounded-2xl overflow-hidden bg-white border border-slate-200 transition-all duration-300 hover:border-blue-200 cursor-zoom-in"
                onClick={() => setLightboxIndex(index)}
              >
                <img
                  src={image.imageUrl}
                  alt={image.title || `Gallery Image ${index + 1}`}
                  loading="lazy"
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                />

                {/* Category Badge */}
                {/* {image.category && (
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                      {image.category}
                    </span>
                  </div>
                )} */}

                {/* Hover Overlay - Clean & Minimal */}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/80 backdrop-blur-[2px]">
                  <div className="flex items-center gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <button
                      className="p-3 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-all"
                      title="View Fullscreen"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>
                    <button
                      onClick={(e) => initiateDownload(image, e)}
                      disabled={downloading === (image._id || image.imageUrl)}
                      className="p-3 rounded-full bg-slate-900 text-white hover:bg-blue-600 transition-all"
                      title="Download Image"
                    >
                      {downloading === (image._id || image.imageUrl) ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <Download className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <ImageIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No images yet</h3>
            <p className="text-slate-500">The gallery is currently empty. Check back soon!</p>
          </div>
        )}
      </section>

      {/* Lightbox Overlay */}
      {lightboxIndex !== null && galleryImages[lightboxIndex] && (
        <Lightbox
          image={galleryImages[lightboxIndex]}
          onClose={() => setLightboxIndex(null)}
          onNext={nextImage}
          onPrev={prevImage}
          onDownload={() => initiateDownload(galleryImages[lightboxIndex])}
          downloading={downloading === (galleryImages[lightboxIndex]._id || galleryImages[lightboxIndex].imageUrl)}
        />
      )}

      {/* Download Modal */}
      <DownloadModal
        isOpen={downloadModal.isOpen}
        onClose={() => setDownloadModal({ isOpen: false, image: null })}
        onSubmit={handleDownloadSubmit}
        loading={downloading !== null}
        image={downloadModal.image}
      />

      {/* Success Toast */}
      <SuccessToast show={showSuccess} onHide={() => setShowSuccess(false)} />
    </div>
  );
}
