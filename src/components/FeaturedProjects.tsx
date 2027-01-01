'use client'

import { useMemo } from 'react'
import { Sparkles } from 'lucide-react'
import { PROJECTS, type Project } from '@/data/projects'
import ProjectCard from './ProjectCard'

export default function FeaturedProjects({ onSelectProject }: { onSelectProject: (project: Project) => void }) {
  const featuredProjects = useMemo(() => PROJECTS.filter((p) => p.featured), [])

  return (
    <section id="featured" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Sparkles className="w-3.5 h-3.5" />
            Flagship Builds
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-1">Featured Projects (Top {featuredProjects.length})</h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">End-to-end systems showcasing full-stack web, mobile, and tested REST APIs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={() => onSelectProject(project)} />
        ))}
      </div>
    </section>
  )
}
