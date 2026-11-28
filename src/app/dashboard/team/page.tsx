import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';

export default async function TeamPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const supabase = await createClient();
  const { data: members } = await supabase
    .from('organization_members')
    .select('id, role, created_at, profiles(email, full_name)')
    .eq('organization_id', ctx.organization.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Team Management</h1>
        <p className="text-sm text-zinc-400">Members and roles for {ctx.organization.name}</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#111114]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-800 text-xs uppercase text-zinc-400">
            <tr>
              <th className="px-4 py-3">Member</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {(members || []).map((m) => {
              const profile = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
              return (
                <tr key={m.id}>
                  <td className="px-4 py-3 font-medium text-white">{profile?.full_name || 'Member'}</td>
                  <td className="px-4 py-3 text-zinc-400">{profile?.email}</td>
                  <td className="px-4 py-3">
                    <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-xs uppercase text-indigo-400">
                      {m.role}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
