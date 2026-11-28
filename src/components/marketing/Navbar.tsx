'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">ReplyFlow AI</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/features" className="text-sm text-zinc-400 transition hover:text-white">
            Features
          </Link>
          <Link href="/pricing" className="text-sm text-zinc-400 transition hover:text-white">
            Pricing
          </Link>
          <Link href="/about" className="text-sm text-zinc-400 transition hover:text-white">
            About
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/auth/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
          >
            Sign in
          </Link>
          <Link
            href="/auth/signup"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
          >
            Start free
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-zinc-800 bg-[#09090b] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link href="/features" onClick={() => setOpen(false)} className="text-sm text-zinc-300 py-1.5">
              Features
            </Link>
            <Link href="/pricing" onClick={() => setOpen(false)} className="text-sm text-zinc-300 py-1.5">
              Pricing
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className="text-sm text-zinc-300 py-1.5">
              About
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-zinc-800 pt-3">
              <Link
                href="/auth/login"
                className="rounded-lg border border-zinc-800 px-4 py-2 text-center text-sm font-medium text-zinc-200"
              >
                Sign in
              </Link>
              <Link
                href="/auth/signup"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white"
              >
                Start free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
