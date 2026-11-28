import { getWorkspaceContext } from '@/lib/workspace';

export default async function AISettingsPage() {
  const ctx = await getWorkspaceContext();
  if (!ctx?.organization) return null;

  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">AI Provider Configuration</h1>
        <p className="text-sm text-zinc-400">
          API keys are stored exclusively on the server and never exposed to the browser.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-[#111114] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white">Active AI Mode</p>
            <p className="text-xs text-zinc-400">
              {hasOpenAI
                ? 'OpenAI API key detected on server.'
                : 'No external LLM API key configured — deterministic Demo Fallback is active.'}
            </p>
          </div>
          <span
            className={`rounded px-2.5 py-1 text-xs font-medium ${
              hasOpenAI ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-300'
            }`}
          >
            {hasOpenAI ? 'OpenAI Connected' : 'Demo Fallback'}
          </span>
        </div>

        <div className="border-t border-zinc-800 pt-4 text-xs text-zinc-300 space-y-2">
          <p>
            <strong>Default Tone:</strong> {ctx.organization.ai_tone}
          </p>
          <p>
            <strong>Preferred Language:</strong> {ctx.organization.preferred_language}
          </p>
          <p className="text-zinc-500">
            To enable live LLM responses, set <code>OPENAI_API_KEY</code> and <code>AI_PROVIDER=openai</code> in your server environment variables.
          </p>
        </div>
      </div>
    </div>
  );
}
