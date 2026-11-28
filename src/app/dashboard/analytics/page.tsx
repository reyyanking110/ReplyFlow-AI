import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import { formatCurrency } from '@/lib/utils';

export default async function AnalyticsPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const supabase = await createClient();
  const orgId = ctx.organization.id;

  const [leadsRes, convsRes, aiRes] = await Promise.all([
    supabase.from('leads').select('status, estimated_value, is_demo').eq('organization_id', orgId),
    supabase.from('conversations').select('status, is_demo').eq('organization_id', orgId),
    supabase.from('ai_usage').select('tokens_used, is_mock').eq('organization_id', orgId),
  ]);

  const leads = leadsRes.data || [];
  const convs = convsRes.data || [];
  const aiLogs = aiRes.data || [];

  const converted = leads.filter((l) => l.status === 'converted').length;
  const conversionRate = leads.length > 0 ? ((converted / leads.length) * 100).toFixed(1) : '0.0';
  const pipelineValue = leads.reduce((sum, l) => sum + Number(l.estimated_value || 0), 0);
  const totalTokens = aiLogs.reduce((sum, a) => sum + Number(a.tokens_used || 0), 0);

  const statusCounts = ['new', 'contacted', 'qualified', 'proposal', 'converted', 'lost'].map((s) => ({
    status: s,
    count: leads.filter((l) => l.status === s).length,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Analytics &amp; Reports</h1>
        <p className="text-sm text-zinc-400">
          Derived directly from live workspace records (includes demo records if seeded)
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
          <p className="text-xs text-zinc-400">Total Leads</p>
          <p className="mt-2 text-2xl font-semibold text-white">{leads.length}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
          <p className="text-xs text-zinc-400">Conversion Rate</p>
          <p className="mt-2 text-2xl font-semibold text-white">{conversionRate}%</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
          <p className="text-xs text-zinc-400">Pipeline Value</p>
          <p className="mt-2 text-2xl font-semibold text-white">{formatCurrency(pipelineValue)}</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
          <p className="text-xs text-zinc-400">AI Requests / Tokens</p>
          <p className="mt-2 text-2xl font-semibold text-white">
            {aiLogs.length} <span className="text-sm font-normal text-zinc-400">({totalTokens} tok)</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
          <h2 className="text-sm font-semibold text-white">Lead Pipeline Breakdown</h2>
          <div className="mt-4 space-y-3">
            {statusCounts.map((item) => (
              <div key={item.status} className="flex items-center justify-between text-sm">
                <span className="capitalize text-zinc-300">{item.status}</span>
                <span className="font-medium text-white">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
          <h2 className="text-sm font-semibold text-white">Conversation Summary</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-300">Open Conversations</span>
              <span className="font-medium text-white">{convs.filter((c) => c.status === 'open').length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">Closed Conversations</span>
              <span className="font-medium text-white">{convs.filter((c) => c.status === 'closed').length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
