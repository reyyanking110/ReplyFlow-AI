import { createClient } from '@/lib/supabase/server';
import type { Organization, OrgRole, Profile } from '@/types/database';

export interface WorkspaceContext {
  userId: string;
  profile: Profile | null;
  organization: Organization | null;
  role: OrgRole | null;
}

export async function getWorkspaceContext(): Promise<WorkspaceContext | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  const { data: memberships } = await supabase
    .from('organization_members')
    .select('organization_id, role, organizations(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (!memberships || memberships.length === 0) {
    return {
      userId: user.id,
      profile: profile as Profile | null,
      organization: null,
      role: null,
    };
  }

  const preferred =
    memberships.find((m) => m.organization_id === profile?.default_organization_id) ||
    memberships[0];

  const org = Array.isArray(preferred.organizations)
    ? preferred.organizations[0]
    : preferred.organizations;

  return {
    userId: user.id,
    profile: profile as Profile | null,
    organization: (org as Organization) || null,
    role: preferred.role as OrgRole,
  };
}
