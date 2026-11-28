import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';
import { Inbox, Kanban, BookOpen, Zap, ArrowUpRight } from 'lucide-react';

export default async function DashboardOverviewPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const supabase = await createClient();
  const orgId = ctx.organization.id;

  const [leadsRes, convsRes, docsRes, autosRes] = await Promise.all([
    supabase.from('leads').select('*').eq('organization_id', orgId).order('created_at', { ascending: false }),
    supabase.from('conversations').select('*').eq('organization_id', orgId).order('last_message_at', { ascending: false }),
    supabase.from('knowledge_documents').select('id').eq('organization_id', orgId),
    supabase.from('automations').select('id').eq('organization_id', orgId).eq('is_active', true),
  ]);

  const leads = leadsRes.data || [];
  const convs = convsRes.data || [];
  const openConvs = convs.filter((c) => c.status === 'open').length;
  const totalPipeline = leads.reduce((sum, l) => sum + Number(l.estimated_value || 0), 0);

  const stats = [
    { label: 'Total Leads', value: leads.length, sub: `${formatCurrency(totalPipeline)} pipeline`, icon: Kanban, href: '/dashboard/leads' },
    { label: 'Open Conversations', value: openConvs, sub: `${convs.length} total threads`, icon: Inbox, href: '/dashboard/inbox' },
    { label: 'Knowledge Docs', value: docsRes.data?.length || 0, sub: 'RAG-indexed', icon: BookOpen, href: '/dashboard/knowledge' },
    { label: 'Active Automations', value: autosRes.data?.length || 0, sub: 'Rule-based workflows', icon: Zap, href: '/dashboard/automations' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Workspace Overview</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Real-time summary for {ctx.organization.name}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group rounded-xl border border-zinc-800/80 bg-[#111114] p-5 transition hover:border-zinc-700"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-400">{stat.label}</span>
              <stat.icon className="h-4 w-4 text-indigo-400" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-white">{stat.value}</p>
            <div className="mt-1 flex items-center justify-between text-xs text-zinc-500">
              <span>{stat.sub}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Conversations */}
        <div className="rounded-xl border border-zinc-800/80 bg-[#111114] p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Recent Conversations</h2>
            <Link href="/dashboard/inbox" className="text-xs text-indigo-400 hover:text-indigo-300">
              View inbox
            </Link>
          </div>
          <div className="mt-4 divide-y divide-zinc-800/60">
            {convs.length === 0 ? (
              <p className="py-6 text-center text-sm text-zinc-500">No conversations yet.</p>
            ) : (
              convs.slice(0, 5).map((conv) => (
                <div key={conv.id} className="flex items-center justify-between py-3">
                  <div className="min-w-0 pr-4">
                    <p className="truncate text-sm font-medium text-zinc-200">{conv.subject}</p>
                    <p className="text-xs text-zinc-500">
                      {conv.status.toUpperCase()} {conv.is_demo ? '· Demo' : ''}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-zinc-500">
                    {formatRelativeTime(conv.last_message_at)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="rounded-xl border border-zinc-800/80 bg-[#111114] p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Recent Leads</h2>
            <Link href="/dashboard/leads" className="text-xs text-indigo-400 hover:text-indigo-300">
              Open CRM
            </Link>
          </div>
          <div className="mt-4 divide-y divide-zinc-800/60">
            {leads.length === 0 ? (
              <p className="py-6 text-center text-sm text-zinc-500">No leads yet.</p>
            ) : (
              leads.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center justify-between py-3">
                  <div className="min-w-0 pr-4">
                    <p className="truncate text-sm font-medium text-zinc-200">{lead.full_name}</p>
                    <p className="text-xs text-zinc-500">
                      {lead.company || 'No company'} · {lead.status}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-zinc-300">
                    {formatCurrency(Number(lead.estimated_value || 0))}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
