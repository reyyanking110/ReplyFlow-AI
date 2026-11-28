import { getWorkspaceContext } from '@/lib/workspace';

export default async function BusinessSettingsPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Business Profile</h1>
        <p className="text-sm text-zinc-400">Organization details for {ctx.organization.name}</p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-[#111114] p-6 space-y-4 text-sm">
        <div>
          <span className="text-xs text-zinc-400">Organization Name</span>
          <p className="mt-1 font-medium text-white">{ctx.organization.name}</p>
        </div>
        <div>
          <span className="text-xs text-zinc-400">Workspace Slug</span>
          <p className="mt-1 font-mono text-xs text-zinc-300">{ctx.organization.slug}</p>
        </div>
        <div>
          <span className="text-xs text-zinc-400">Category</span>
          <p className="mt-1 text-zinc-200">{ctx.organization.category || '—'}</p>
        </div>
        <div>
          <span className="text-xs text-zinc-400">Description</span>
          <p className="mt-1 text-zinc-300">{ctx.organization.description || '—'}</p>
        </div>
      </div>
    </div>
  );
}
