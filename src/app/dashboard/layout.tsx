import { redirect } from 'next/navigation';
import { getWorkspaceContext } from '@/lib/workspace';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { OnboardingFlow } from '@/components/dashboard/OnboardingFlow';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const ctx = await getWorkspaceContext();

  if (!ctx) {
    redirect('/auth/login');
  }

  if (!ctx.organization) {
    return <OnboardingFlow />;
  }

  return (
    <DashboardShell
      orgName={ctx.organization.name}
      userEmail={ctx.profile?.email || ''}
      role={ctx.role || 'agent'}
    >
      {children}
    </DashboardShell>
  );
}
