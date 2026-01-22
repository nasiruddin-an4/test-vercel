'use client';

import { useState, useEffect } from 'react';
import {
  Settings,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Instagram,
  Save,
  Globe,
  Share2,
  Info,
  CheckCircle2
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function SiteSettingsPage() {
  const [settings, setSettings] = useState({
    email: '',
    phone: '',
    address: '',
    footerText: '',
    socials: {
      facebook: '',
      twitter: '',
      linkedin: '',
      youtube: '',
      instagram: ''
    }
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      const data = await res.json();
      if (data && !data.error) {
        setSettings({
          email: data.email || '',
          phone: data.phone || '',
          address: data.address || '',
          footerText: data.footerText || '',
          socials: {
            facebook: data.socials?.facebook || '',
            twitter: data.socials?.twitter || '',
            linkedin: data.socials?.linkedin || '',
            youtube: data.socials?.youtube || '',
            instagram: data.socials?.instagram || ''
          }
        });
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSocialChange = (e) => {
    setSettings({
      ...settings,
      socials: {
        ...settings.socials,
        [e.target.name]: e.target.value
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });

      if (res.ok) {
        Swal.fire({
          title: 'Success!',
          text: 'Site settings updated successfully.',
          icon: 'success',
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
        });
      } else {
        throw new Error('Failed to update settings');
      }
    } catch (error) {
      Swal.fire('Error', error.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Settings className="text-blue-600 w-6 h-6" />
            Site Information
          </h1>
          <p className="text-slate-500 mt-1 text-sm">Manage global contact details and social media links</p>
        </div>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50"
        >
          {saving ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Save size={18} />
          )}
          Save Changes
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
              <Globe size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">General Information</h2>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Mail size={14} className="text-slate-400" />
                Contact Email
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                placeholder="contact@example.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Phone size={14} className="text-slate-400" />
                Contact Phone
              </label>
              <input
                type="text"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                placeholder="+880 1XXX XXXXXX"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <MapPin size={14} className="text-slate-400" />
                Office Address
              </label>
              <textarea
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                placeholder="Full office address..."
                rows="3"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400 resize-none"
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Info size={14} className="text-slate-400" />
                Footer Tagline
              </label>
              <input
                type="text"
                value={settings.footerText}
                onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
                placeholder="e.g. Visionary . Leader . Entrepreneur"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
              <Share2 size={20} />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Social Presence</h2>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Facebook size={14} className="text-blue-600" />
                Facebook URL
              </label>
              <input
                type="url"
                name="facebook"
                value={settings.socials.facebook}
                onChange={handleSocialChange}
                placeholder="https://facebook.com/..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Twitter size={14} className="text-slate-900" />
                X (Twitter) URL
              </label>
              <input
                type="url"
                name="twitter"
                value={settings.socials.twitter}
                onChange={handleSocialChange}
                placeholder="https://x.com/..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Linkedin size={14} className="text-blue-700" />
                LinkedIn URL
              </label>
              <input
                type="url"
                name="linkedin"
                value={settings.socials.linkedin}
                onChange={handleSocialChange}
                placeholder="https://linkedin.com/in/..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Youtube size={14} className="text-red-600" />
                YouTube URL
              </label>
              <input
                type="url"
                name="youtube"
                value={settings.socials.youtube}
                onChange={handleSocialChange}
                placeholder="https://youtube.com/@..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <Instagram size={14} className="text-pink-600" />
                Instagram URL
              </label>
              <input
                type="url"
                name="instagram"
                value={settings.socials.instagram}
                onChange={handleSocialChange}
                placeholder="https://instagram.com/..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white transition-all font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>
      </form>

      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex gap-4">
        <div className="p-2 h-fit rounded-lg bg-blue-100 text-blue-600">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <h4 className="font-bold text-blue-900">How this works</h4>
          <p className="text-sm text-blue-800 mt-1 leading-relaxed">
            Changes saved here are applied globally across the entire website, including the header, footer,
            contact pages, and email notifications. Make sure to provide full URLs (starting with https://) for social links.
          </p>
        </div>
      </div>
    </div>
  );
}
