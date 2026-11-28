import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import { LeadsClient } from '@/components/dashboard/LeadsClient';
import type { Lead } from '@/types/database';

export default async function LeadsPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from('leads')
    .select('*')
    .eq('organization_id', ctx.organization.id)
    .order('created_at', { ascending: false });

  return (
    <LeadsClient
      initialLeads={(data as Lead[]) || []}
      organizationId={ctx.organization.id}
      userId={ctx.userId}
    />
  );
}
