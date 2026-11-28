export type OrgRole = 'owner' | 'admin' | 'agent';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'converted' | 'lost';
export type LeadPriority = 'low' | 'medium' | 'high' | 'urgent';

export type ConversationStatus = 'open' | 'closed';
export type MessageSenderType = 'customer' | 'agent' | 'ai' | 'system';

export type KnowledgeDocType = 'pdf' | 'txt' | 'faq' | 'policy';
export type KnowledgeDocStatus = 'pending' | 'processing' | 'ready' | 'error';

export type AutomationTriggerType =
  | 'new_lead'
  | 'new_conversation'
  | 'conversation_status_changed'
  | 'lead_status_changed'
  | 'follow_up_due';

export type AutomationActionType =
  | 'assign_lead'
  | 'add_label'
  | 'create_reminder'
  | 'generate_ai_suggestion'
  | 'create_notification'
  | 'update_lead_status';

export type AITone = 'Professional' | 'Friendly' | 'Concise' | 'Formal';
export type AILanguage = 'English' | 'Urdu' | 'Roman Urdu';

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  default_organization_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  category: string | null;
  description: string | null;
  preferred_language: string;
  onboarding_completed: boolean;
  ai_tone: string;
  ai_provider: string;
  created_at: string;
  updated_at: string;
}

export interface OrganizationMember {
  id: string;
  organization_id: string;
  user_id: string;
  role: OrgRole;
  created_at: string;
  profile?: Profile;
}

export interface Lead {
  id: string;
  organization_id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: LeadStatus;
  priority: LeadPriority;
  source: string | null;
  owner_id: string | null;
  estimated_value: number;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  organization_id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  job_title: string | null;
  tags: string[];
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  organization_id: string;
  contact_id: string | null;
  lead_id: string | null;
  subject: string;
  status: ConversationStatus;
  is_read: boolean;
  assigned_to: string | null;
  labels: string[];
  summary: string | null;
  sentiment: string | null;
  intent: string | null;
  is_demo: boolean;
  last_message_at: string;
  created_at: string;
  updated_at: string;
  contact?: Contact | null;
}

export interface Message {
  id: string;
  organization_id: string;
  conversation_id: string;
  sender_type: MessageSenderType;
  sender_id: string | null;
  content: string;
  is_internal: boolean;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface KnowledgeDocument {
  id: string;
  organization_id: string;
  title: string;
  doc_type: KnowledgeDocType;
  content: string;
  file_url: string | null;
  file_size: number | null;
  status: KnowledgeDocStatus;
  error_message: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Automation {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  trigger_type: AutomationTriggerType;
  condition_json: Record<string, unknown>;
  action_type: AutomationActionType;
  action_config: Record<string, unknown>;
  is_active: boolean;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface AutomationRun {
  id: string;
  organization_id: string;
  automation_id: string;
  trigger_entity_id: string | null;
  status: 'success' | 'failed' | 'skipped';
  result_message: string | null;
  idempotency_key: string | null;
  executed_at: string;
}
