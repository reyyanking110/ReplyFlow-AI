'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { formatRelativeTime } from '@/lib/utils';
import type { Conversation, Message, AILanguage, AITone } from '@/types/database';
import {
  Send,
  Bot,
  Search,
  Plus,
  CheckCircle2,
  Lock,
  Loader2,
  Sparkles,
} from 'lucide-react';

export function InboxClient({
  initialConversations,
  organizationId,
  userId,
}: {
  initialConversations: Conversation[];
  organizationId: string;
  userId: string;
}) {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [selectedId, setSelectedId] = useState<string | null>(initialConversations[0]?.id || null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [search, setSearch] = useState('');
  const [replyText, setReplyText] = useState('');
  const [isInternal, setIsInternal] = useState(false);
  const [sending, setSending] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMeta, setAiMeta] = useState<{
    intent?: string;
    sentiment?: string;
    leadQualification?: string;
    nextAction?: string;
    sourcesUsed?: string[];
    isMock?: boolean;
  } | null>(null);
  const [tone, setTone] = useState<AITone>('Professional');
  const [language, setLanguage] = useState<AILanguage>('English');

  const selectedConv = conversations.find((c) => c.id === selectedId) || null;

  useEffect(() => {
    if (!selectedId) return;
    const supabase = createClient();
    supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', selectedId)
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        setMessages((data as Message[]) || []);
      });
  }, [selectedId]);

  async function handleSendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!replyText.trim() || !selectedId) return;
    setSending(true);
    const supabase = createClient();
    const { data } = await supabase
      .from('messages')
      .insert({
        organization_id: organizationId,
        conversation_id: selectedId,
        sender_type: 'agent',
        sender_id: userId,
        content: replyText.trim(),
        is_internal: isInternal,
      })
      .select()
      .single();

    if (data) {
      setMessages((prev) => [...prev, data as Message]);
      setReplyText('');
      await supabase
        .from('conversations')
        .update({ last_message_at: new Date().toISOString(), is_read: true })
        .eq('id', selectedId);
    }
    setSending(false);
  }

  async function handleGenerateAI() {
    if (!selectedId) return;
    setAiLoading(true);
    try {
      const res = await fetch('/api/ai/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: selectedId, tone, language }),
      });
      const data = await res.json();
      if (res.ok) {
        setReplyText(data.reply);
        setAiMeta({
          intent: data.intent,
          sentiment: data.sentiment,
          leadQualification: data.leadQualification,
          nextAction: data.nextAction,
          sourcesUsed: data.sourcesUsed,
          isMock: data.isMock,
        });
      }
    } finally {
      setAiLoading(false);
    }
  }

  async function handleSimulateConversation() {
    const subject = prompt('Simulated customer inquiry subject:', 'Question about pricing & onboarding');
    if (!subject) return;
    const supabase = createClient();
    const { data: conv } = await supabase
      .from('conversations')
      .insert({
        organization_id: organizationId,
        subject,
        status: 'open',
        is_read: false,
        is_demo: true,
      })
      .select()
      .single();

    if (conv) {
      await supabase.from('messages').insert({
        organization_id: organizationId,
        conversation_id: conv.id,
        sender_type: 'customer',
        content: `Hello, I have a question regarding: ${subject}. Can you share more details?`,
      });
      setConversations([conv as Conversation, ...conversations]);
      setSelectedId(conv.id);
    }
  }

  async function toggleStatus() {
    if (!selectedConv) return;
    const nextStatus = selectedConv.status === 'open' ? 'closed' : 'open';
    setConversations((prev) =>
      prev.map((c) => (c.id === selectedConv.id ? { ...c, status: nextStatus } : c))
    );
    const supabase = createClient();
    await supabase.from('conversations').update({ status: nextStatus }).eq('id', selectedConv.id);
  }

  const filtered = conversations.filter((c) =>
    c.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-4 lg:flex-row">
      {/* Left: Conversation List */}
      <div className="flex w-full flex-col rounded-xl border border-zinc-800 bg-[#111114] lg:w-80">
        <div className="flex items-center justify-between border-b border-zinc-800 p-3">
          <h1 className="text-sm font-semibold text-white">Simulated Inbox</h1>
          <button
            onClick={handleSimulateConversation}
            className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-500"
          >
            <Plus className="h-3.5 w-3.5" />
            Simulate
          </button>
        </div>
        <div className="p-2.5 border-b border-zinc-800/60">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="w-full rounded-lg border border-zinc-800 bg-[#09090b] py-1.5 pl-8 pr-3 text-xs text-white placeholder-zinc-500"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/60">
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-xs text-zinc-500">No conversations found.</p>
          ) : (
            filtered.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedId(conv.id)}
                className={`w-full p-3 text-left transition ${
                  selectedId === conv.id ? 'bg-indigo-600/10' : 'hover:bg-zinc-900/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-medium text-white">{conv.subject}</span>
                  <span className="shrink-0 text-[10px] text-zinc-500">
                    {formatRelativeTime(conv.last_message_at)}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-zinc-400">
                  <span className={conv.status === 'open' ? 'text-emerald-400' : 'text-zinc-500'}>
                    {conv.status}
                  </span>
                  {conv.is_demo && <span>· Simulated</span>}
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Right: Thread & AI */}
      <div className="flex flex-1 flex-col rounded-xl border border-zinc-800 bg-[#111114]">
        {selectedConv ? (
          <>
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
              <div>
                <h2 className="text-sm font-semibold text-white">{selectedConv.subject}</h2>
                <p className="text-xs text-zinc-400">
                  Status: <span className="capitalize text-zinc-200">{selectedConv.status}</span>
                </p>
              </div>
              <button
                onClick={toggleStatus}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {selectedConv.status === 'open' ? 'Close Thread' : 'Reopen'}
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm ${
                    m.is_internal
                      ? 'ml-auto border border-amber-500/30 bg-amber-500/10 text-amber-200'
                      : m.sender_type === 'customer'
                      ? 'bg-zinc-800/80 text-zinc-100'
                      : 'ml-auto bg-indigo-600 text-white'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2 text-[10px] opacity-75">
                    <span className="uppercase">{m.is_internal ? 'Internal Note' : m.sender_type}</span>
                    <span>· {formatRelativeTime(m.created_at)}</span>
                  </div>
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
              ))}
            </div>

            {aiMeta && (
              <div className="mx-4 mb-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-indigo-300 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI Insights {aiMeta.isMock ? '(Deterministic Demo Fallback)' : ''}
                  </span>
                  <div className="flex gap-2 text-zinc-300">
                    <span>Intent: <strong>{aiMeta.intent}</strong></span>
                    <span>· Sentiment: <strong>{aiMeta.sentiment}</strong></span>
                    <span>· Lead: <strong>{aiMeta.leadQualification}</strong></span>
                  </div>
                </div>
                {aiMeta.nextAction && (
                  <p className="mt-1 text-zinc-300">Next Action: {aiMeta.nextAction}</p>
                )}
              </div>
            )}

            <form onSubmit={handleSendMessage} className="border-t border-zinc-800 p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value as AITone)}
                    className="rounded border border-zinc-800 bg-[#09090b] px-2 py-1 text-xs text-zinc-300"
                  >
                    <option value="Professional">Professional</option>
                    <option value="Friendly">Friendly</option>
                    <option value="Concise">Concise</option>
                    <option value="Formal">Formal</option>
                  </select>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as AILanguage)}
                    className="rounded border border-zinc-800 bg-[#09090b] px-2 py-1 text-xs text-zinc-300"
                  >
                    <option value="English">English</option>
                    <option value="Urdu">Urdu</option>
                    <option value="Roman Urdu">Roman Urdu</option>
                  </select>
                  <button
                    type="button"
                    onClick={handleGenerateAI}
                    disabled={aiLoading}
                    className="inline-flex items-center gap-1.5 rounded-md bg-zinc-800 px-2.5 py-1 text-xs font-medium text-indigo-300 hover:bg-zinc-700 disabled:opacity-50"
                  >
                    {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Bot className="h-3.5 w-3.5" />}
                    Draft AI Reply
                  </button>
                </div>
                <label className="flex items-center gap-1.5 text-xs text-zinc-400">
                  <input
                    type="checkbox"
                    checked={isInternal}
                    onChange={(e) => setIsInternal(e.target.checked)}
                    className="rounded border-zinc-700"
                  />
                  <Lock className="h-3 w-3" />
                  Internal Note
                </label>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={isInternal ? 'Write an internal team note...' : 'Write a reply...'}
                  className="flex-1 rounded-lg border border-zinc-800 bg-[#09090b] px-3.5 py-2 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending || !replyText.trim()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  Send
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-sm text-zinc-500">
            Select a conversation or click Simulate to start.
          </div>
        )}
      </div>
    </div>
  );
}
