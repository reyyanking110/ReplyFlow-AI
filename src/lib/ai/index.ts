import { MockAIProvider } from './mock-provider';
import { OpenAIProvider } from './openai-provider';
import type { AIProvider } from './types';

export function getAIProvider(preferredProvider?: string): AIProvider {
  const apiKey = process.env.OPENAI_API_KEY;
  if ((preferredProvider === 'openai' || process.env.AI_PROVIDER === 'openai') && apiKey) {
    return new OpenAIProvider(apiKey);
  }
  return new MockAIProvider();
}

export * from './types';
export * from './mock-provider';
export * from './openai-provider';
