'use client'

import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { PROJECTS, type Project, type ProjectCategory } from '@/data/projects'
import ProjectCard from './ProjectCard'

const CATEGORIES: ('All' | ProjectCategory)[] = ['All', 'Full-Stack Web', 'Mobile', 'Backend & APIs', 'E-Commerce']

const FILTER_TECHS = ['TypeScript', 'Next.js', 'React', 'Vue.js', 'React Native', 'Python', 'Go', 'Express', 'Laravel', 'PHP', 'Prisma', 'MySQL', 'Tailwind CSS', 'JWT']

const PROJECTS_PER_PAGE = 6

export default function ProjectsSection({ onSelectProject }: { onSelectProject: (project: Project) => void }) {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All')
  const [techFilter, setTechFilter] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase()
    return PROJECTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (techFilter && !p.tech.includes(techFilter)) return false
      if (q) {
        const hay = `${p.repoName} ${p.title} ${p.description} ${p.tech.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [category, techFilter, search])

  useEffect(() => {
    setPage(1)
  }, [category, techFilter, search])

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE))
  const paginatedProjects = useMemo(() => {
    const start = (page - 1) * PROJECTS_PER_PAGE
    return filteredProjects.slice(start, start + PROJECTS_PER_PAGE)
  }, [filteredProjects, page])

  const goToPage = (nextPage: number) => {
    setPage(nextPage)
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const resetFilters = () => {
    setCategory('All')
    setTechFilter(null)
    setSearch('')
  }

  return (
    <section id="projects" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Browse by Domain or Stack</span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-1">All Curated Projects ({filteredProjects.length})</h2>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects or tech..." className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length
          const active = category === cat
          return (
            <button key={cat} type="button" onClick={() => setCategory(cat)} className={`px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${active ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              {cat} ({count})
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">Tech filter:</span>
        {FILTER_TECHS.map((tech) => {
          const active = techFilter === tech
          return (
            <button key={tech} type="button" onClick={() => setTechFilter(active ? null : tech)} className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${active ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'}`}>
              {tech}
            </button>
          )
        })}
        {(category !== 'All' || techFilter || search.trim()) && (
          <button type="button" onClick={resetFilters} className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline ml-2">
            Reset filters
          </button>
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center space-y-3">
          <p className="text-base font-semibold">No projects match those filters.</p>
          <button type="button" onClick={resetFilters} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors">
            Show All {PROJECTS.length} Projects
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginatedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={() => onSelectProject(project)} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button type="button" onClick={() => goToPage(page - 1)} disabled={page === 1} className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button key={num} type="button" onClick={() => goToPage(num)} className={`w-9 h-9 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${page === num ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                  {num}
                </button>
              ))}

              <button type="button" onClick={() => goToPage(page + 1)} disabled={page === totalPages} className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Next
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
