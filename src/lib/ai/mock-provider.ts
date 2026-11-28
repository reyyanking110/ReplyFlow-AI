import type { AIGenerateReplyInput, AIGenerateReplyOutput, AIProvider } from './types';

export class MockAIProvider implements AIProvider {
  name = 'mock';

  async generateReply(input: AIGenerateReplyInput): Promise<AIGenerateReplyOutput> {
    const lastCustomerMsg =
      [...input.messages].reverse().find((m) => m.sender_type === 'customer')?.content ||
      input.conversationSubject;

    const lower = lastCustomerMsg.toLowerCase();

    // Deterministic intent & sentiment classification
    let intent = 'General Inquiry';
    let leadQualification: 'Hot' | 'Warm' | 'Cold' = 'Warm';
    let nextAction = 'Send follow-up with relevant product details';

    if (lower.includes('price') || lower.includes('cost') || lower.includes('plan') || lower.includes('quote')) {
      intent = 'Pricing & Plans';
      leadQualification = 'Hot';
      nextAction = 'Share pricing breakdown and schedule a discovery call';
    } else if (lower.includes('refund') || lower.includes('cancel') || lower.includes('issue') || lower.includes('broken')) {
      intent = 'Support & Resolution';
      leadQualification = 'Cold';
      nextAction = 'Escalate to support specialist and verify account details';
    } else if (lower.includes('demo') || lower.includes('trial') || lower.includes('enterprise')) {
      intent = 'Demo Request';
      leadQualification = 'Hot';
      nextAction = 'Book a 15-minute product walkthrough';
    }

    let sentiment: 'Positive' | 'Neutral' | 'Negative' = 'Neutral';
    if (lower.includes('love') || lower.includes('great') || lower.includes('thanks') || lower.includes('interested')) {
      sentiment = 'Positive';
    } else if (lower.includes('issue') || lower.includes('broken') || lower.includes('angry') || lower.includes('bad')) {
      sentiment = 'Negative';
    }

    const sourcesUsed = input.knowledgeContext.map((k) => k.title);
    const kbSnippet =
      input.knowledgeContext.length > 0
        ? `Based on our verified documentation (${sourcesUsed.join(', ')}): ${input.knowledgeContext[0].content.slice(0, 180)}...`
        : 'Note: No specific knowledge base document matched this query. I will not invent policies or pricing.';

    let reply = '';
    if (input.language === 'Urdu') {
      reply = `السلام علیکم! آپ کے پیغام کا شکریہ۔ ${
        input.knowledgeContext.length > 0
          ? `ہماری معلومات (${sourcesUsed[0]}) کے مطابق: ${input.knowledgeContext[0].content.slice(0, 120)}`
          : 'ہماری ٹیم آپ کی درخواست کا جائزہ لے رہی ہے اور جلد آپ سے رابطہ کرے گی۔'
      }`;
    } else if (input.language === 'Roman Urdu') {
      reply = `Assalam-o-Alaikum! Aap ke message ka shukriya. ${
        input.knowledgeContext.length > 0
          ? `Hamari verified info (${sourcesUsed[0]}) ke mutabiq: ${input.knowledgeContext[0].content.slice(0, 120)}`
          : 'Hamari team aap ki request check kar rahi hai aur jald aap se rabta karegi.'
      }`;
    } else {
      const greeting =
        input.tone === 'Friendly'
          ? 'Hi there! Thanks so much for reaching out.'
          : input.tone === 'Concise'
          ? 'Thanks for contacting us.'
          : input.tone === 'Formal'
          ? 'Dear Customer, thank you for your inquiry.'
          : 'Hello, thank you for reaching out to us.';

      reply = `${greeting} Regarding "${input.conversationSubject}": ${kbSnippet}`;
    }

    return {
      reply,
      intent,
      sentiment,
      leadQualification,
      nextAction,
      summary: `Customer inquired about "${input.conversationSubject}". Intent detected: ${intent}.`,
      sourcesUsed,
      isMock: true,
      provider: 'mock',
      model: 'deterministic-demo-v1',
    };
  }
}
