'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { KnowledgeDocType, KnowledgeDocument } from '@/types/database';
import { BookOpen, Plus, Trash2, Loader2, FileText } from 'lucide-react';

export function KnowledgeClient({ initialDocs }: { initialDocs: KnowledgeDocument[] }) {
  const [docs, setDocs] = useState<KnowledgeDocument[]>(initialDocs);
  const [title, setTitle] = useState('');
  const [docType, setDocType] = useState<KnowledgeDocType>('faq');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleAddDoc(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/knowledge/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, docType, content }),
      });
      const data = await res.json();
      if (res.ok && data.document) {
        setDocs([data.document, ...docs]);
        setTitle('');
        setContent('');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('File must be under 2MB');
      return;
    }
    const text = await file.text();
    setTitle(file.name);
    setDocType(file.name.endsWith('.pdf') ? 'pdf' : 'txt');
    setContent(text.slice(0, 45000));
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this knowledge document?')) return;
    setDocs((prev) => prev.filter((d) => d.id !== id));
    const supabase = createClient();
    await supabase.from('knowledge_documents').delete().eq('id', id);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Knowledge Base &amp; RAG</h1>
        <p className="text-sm text-zinc-400">
          Add FAQs, policies, or upload TXT/PDF documents to ground AI responses in verified facts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleAddDoc}
          className="rounded-xl border border-zinc-800 bg-[#111114] p-5 space-y-4 h-fit"
        >
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Plus className="h-4 w-4 text-indigo-400" />
            Add Knowledge Document
          </h2>
          <div>
            <label className="block text-xs font-medium text-zinc-300">Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Refund Policy"
              className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-300">Type</label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value as KnowledgeDocType)}
              className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-2 text-sm text-white"
            >
              <option value="faq">FAQ</option>
              <option value="policy">Business Policy</option>
              <option value="txt">TXT Document</option>
              <option value="pdf">PDF Extract</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-300">Upload TXT/PDF (optional)</label>
            <input
              type="file"
              accept=".txt,.md,.pdf"
              onChange={handleFileUpload}
              className="mt-1 block w-full text-xs text-zinc-400 file:mr-3 file:rounded-md file:border-0 file:bg-zinc-800 file:px-3 file:py-1.5 file:text-xs file:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-300">Content *</label>
            <textarea
              rows={5}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste verified business information..."
              className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-2 text-sm text-white"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save &amp; Index
          </button>
        </form>

        <div className="lg:col-span-2 space-y-3">
          {docs.length === 0 ? (
            <div className="rounded-xl border border-zinc-800 bg-[#111114] p-10 text-center">
              <BookOpen className="mx-auto h-8 w-8 text-zinc-600" />
              <p className="mt-3 text-sm text-zinc-400">No knowledge documents yet.</p>
            </div>
          ) : (
            docs.map((doc) => (
              <div
                key={doc.id}
                className="rounded-xl border border-zinc-800 bg-[#111114] p-4 flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-indigo-400 shrink-0" />
                    <h3 className="text-sm font-semibold text-white truncate">{doc.title}</h3>
                    <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] uppercase text-zinc-400">
                      {doc.doc_type}
                    </span>
                    <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] uppercase text-emerald-400">
                      {doc.status}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-zinc-400">{doc.content}</p>
                </div>
                <button
                  onClick={() => handleDelete(doc.id)}
                  className="text-zinc-500 hover:text-red-400 shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
