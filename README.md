# ReplyFlow AI

**Turn Every Conversation Into an Opportunity.**

ReplyFlow AI is a multi-tenant AI-powered Customer Support and Sales Automation SaaS built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase PostgreSQL.

## Features

- **Multi-Tenant Workspaces & RLS**: Strict organization-level isolation using PostgreSQL Row Level Security (`public.is_org_member`).
- **Unified Simulated Inbox**: Shared conversation inbox with internal team notes, status tracking, and simulated customer threads.
- **CRM & Interactive Kanban**: Manage leads across `New`, `Contacted`, `Qualified`, `Proposal`, `Converted`, and `Lost` stages with CSV export.
- **Provider-Independent AI Engine**: Supports OpenAI (`gpt-4o-mini`) with automatic deterministic demo fallback (`MockAIProvider`) when no API key is configured. Supports English, Urdu, and Roman Urdu.
- **Knowledge Base & RAG**: Upload TXT/PDF/FAQ/Policy documents, chunk text, and ground AI responses in verified business knowledge.
- **Rule-Based Automations**: Trigger notifications, labels, and lead status updates with idempotent execution logging.
- **Live Analytics**: Real-time conversion rates, pipeline value, and AI usage derived from database records.

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Next.js Route Handlers, Server Components, Zod Validation
- **Database & Auth**: Supabase PostgreSQL, Supabase Auth, `pgvector`
- **Testing**: Vitest

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
AI_PROVIDER=mock
OPENAI_API_KEY=
```

## Local Development & Testing

```bash
npm install
npx vitest run
npm run build
npm run dev
```
