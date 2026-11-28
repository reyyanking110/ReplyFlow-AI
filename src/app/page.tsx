import Link from 'next/link';
import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';
import {
  ArrowRight,
  Bot,
  Inbox,
  Kanban,
  BookOpen,
  Zap,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 px-4 pt-20 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-medium text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            AI-Powered Customer Support &amp; Sales Automation
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Turn Every Conversation Into an Opportunity.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            ReplyFlow AI unifies your customer inbox, CRM pipeline, business knowledge base, and rule-based automations into one multi-tenant workspace built for growing teams.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/auth/signup"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-500 sm:w-auto"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/features"
              className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/50 px-6 py-3 text-sm font-medium text-zinc-200 transition hover:bg-zinc-900 sm:w-auto"
            >
              Explore Features
            </Link>
          </div>

          {/* Product Preview Card */}
          <div className="mt-16 rounded-xl border border-zinc-800 bg-[#111114] p-2 shadow-2xl">
            <div className="rounded-lg border border-zinc-800/80 bg-[#09090b] p-6 text-left">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-zinc-700" />
                  <div className="h-3 w-3 rounded-full bg-zinc-700" />
                  <div className="h-3 w-3 rounded-full bg-zinc-700" />
                  <span className="ml-2 text-xs font-mono text-zinc-500">app.replyflow.ai/dashboard</span>
                </div>
                <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-400">
                  Multi-Tenant Workspace
                </span>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
                {[
                  { label: 'Open Conversations', value: '24', sub: 'Real-time inbox' },
                  { label: 'Qualified Leads', value: '18', sub: 'Kanban pipeline' },
                  { label: 'AI Drafts Ready', value: '96%', sub: 'RAG-grounded' },
                  { label: 'Conversion Rate', value: '31.4%', sub: 'Live analytics' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg border border-zinc-800/80 bg-[#111114] p-4">
                    <p className="text-xs text-zinc-400">{stat.label}</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-1 text-xs text-zinc-500">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Everything your support and sales teams need in one place.
          </h2>
          <p className="mt-3 text-zinc-400">
            Designed with strict organization isolation, verifiable AI responses, and zero-bloat workflows.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Inbox,
              title: 'Unified Customer Inbox',
              desc: 'Manage conversations, internal notes, labels, and team assignments in a fast shared inbox.',
            },
            {
              icon: Kanban,
              title: 'CRM & Lead Kanban',
              desc: 'Track leads from New to Converted with interactive Kanban boards, CSV import/export, and notes.',
            },
            {
              icon: Bot,
              title: 'Multilingual AI Engine',
              desc: 'Generate replies in English, Urdu, or Roman Urdu with configurable tones and automatic demo fallback.',
            },
            {
              icon: BookOpen,
              title: 'Knowledge Base & RAG',
              desc: 'Upload PDFs, TXT files, FAQs, and policies so AI answers strictly from verified business knowledge.',
            },
            {
              icon: Zap,
              title: 'Rule-Based Automations',
              desc: 'Trigger lead assignments, labels, and notifications automatically with idempotent execution logs.',
            },
            {
              icon: BarChart3,
              title: 'Real-Time Analytics',
              desc: 'Measure conversion rates, response times, and AI usage directly from live database records.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-zinc-800/80 bg-[#111114] p-6 transition hover:border-zinc-700"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Security & Trust */}
      <section className="border-t border-zinc-800/80 bg-[#111114]/40 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-400">
              <ShieldCheck className="h-4 w-4" />
              Enterprise-Grade Isolation
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Built on PostgreSQL Row Level Security
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Every organization workspace is strictly isolated at the database layer. API keys stay on the server, and AI responses never fabricate business policies.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-zinc-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-400" />
                Role-based access control (Owner, Admin, Agent)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-400" />
                Server-side Zod validation &amp; audit logging
              </li>
            </ul>
          </div>
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            Create Your Workspace
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
