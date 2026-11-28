import { MockAIProvider } from './mock-provider';
import type { AIGenerateReplyInput, AIGenerateReplyOutput, AIProvider } from './types';

export class OpenAIProvider implements AIProvider {
  name = 'openai';
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateReply(input: AIGenerateReplyInput): Promise<AIGenerateReplyOutput> {
    if (!this.apiKey) {
      return new MockAIProvider().generateReply(input);
    }

    const kbText =
      input.knowledgeContext.length > 0
        ? input.knowledgeContext.map((k) => `[${k.title}]: ${k.content}`).join('\n\n')
        : 'No verified knowledge base documents available.';

    const systemPrompt = `You are ReplyFlow AI, an enterprise customer support and sales assistant for ${
      input.businessName || 'this business'
    }.
Respond in ${input.language} with a ${input.tone} tone.
CRITICAL: Only state facts, prices, or policies present in the Verified Knowledge Base below. If the answer is not in the knowledge base, state that clearly and offer to connect with a human agent.
Return valid JSON with keys: reply, intent, sentiment (Positive|Neutral|Negative), leadQualification (Hot|Warm|Cold), nextAction, summary.

Verified Knowledge Base:
${kbText}`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...input.messages.map((m) => ({
        role: m.sender_type === 'customer' ? 'user' : 'assistant',
        content: m.content,
      })),
    ];

    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages,
          response_format: { type: 'json_object' },
          temperature: 0.3,
        }),
      });

      if (!res.ok) {
        throw new Error(`OpenAI API error: ${res.status}`);
      }

      const data = await res.json();
      const parsed = JSON.parse(data.choices[0].message.content);

      return {
        reply: parsed.reply || 'Thank you for your message.',
        intent: parsed.intent || 'General Inquiry',
        sentiment: parsed.sentiment || 'Neutral',
        leadQualification: parsed.leadQualification || 'Warm',
        nextAction: parsed.nextAction || 'Follow up with customer',
        summary: parsed.summary || input.conversationSubject,
        sourcesUsed: input.knowledgeContext.map((k) => k.title),
        isMock: false,
        provider: 'openai',
        model: 'gpt-4o-mini',
      };
    } catch {
      // Safe fallback to deterministic mock provider
      return new MockAIProvider().generateReply(input);
    }
  }
}
