import { getWorkspaceContext } from '@/lib/workspace';
import { ShieldCheck } from 'lucide-react';

export default async function SecuritySettingsPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Security &amp; Isolation</h1>
        <p className="text-sm text-zinc-400">Multi-tenant database protection status</p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-[#111114] p-6 space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
          <ShieldCheck className="h-5 w-5" />
          PostgreSQL Row Level Security (RLS) Active
        </div>
        <p className="text-xs leading-relaxed text-zinc-400">
          All organization-owned tables enforce strict membership checks via <code>public.is_org_member(organization_id)</code>. Your current role is <strong className="uppercase text-zinc-200">{ctx.role}</strong>.
        </p>
      </div>
    </div>
  );
}
