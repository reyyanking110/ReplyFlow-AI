import Link from 'next/link';
import { Bot, Building2, Shield } from 'lucide-react';

export default function SettingsPage() {
  const sections = [
    {
      href: '/dashboard/settings/ai',
      title: 'AI Provider & Tone',
      desc: 'Configure AI provider, default response tone, and supported languages.',
      icon: Bot,
    },
    {
      href: '/dashboard/settings/business',
      title: 'Business Profile',
      desc: 'Manage your organization name, category, and description.',
      icon: Building2,
    },
    {
      href: '/dashboard/settings/security',
      title: 'Security & Isolation',
      desc: 'Review Row Level Security, session status, and password settings.',
      icon: Shield,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Workspace Settings</h1>
        <p className="text-sm text-zinc-400">Manage your account and organization preferences</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-xl border border-zinc-800 bg-[#111114] p-5 transition hover:border-zinc-700"
          >
            <s.icon className="h-5 w-5 text-indigo-400" />
            <h2 className="mt-3 text-sm font-semibold text-white">{s.title}</h2>
            <p className="mt-1 text-xs text-zinc-400">{s.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
