'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Failed to scrape data');
      }

      // Store data in sessionStorage and navigate to preview
      sessionStorage.setItem('businessData', JSON.stringify(result.data));
      router.push('/preview');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="px-6 py-5 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
          </div>
          <span className="text-white font-semibold text-lg">MapSite</span>
          <span className="text-slate-500 text-xs px-2 py-0.5 rounded-full border border-slate-700 ml-1">Beta</span>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-sm text-slate-500">
          <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" />
          <span>Ready to generate</span>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-2xl w-full text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-8">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Powered by Puppeteer scraping + Tailwind CSS
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-5 leading-tight">
            Turn any Maps listing
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              into a website
            </span>
          </h1>
          <p className="text-xl text-slate-400 mb-12 leading-relaxed">
            Paste a Google Maps URL and get a beautiful, professional business website instantly — complete with reviews, photos, hours, and contact info.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Paste a Google Maps URL or Place ID..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={loading || !url.trim()}
                className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 text-white font-semibold text-sm shadow-lg hover:shadow-blue-500/25 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Site
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="mt-3 flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}
          </form>

          {/* Loading state indicator */}
          {loading && (
            <div className="mt-8 bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-left">
              <div className="space-y-3">
                {[
                  { icon: '🌐', text: 'Opening Google Maps page...' },
                  { icon: '🔍', text: 'Extracting business information...' },
                  { icon: '📸', text: 'Collecting photos and reviews...' },
                  { icon: '✨', text: 'Building your website...' },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span>{step.icon}</span>
                    <span className={i === 0 ? 'text-white' : 'text-slate-500'}>{step.text}</span>
                    {i === 1 && (
                      <svg className="w-4 h-4 text-blue-400 ml-auto animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Features grid */}
        {!loading && (
          <div className="mt-20 max-w-4xl w-full grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '🗺️', label: 'Maps Scraping', desc: 'Auto-extract all business data' },
              { icon: '⭐', label: 'Reviews', desc: 'Showcase top customer reviews' },
              { icon: '🖼️', label: 'Photo Gallery', desc: 'Display your best photos' },
              { icon: '📱', label: 'Responsive', desc: 'Looks great on all devices' },
            ].map((f, i) => (
              <div key={i} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 text-center hover:border-slate-600 transition-colors">
                <div className="text-2xl mb-2">{f.icon}</div>
                <div className="text-white text-sm font-medium mb-1">{f.label}</div>
                <div className="text-slate-500 text-xs">{f.desc}</div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="py-8 text-center text-slate-600 text-sm">
        Built with Next.js 16 · Tailwind CSS 4 · React 19 · TypeScript
      </footer>
    </div>
  );
}
