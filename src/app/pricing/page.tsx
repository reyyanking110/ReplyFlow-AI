import Link from 'next/link';
import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    desc: 'For freelancers and small teams getting started.',
    features: ['1 Workspace', 'Up to 3 Team Members', 'Unified Inbox & CRM', 'Deterministic Demo AI'],
    cta: 'Start Free',
    featured: false,
  },
  {
    name: 'Growth',
    price: '$49',
    period: '/month',
    desc: 'For growing businesses automating support & sales.',
    features: [
      'Unlimited Leads & Contacts',
      'Up to 15 Team Members',
      'RAG Knowledge Base (PDF/TXT)',
      'Rule-Based Automations',
      'Multilingual AI (EN / UR / Roman UR)',
    ],
    cta: 'Get Started',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For organizations requiring dedicated scale and SLA.',
    features: [
      'Unlimited Workspaces',
      'Custom LLM Provider Adapter',
      'Audit Logs & Advanced Security',
      'Dedicated Support',
    ],
    cta: 'Contact Sales',
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-4 text-zinc-400">
            Start free and scale as your customer conversations grow.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-xl border p-8 ${
                plan.featured
                  ? 'border-indigo-500/60 bg-[#111114]'
                  : 'border-zinc-800 bg-[#111114]/60'
              }`}
            >
              <div>
                <h2 className="text-lg font-semibold text-white">{plan.name}</h2>
                <p className="mt-2 text-sm text-zinc-400">{plan.desc}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold text-white">{plan.price}</span>
                  <span className="text-sm text-zinc-400">{plan.period}</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-zinc-300">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-indigo-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/auth/signup"
                className={`mt-8 block rounded-lg px-4 py-2.5 text-center text-sm font-medium transition ${
                  plan.featured
                    ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                    : 'border border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
