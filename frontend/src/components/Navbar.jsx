import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b border-zinc-200 dark:border-zinc-800 bg-[#fdfdfc]/80 dark:bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md">
          <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center rounded-[0.25rem] group-hover:-rotate-3 transition-transform duration-300">
            <BookOpen className="text-zinc-50 dark:text-zinc-900 w-4 h-4" strokeWidth={2.5} />
          </div>
          <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-zinc-50">
            Cards
          </span>
        </Link>
      </div>
    </nav>
  );
}
