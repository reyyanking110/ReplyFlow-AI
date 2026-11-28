import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import { KnowledgeClient } from '@/components/dashboard/KnowledgeClient';
import type { KnowledgeDocument } from '@/types/database';

export default async function KnowledgePage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from('knowledge_documents')
    .select('*')
    .eq('organization_id', ctx.organization.id)
    .order('created_at', { ascending: false });

  return <KnowledgeClient initialDocs={(data as KnowledgeDocument[]) || []} />;
}
