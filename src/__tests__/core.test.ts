import { describe, it, expect } from 'vitest';
import { MockAIProvider } from '@/lib/ai/mock-provider';
import { splitTextIntoChunks, retrieveRelevantDocs } from '@/lib/ai/rag';
import { formatCurrency, slugify } from '@/lib/utils';

describe('ReplyFlow AI Core', () => {
  it('generates deterministic mock AI reply with RAG context', async () => {
    const provider = new MockAIProvider();
    const res = await provider.generateReply({
      conversationSubject: 'Pricing inquiry',
      messages: [{ sender_type: 'customer', content: 'What is the price of Growth plan?' }],
      knowledgeContext: [{ title: 'Pricing FAQ', content: 'Growth plan is $49/month.' }],
      tone: 'Professional',
      language: 'English',
    });

    expect(res.isMock).toBe(true);
    expect(res.intent).toBe('Pricing & Plans');
    expect(res.leadQualification).toBe('Hot');
    expect(res.sourcesUsed).toContain('Pricing FAQ');
  });

  it('supports Urdu and Roman Urdu responses in MockAIProvider', async () => {
    const provider = new MockAIProvider();
    const res = await provider.generateReply({
      conversationSubject: 'Support',
      messages: [{ sender_type: 'customer', content: 'Help needed' }],
      knowledgeContext: [],
      tone: 'Friendly',
      language: 'Roman Urdu',
    });

    expect(res.reply).toContain('Assalam-o-Alaikum');
  });

  it('splits text into chunks and retrieves relevant docs', () => {
    const text = 'A'.repeat(1200);
    const chunks = splitTextIntoChunks(text, 600, 50);
    expect(chunks.length).toBeGreaterThan(1);

    const docs = [
      { title: 'Refund Policy', content: 'Refunds are available within 14 days.' },
      { title: 'Shipping', content: 'Orders ship in 2 business days.' },
    ];
    const matched = retrieveRelevantDocs('refund days', docs);
    expect(matched[0].title).toBe('Refund Policy');
  });

  it('formats currency and slugs properly', () => {
    expect(formatCurrency(4500)).toBe('$4,500');
    expect(slugify('Acme Corp!')).toBe('acme-corp');
  });
});
