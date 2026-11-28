import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import type { Automation, AutomationRun } from '@/types/database';
import { Zap } from 'lucide-react';

export default async function AutomationsPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const supabase = await createClient();
  const [autosRes, runsRes] = await Promise.all([
    supabase
      .from('automations')
      .select('*')
      .eq('organization_id', ctx.organization.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('automation_runs')
      .select('*')
      .eq('organization_id', ctx.organization.id)
      .order('executed_at', { ascending: false })
      .limit(20),
  ]);

  const automations = (autosRes.data as Automation[]) || [];
  const runs = (runsRes.data as AutomationRun[]) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Automations</h1>
        <p className="text-sm text-zinc-400">Rule-based triggers, actions, and execution history</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {automations.length === 0 ? (
          <div className="col-span-2 rounded-xl border border-zinc-800 bg-[#111114] p-8 text-center text-sm text-zinc-500">
            No automations configured yet.
          </div>
        ) : (
          automations.map((auto) => (
            <div key={auto.id} className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-indigo-400" />
                  <h2 className="text-sm font-semibold text-white">{auto.name}</h2>
                </div>
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-medium uppercase ${
                    auto.is_active
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  {auto.is_active ? 'Active' : 'Paused'}
                </span>
              </div>
              {auto.description && <p className="mt-2 text-xs text-zinc-400">{auto.description}</p>}
              <div className="mt-4 flex gap-2 text-[11px] text-zinc-300">
                <span className="rounded bg-zinc-800 px-2 py-1">Trigger: {auto.trigger_type}</span>
                <span className="rounded bg-zinc-800 px-2 py-1">Action: {auto.action_type}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="rounded-xl border border-zinc-800 bg-[#111114] p-5">
        <h2 className="text-sm font-semibold text-white">Execution Logs</h2>
        <div className="mt-4 space-y-2 text-xs">
          {runs.length === 0 ? (
            <p className="text-zinc-500">No automation runs recorded yet.</p>
          ) : (
            runs.map((run) => (
              <div
                key={run.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800/60 bg-[#09090b] px-3 py-2"
              >
                <span className="text-zinc-300">{run.result_message || run.status}</span>
                <span className="text-zinc-500">{new Date(run.executed_at).toLocaleString()}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
