'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';

export function OnboardingFlow() {
  const router = useRouter();
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('SaaS & Technology');
  const [description, setDescription] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<'English' | 'Urdu' | 'Roman Urdu'>('English');
  const [faqTitle, setFaqTitle] = useState('');
  const [faqContent, setFaqContent] = useState('');
  const [seedDemo, setSeedDemo] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName,
          category,
          description,
          preferredLanguage,
          faqTitle,
          faqContent,
          seedDemo,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error?.formErrors?.[0] || data.error || 'Failed to create workspace');
        setLoading(false);
        return;
      }

      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090b] px-4 py-12">
      <div className="w-full max-w-xl rounded-xl border border-zinc-800 bg-[#111114] p-8">
        <div className="flex items-center gap-2 text-indigo-400">
          <Sparkles className="h-5 w-5" />
          <span className="text-sm font-semibold">Workspace Setup</span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold text-white">Create your business workspace</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Configure your organization, preferred AI language, and optional starter knowledge.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-300">Business Name *</label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Acme Corp"
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-300">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                <option>SaaS &amp; Technology</option>
                <option>E-commerce</option>
                <option>Digital Agency</option>
                <option>Healthcare</option>
                <option>Education</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300">Business Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What does your business offer?"
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300">Preferred AI Response Language</label>
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as 'English' | 'Urdu' | 'Roman Urdu')}
              className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="English">English</option>
              <option value="Urdu">Urdu</option>
              <option value="Roman Urdu">Roman Urdu</option>
            </select>
          </div>

          <div className="rounded-lg border border-zinc-800/80 bg-[#09090b] p-4 space-y-3">
            <p className="text-xs font-medium text-zinc-300">Optional: Add your first FAQ</p>
            <input
              type="text"
              value={faqTitle}
              onChange={(e) => setFaqTitle(e.target.value)}
              placeholder="e.g., Refund Policy or Pricing Plans"
              className="w-full rounded-lg border border-zinc-800 bg-[#111114] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
            <textarea
              rows={2}
              value={faqContent}
              onChange={(e) => setFaqContent(e.target.value)}
              placeholder="Answer details..."
              className="w-full rounded-lg border border-zinc-800 bg-[#111114] px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm text-zinc-300">
            <input
              type="checkbox"
              checked={seedDemo}
              onChange={(e) => setSeedDemo(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-indigo-600"
            />
            Include safe demo leads &amp; sample conversation to explore immediately
          </label>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            Complete Setup
          </button>
        </form>
      </div>
    </div>
  );
}
