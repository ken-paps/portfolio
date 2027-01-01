'use client'

import { ArrowUpRight } from 'lucide-react'
import { type Project } from '@/data/projects'

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm hover:border-indigo-400 dark:hover:border-indigo-700 transition-all hover:-translate-y-0.5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">{project.category}</span>
          {project.featured && <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">★ Featured</span>}
        </div>
        <div>
          <h3 className="text-lg font-bold leading-snug">{project.title}</h3>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">{project.repoName}</p>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">{project.description}</p>
      </div>

      <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2 pt-1">
          <button type="button" onClick={onOpen} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            Project Details
          </button>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-500">
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  )
}
