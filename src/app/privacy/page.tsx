import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-white">Privacy Policy</h1>
        <p className="mt-4 text-sm text-zinc-400">Last updated: November 2026</p>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-zinc-300">
          <p>ReplyFlow AI respects your privacy. All organization data is strictly isolated using PostgreSQL Row Level Security (RLS).</p>
          <p>We never sell customer data or expose private API keys to client browsers. Knowledge base documents are scoped exclusively to your organization workspace.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
