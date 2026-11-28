import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-white">Terms of Service</h1>
        <p className="mt-4 text-sm text-zinc-400">Last updated: November 2026</p>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-zinc-300">
          <p>By using ReplyFlow AI, you agree to use the platform in compliance with applicable laws and maintain the security of your workspace credentials.</p>
          <p>AI-generated suggestions are provided as assistance; workspace owners are responsible for reviewing external communications.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
