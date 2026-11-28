import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import { InboxClient } from '@/components/dashboard/InboxClient';
import type { Conversation } from '@/types/database';

export default async function InboxPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from('conversations')
    .select('*')
    .eq('organization_id', ctx.organization.id)
    .order('last_message_at', { ascending: false });

  return (
    <InboxClient
      initialConversations={(data as Conversation[]) || []}
      organizationId={ctx.organization.id}
      userId={ctx.userId}
    />
  );
}
