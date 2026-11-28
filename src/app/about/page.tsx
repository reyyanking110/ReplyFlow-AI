import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">About ReplyFlow AI</h1>
        <p className="mt-6 leading-relaxed text-zinc-300">
          ReplyFlow AI was built to help small and medium-sized businesses turn every customer conversation into a measurable opportunity—without enterprise complexity.
        </p>
        <p className="mt-4 leading-relaxed text-zinc-400">
          By combining a unified inbox, a structured CRM pipeline, a verified knowledge base, and rule-based automations in a single multi-tenant platform, teams can respond faster, qualify leads accurately, and never lose context.
        </p>
      </main>
      <Footer />
    </div>
  );
}
