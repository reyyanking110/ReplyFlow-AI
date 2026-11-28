import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { getWorkspaceContext } from '@/lib/workspace';
import { getAIProvider } from '@/lib/ai';
import { retrieveRelevantDocs } from '@/lib/ai/rag';
import type { AILanguage, AITone } from '@/types/database';

const ReplyRequestSchema = z.object({
  conversationId: z.string().uuid(),
  tone: z.enum(['Professional', 'Friendly', 'Concise', 'Formal']).optional(),
  language: z.enum(['English', 'Urdu', 'Roman Urdu']).optional(),
});

export async function POST(request: Request) {
  try {
    const ctx = await getWorkspaceContext();
    if (!ctx || !ctx.organization) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const parsed = ReplyRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const supabase = await createClient();
    const { conversationId } = parsed.data;

    const { data: conv } = await supabase
      .from('conversations')
      .select('*')
      .eq('id', conversationId)
      .eq('organization_id', ctx.organization.id)
      .single();

    if (!conv) {
      return NextResponse.json({ error: 'Conversation not found' }, { status: 404 });
    }

    const { data: messages } = await supabase
      .from('messages')
      .select('sender_type, content')
      .eq('conversation_id', conversationId)
      .eq('is_internal', false)
      .order('created_at', { ascending: true });

    const { data: docs } = await supabase
      .from('knowledge_documents')
      .select('title, content')
      .eq('organization_id', ctx.organization.id)
      .eq('status', 'ready');

    const lastCustomerMsg =
      [...(messages || [])].reverse().find((m) => m.sender_type === 'customer')?.content ||
      conv.subject;

    const relevantDocs = retrieveRelevantDocs(lastCustomerMsg, docs || [], 3);

    const provider = getAIProvider(ctx.organization.ai_provider);
    const result = await provider.generateReply({
      conversationSubject: conv.subject,
      messages: messages || [],
      knowledgeContext: relevantDocs,
      tone: (parsed.data.tone || ctx.organization.ai_tone || 'Professional') as AITone,
      language: (parsed.data.language || ctx.organization.preferred_language || 'English') as AILanguage,
      businessName: ctx.organization.name,
    });

    // Update conversation metadata & log AI usage
    await supabase
      .from('conversations')
      .update({
        summary: result.summary,
        intent: result.intent,
        sentiment: result.sentiment,
      })
      .eq('id', conversationId);

    await supabase.from('ai_usage').insert({
      organization_id: ctx.organization.id,
      user_id: ctx.userId,
      provider: result.provider,
      model: result.model,
      operation: 'generate_reply',
      tokens_used: Math.ceil(result.reply.length / 4),
      is_mock: result.isMock,
    });

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'AI generation failed' },
      { status: 500 }
    );
  }
}
