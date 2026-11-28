import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ReplyFlow AI — Turn Every Conversation Into an Opportunity',
  description:
    'AI-powered Customer Support and Sales Automation SaaS for growing businesses. Manage conversations, organize leads, and automate workflows.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#09090b] text-zinc-100 font-sans">
        {children}
      </body>
    </html>
  );
}
