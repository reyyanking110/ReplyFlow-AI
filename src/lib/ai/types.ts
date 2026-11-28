import type { AILanguage, AITone } from '@/types/database';

export interface AIGenerateReplyInput {
  conversationSubject: string;
  messages: { sender_type: string; content: string }[];
  knowledgeContext: { title: string; content: string }[];
  tone: AITone;
  language: AILanguage;
  businessName?: string;
}

export interface AIGenerateReplyOutput {
  reply: string;
  intent: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  leadQualification: 'Hot' | 'Warm' | 'Cold';
  nextAction: string;
  summary: string;
  sourcesUsed: string[];
  isMock: boolean;
  provider: string;
  model: string;
}

export interface AIProvider {
  name: string;
  generateReply(input: AIGenerateReplyInput): Promise<AIGenerateReplyOutput>;
}
