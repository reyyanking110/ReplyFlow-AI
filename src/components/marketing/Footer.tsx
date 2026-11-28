import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090b]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-white">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <span className="font-semibold text-white">ReplyFlow AI</span>
            </Link>
            <p className="mt-3 text-sm text-zinc-400">
              Turn Every Conversation Into an Opportunity.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li><Link href="/features" className="hover:text-white">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/auth/signup" className="hover:text-white">Get Started</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500">
          © 2026 ReplyFlow AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
