import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import type { Contact } from '@/types/database';

export default async function ContactsPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from('contacts')
    .select('*')
    .eq('organization_id', ctx.organization.id)
    .order('created_at', { ascending: false });

  const contacts = (data as Contact[]) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Customer Directory</h1>
        <p className="text-sm text-zinc-400">Contacts synced across your workspace</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#111114]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-800 text-xs uppercase text-zinc-400">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Job Title</th>
              <th className="px-4 py-3">Tags</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {contacts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-zinc-500">
                  No contacts yet.
                </td>
              </tr>
            ) : (
              contacts.map((c) => (
                <tr key={c.id} className="hover:bg-zinc-900/50">
                  <td className="px-4 py-3 font-medium text-white">
                    {c.full_name}
                    {c.is_demo && (
                      <span className="ml-2 rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400">
                        Demo
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-zinc-400">{c.email || '—'}</td>
                  <td className="px-4 py-3 text-zinc-300">{c.company || '—'}</td>
                  <td className="px-4 py-3 text-zinc-400">{c.job_title || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {(c.tags || []).map((t) => (
                        <span
                          key={t}
                          className="rounded bg-indigo-500/10 px-2 py-0.5 text-xs text-indigo-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
