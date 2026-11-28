import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';
import { Bot, Inbox, Kanban, BookOpen, Zap, BarChart3 } from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    { icon: Inbox, title: 'Unified Shared Inbox', desc: 'Centralize customer conversations, internal team notes, labels, and status tracking.' },
    { icon: Kanban, title: 'Interactive Lead Kanban', desc: 'Move leads across New, Contacted, Qualified, Proposal, Converted, and Lost stages.' },
    { icon: Bot, title: 'Provider-Independent AI', desc: 'Supports OpenAI and deterministic demo fallback with tone & language controls.' },
    { icon: BookOpen, title: 'RAG Knowledge Base', desc: 'Upload PDFs, TXT files, FAQs, and policies to ground AI responses in verified facts.' },
    { icon: Zap, title: 'Automation Workflows', desc: 'Rule-based triggers and actions with idempotency and full execution history.' },
    { icon: BarChart3, title: 'Live Database Analytics', desc: 'Track conversion rates, pipeline value, and AI usage from real workspace records.' },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Product Features</h1>
        <p className="mt-4 max-w-2xl text-zinc-400">
          Every module in ReplyFlow AI is engineered for multi-tenant reliability, speed, and clarity.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-zinc-800 bg-[#111114] p-6">
              <f.icon className="h-6 w-6 text-indigo-400" />
              <h2 className="mt-4 text-lg font-semibold text-white">{f.title}</h2>
              <p className="mt-2 text-sm text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
