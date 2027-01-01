'use client'

import { Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { PROFILE, PROJECTS } from '@/data/projects'

export default function HeroSection({ copiedLabel, onCopyEmail }: { copiedLabel: string | null; onCopyEmail: () => void }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 sm:p-10 shadow-sm">
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <MapPin className="w-3.5 h-3.5" />
              {PROFILE.location}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Hi, I&apos;m {PROFILE.name}.</h1>
            <p className="text-lg sm:text-xl font-semibold text-indigo-600 dark:text-indigo-400">{PROFILE.role}</p>
          </div>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">{PROFILE.bio}</p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors">
              <Mail className="w-4 h-4" />
              <span>{PROFILE.email}</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-semibold transition-colors">
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-sm font-semibold transition-colors">
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <button type="button" onClick={onCopyEmail} className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition-colors">
              {copiedLabel === 'email' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:w-80 shrink-0">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">{PROJECTS.length}</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">Curated Projects</div>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">Web + Mobile</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">Next.js &amp; Expo Go</div>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
            <div className="text-2xl sm:text-3xl font-extrabold">44+</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">Automated API Tests</div>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
            <div className="text-2xl sm:text-3xl font-extrabold">RBAC</div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">JWT &amp; Role Auth</div>
          </div>
        </div>
      </div>
    </section>
  )
}
