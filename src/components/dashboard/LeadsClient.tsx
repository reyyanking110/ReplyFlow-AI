'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { formatCurrency } from '@/lib/utils';
import type { Lead, LeadPriority, LeadStatus } from '@/types/database';
import {
  Plus,
  Search,
  Download,
  Trash2,
  Kanban,
  Table as TableIcon,
  X,
  Loader2,
} from 'lucide-react';

const STATUSES: { id: LeadStatus; label: string }[] = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'qualified', label: 'Qualified' },
  { id: 'proposal', label: 'Proposal' },
  { id: 'converted', label: 'Converted' },
  { id: 'lost', label: 'Lost' },
];

export function LeadsClient({
  initialLeads,
  organizationId,
  userId,
}: {
  initialLeads: Lead[];
  organizationId: string;
  userId: string;
}) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [view, setView] = useState<'kanban' | 'table'>('kanban');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [priority, setPriority] = useState<LeadPriority>('medium');
  const [estimatedValue, setEstimatedValue] = useState('1000');

  const filtered = leads.filter(
    (l) =>
      l.full_name.toLowerCase().includes(search.toLowerCase()) ||
      (l.company || '').toLowerCase().includes(search.toLowerCase()) ||
      (l.email || '').toLowerCase().includes(search.toLowerCase())
  );

  async function handleCreateLead(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    const { data, error } = await supabase
      .from('leads')
      .insert({
        organization_id: organizationId,
        full_name: fullName,
        email: email || null,
        company: company || null,
        status: 'new',
        priority,
        owner_id: userId,
        estimated_value: Number(estimatedValue) || 0,
        is_demo: false,
      })
      .select()
      .single();

    if (!error && data) {
      setLeads([data as Lead, ...leads]);
      setShowModal(false);
      setFullName('');
      setEmail('');
      setCompany('');
    }
    setSaving(false);
  }

  async function handleStatusChange(leadId: string, newStatus: LeadStatus) {
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l)));
    const supabase = createClient();
    await supabase.from('leads').update({ status: newStatus }).eq('id', leadId);
  }

  async function handleDelete(leadId: string) {
    if (!confirm('Delete this lead?')) return;
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
    const supabase = createClient();
    await supabase.from('leads').delete().eq('id', leadId);
  }

  function handleExportCSV() {
    const headers = ['Full Name', 'Email', 'Company', 'Status', 'Priority', 'Value'];
    const rows = filtered.map((l) => [
      l.full_name,
      l.email || '',
      l.company || '',
      l.status,
      l.priority,
      String(l.estimated_value || 0),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'replyflow-leads.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Leads CRM</h1>
          <p className="text-sm text-zinc-400">Manage your sales pipeline across stages</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setView(view === 'kanban' ? 'table' : 'kanban')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111114] px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
          >
            {view === 'kanban' ? <TableIcon className="h-3.5 w-3.5" /> : <Kanban className="h-3.5 w-3.5" />}
            {view === 'kanban' ? 'Table View' : 'Kanban View'}
          </button>
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111114] px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-500"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Lead
          </button>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search leads..."
          className="w-full rounded-lg border border-zinc-800 bg-[#111114] py-2 pl-9 pr-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {view === 'kanban' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {STATUSES.map((col) => {
            const colLeads = filtered.filter((l) => l.status === col.id);
            return (
              <div key={col.id} className="rounded-xl border border-zinc-800/80 bg-[#111114]/70 p-3">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    {col.label}
                  </span>
                  <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[11px] text-zinc-300">
                    {colLeads.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {colLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="rounded-lg border border-zinc-800 bg-[#09090b] p-3 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-white">{lead.full_name}</p>
                        <button
                          onClick={() => handleDelete(lead.id)}
                          className="text-zinc-500 hover:text-red-400"
                          title="Delete lead"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {lead.company && <p className="mt-0.5 text-zinc-400">{lead.company}</p>}
                      <p className="mt-2 font-medium text-indigo-400">
                        {formatCurrency(Number(lead.estimated_value || 0))}
                      </p>
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                        className="mt-2 w-full rounded border border-zinc-800 bg-[#111114] px-2 py-1 text-[11px] text-zinc-300"
                      >
                        {STATUSES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#111114]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 text-xs uppercase text-zinc-400">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Company</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Value</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filtered.map((lead) => (
                <tr key={lead.id} className="hover:bg-zinc-900/50">
                  <td className="px-4 py-3 font-medium text-white">{lead.full_name}</td>
                  <td className="px-4 py-3 text-zinc-400">{lead.company || '—'}</td>
                  <td className="px-4 py-3 capitalize text-zinc-300">{lead.status}</td>
                  <td className="px-4 py-3 capitalize text-zinc-300">{lead.priority}</td>
                  <td className="px-4 py-3 text-zinc-200">
                    {formatCurrency(Number(lead.estimated_value || 0))}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDelete(lead.id)}
                      className="text-zinc-500 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-[#111114] p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Add New Lead</h2>
              <button onClick={() => setShowModal(false)} className="text-zinc-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateLead} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-300">Company</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-300">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as LeadPriority)}
                    className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-2 text-sm text-white"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300">Est. Value ($)</label>
                  <input
                    type="number"
                    value={estimatedValue}
                    onChange={(e) => setEstimatedValue(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-zinc-800 bg-[#09090b] px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Create Lead
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
