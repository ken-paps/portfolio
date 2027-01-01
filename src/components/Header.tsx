'use client'

import { Mail, Moon, Sun } from 'lucide-react'
import { PROFILE } from '@/data/projects'

export default function Header({ dark, onToggleTheme }: { dark: boolean; onToggleTheme: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center text-sm font-extrabold shadow-sm">{PROFILE.monogram}</span>
          <span className="text-base sm:text-lg">{PROFILE.name}</span>
          <span className="hidden sm:inline text-xs font-mono text-slate-500 dark:text-slate-400">@{PROFILE.handle}</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#featured" className="hover:text-indigo-500 transition-colors">
            Featured
          </a>
          <a href="#projects" className="hover:text-indigo-500 transition-colors">
            Projects
          </a>
          <a href="#stack" className="hover:text-indigo-500 transition-colors">
            Stack
          </a>
          <a href="#contact" className="hover:text-indigo-500 transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleTheme} aria-label="Toggle theme" className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold transition-colors">
            <Mail className="w-4 h-4" />
            <span>Hire Me</span>
          </a>
        </div>
      </div>
    </header>
  )
}
