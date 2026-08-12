import React, { useState } from 'react';
import { Layout, Save, Eye, Megaphone, Sparkles, Layers } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';

export const HomepageContentTab: React.FC = () => {
  const { homepageConfig, updateHomepageConfig, showToast } = useStore();

  const [heroTitle, setHeroTitle] = useState(homepageConfig.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(homepageConfig.heroSubtitle);
  const [heroCtaText, setHeroCtaText] = useState(homepageConfig.heroCtaText);
  const [heroCtaLink, setHeroCtaLink] = useState(homepageConfig.heroCtaLink);
  const [announcementText, setAnnouncementText] = useState(homepageConfig.announcementText);
  const [announcementActive, setAnnouncementActive] = useState(homepageConfig.announcementActive);

  const handleSaveCMS = (e: React.FormEvent) => {
    e.preventDefault();
    updateHomepageConfig({
      heroTitle,
      heroSubtitle,
      heroCtaText,
      heroCtaLink,
      announcementText,
      announcementActive
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Layout className="w-6 h-6 text-amber-400" />
            <span>Homepage Content Management (CMS)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Edit live storefront hero messaging, promotional announcement banners, call-to-actions, and featured categories.
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveCMS} className="space-y-6">
        {/* Top Announcement Bar Editor */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Megaphone className="w-4 h-4 text-amber-400" />
            <span>Top Promotional Announcement Bar</span>
          </h3>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
              <input
                type="checkbox"
                checked={announcementActive}
                onChange={(e) => setAnnouncementActive(e.target.checked)}
                className="rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-400"
              />
              <span>Display Announcement Bar</span>
            </label>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Announcement Message Text</label>
            <input
              type="text"
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              placeholder="e.g. FREE Express Shipping on orders over $50 | 30-Day Risk-Free Returns"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Hero Banner CMS */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Hero Banner Content</span>
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Hero Main Title Headline</label>
            <input
              type="text"
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              placeholder="e.g. Curated Products For Modern Living"
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Hero Subtitle Paragraph</label>
            <textarea
              rows={3}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              placeholder="Paragraph describing value proposition below hero title..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">CTA Button Text</label>
              <input
                type="text"
                value={heroCtaText}
                onChange={(e) => setHeroCtaText(e.target.value)}
                placeholder="e.g. Shop All Products"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">CTA Button Route Link</label>
              <input
                type="text"
                value={heroCtaLink}
                onChange={(e) => setHeroCtaLink(e.target.value)}
                placeholder="e.g. /shop"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
              />
            </div>
          </div>
        </div>

        {/* Live Preview Box */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
          <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <Eye className="w-4 h-4" />
            <span>Live Hero Banner Visual Preview</span>
          </h3>
          <div className="p-8 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-3">
            {announcementActive && (
              <div className="inline-block px-3 py-1 bg-amber-500/10 text-amber-400 text-[10px] font-bold rounded-full border border-amber-500/20 mb-2">
                {announcementText}
              </div>
            )}
            <h1 className="text-2xl font-black text-white tracking-tight">{heroTitle}</h1>
            <p className="text-xs text-slate-400 max-w-lg mx-auto">{heroSubtitle}</p>
            <div className="pt-2">
              <span className="inline-block bg-amber-500 text-slate-950 font-bold px-5 py-2 rounded-xl text-xs shadow-lg">
                {heroCtaText}
              </span>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/10"
          >
            <Save className="w-4 h-4" />
            <span>Save CMS Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
};
