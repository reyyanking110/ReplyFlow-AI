import type { SupabaseClient } from '@supabase/supabase-js';
import type { Automation, AutomationTriggerType } from '@/types/database';

export async function runAutomationsForTrigger(
  supabase: SupabaseClient,
  organizationId: string,
  triggerType: AutomationTriggerType,
  entityId: string,
  payload: Record<string, unknown>
) {
  const { data: automations } = await supabase
    .from('automations')
    .select('*')
    .eq('organization_id', organizationId)
    .eq('trigger_type', triggerType)
    .eq('is_active', true);

  if (!automations || automations.length === 0) return [];

  const results = [];

  for (const auto of automations as Automation[]) {
    const idempotencyKey = `${auto.id}:${entityId}:${triggerType}`;
    const { data: existingRun } = await supabase
      .from('automation_runs')
      .select('id')
      .eq('idempotency_key', idempotencyKey)
      .maybeSingle();

    if (existingRun) {
      results.push({ automationId: auto.id, status: 'skipped', reason: 'Already executed' });
      continue;
    }

    try {
      let resultMessage = `Executed ${auto.action_type}`;

      if (auto.action_type === 'create_notification') {
        await supabase.from('notifications').insert({
          organization_id: organizationId,
          title: `Automation: ${auto.name}`,
          message: String(auto.action_config?.message || `Triggered by ${triggerType} on ${entityId}`),
          type: 'automation',
        });
      } else if (auto.action_type === 'add_label' && triggerType === 'new_conversation') {
        const label = String(auto.action_config?.label || 'Automated');
        const currentLabels = Array.isArray(payload.labels) ? (payload.labels as string[]) : [];
        if (!currentLabels.includes(label)) {
          await supabase
            .from('conversations')
            .update({ labels: [...currentLabels, label] })
            .eq('id', entityId);
        }
        resultMessage = `Added label "${label}"`;
      } else if (auto.action_type === 'update_lead_status' && triggerType === 'new_lead') {
        const nextStatus = String(auto.action_config?.status || 'contacted');
        await supabase.from('leads').update({ status: nextStatus }).eq('id', entityId);
        resultMessage = `Updated lead status to ${nextStatus}`;
      }

      await supabase.from('automation_runs').insert({
        organization_id: organizationId,
        automation_id: auto.id,
        trigger_entity_id: entityId,
        status: 'success',
        result_message: resultMessage,
        idempotency_key: idempotencyKey,
      });

      results.push({ automationId: auto.id, status: 'success', resultMessage });
    } catch (err) {
      await supabase.from('automation_runs').insert({
        organization_id: organizationId,
        automation_id: auto.id,
        trigger_entity_id: entityId,
        status: 'failed',
        result_message: err instanceof Error ? err.message : 'Unknown error',
        idempotency_key: idempotencyKey,
      });
      results.push({ automationId: auto.id, status: 'failed' });
    }
  }

  return results;
}
