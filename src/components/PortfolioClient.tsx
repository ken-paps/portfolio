'use client'

import { useEffect, useState } from 'react'
import { PROFILE, type Project } from '@/data/projects'
import Header from './Header'
import HeroSection from './HeroSection'
import FeaturedProjects from './FeaturedProjects'
import ProjectsSection from './ProjectsSection'
import TechStackSection from './TechStackSection'
import ContactFooter from './ContactFooter'
import ProjectModal from './ProjectModal'

export default function PortfolioClient() {
  const [dark, setDark] = useState(true)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null)

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [dark])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleCopy = (text: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {})
    }
    setCopiedLabel(label)
    setTimeout(() => setCopiedLabel(null), 2000)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Header dark={dark} onToggleTheme={() => setDark((d) => !d)} />

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">
        <HeroSection copiedLabel={copiedLabel} onCopyEmail={() => handleCopy(PROFILE.email, 'email')} />
        <FeaturedProjects onSelectProject={setSelectedProject} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <TechStackSection />
        <ContactFooter />
      </main>

      {selectedProject && <ProjectModal project={selectedProject} copiedLabel={copiedLabel} onCopyUrl={() => handleCopy(selectedProject.url, 'repo')} onClose={() => setSelectedProject(null)} />}
    </div>
  )
}
