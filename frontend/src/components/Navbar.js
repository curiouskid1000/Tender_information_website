'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, ArrowUpRight, Layers } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/dashboard');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-slate-950 shadow-lg shadow-indigo-500/25 transition-transform group-hover:scale-105">
            <Layers className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Pulse<span className="text-indigo-400">Grid</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <Link href="/#features" className="hover:text-white transition-colors">
            Features
          </Link>
          <Link href="/#architecture" className="hover:text-white transition-colors">
            Architecture
          </Link>
          <Link href="/#pricing" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link
            href="/dashboard"
            className={`transition-colors ${
              isDashboard ? 'text-indigo-400 font-semibold' : 'hover:text-white'
            }`}
          >
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {!isDashboard ? (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 hover:bg-indigo-400 transition-all"
            >
              Open Dashboard
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800 transition-all"
            >
              <Activity className="h-4 w-4 text-emerald-400" />
              Landing Page
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
