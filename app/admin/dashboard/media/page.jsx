'use client';

import { useState, useEffect } from 'react';
import { Upload, File, Image as ImageIcon, Film, Loader2, Trash2, ExternalLink, RefreshCw } from 'lucide-react';

export default function MediaLibrary() {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const fetchUploads = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/upload');
      const data = await res.json();
      if (data.success) {
        setUploads(data.uploads);
      }
    } catch (error) {
      console.error('Failed to fetch uploads', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUploads();
  }, []);

  const handleUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', files[0]);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        fetchUploads();
      } else {
        alert('Upload failed: ' + data.error);
      }
    } catch (error) {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const getIconForType = (type) => {
    if (type.startsWith('image/')) return <ImageIcon className="w-8 h-8 text-blue-500" />;
    if (type.startsWith('video/')) return <Film className="w-8 h-8 text-purple-500" />;
    return <File className="w-8 h-8 text-gray-400" />;
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Media Library</h1>
          <p className="text-gray-500">Upload and manage your files</p>
        </div>
        <button
          onClick={fetchUploads}
          className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
          title="Refresh"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      {/* Upload Area */}
      <div className="mb-10">
        <label
          className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${uploading ? 'bg-gray-50 border-gray-300' : 'bg-white border-blue-200 hover:border-blue-400 hover:bg-blue-50/30'
            }`}
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {uploading ? (
              <>
                <Loader2 className="w-10 h-10 mb-3 text-blue-500 animate-spin" />
                <p className="text-sm text-gray-500 font-medium">Uploading...</p>
              </>
            ) : (
              <>
                <div className="p-3 bg-blue-100/50 text-blue-600 rounded-full mb-3">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="mb-2 text-sm text-gray-700 font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">SVG, PNG, JPG, MP4, PDF (max. 10MB)</p>
              </>
            )}
          </div>
          <input
            type="file"
            className="hidden"
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {loading ? (
          [...Array(5)].map((_, i) => (
            <div key={i} className="aspect-square bg-gray-100 rounded-xl animate-pulse" />
          ))
        ) : uploads.length > 0 ? (
          uploads.map((file) => (
            <div key={file._id} className="group relative bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all">
              <div className="aspect-square bg-gray-50 flex items-center justify-center overflow-hidden">
                {file.resource_type === 'image' ? (
                  <img src={file.url} alt={file.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                ) : (
                  getIconForType(file.type || '')
                )}
              </div>

              {/* Overlay Actions */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-white/90 text-gray-900 rounded-lg hover:bg-white"
                  title="View"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  className="p-2 bg-white/90 text-red-600 rounded-lg hover:bg-white"
                  title="Delete (Not Implemented)"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3">
                <p className="text-sm font-medium text-gray-900 truncate" title={file.name}>
                  {file.name || 'Untitled'}
                </p>
                <p className="text-xs text-gray-500 mt-1 uppercase">{file.format}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-400">
            No files uploaded yet.
          </div>
        )}
      </div>
    </div>
  );
}
