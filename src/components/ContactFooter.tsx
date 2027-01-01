import { Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '@/data/projects'

export default function ContactFooter() {
  return (
    <>
      <section id="contact" className="rounded-3xl bg-slate-900 dark:bg-indigo-950/40 border border-slate-800 text-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-bold">Let&apos;s build something together.</h2>
          <p className="text-slate-300 text-sm sm:text-base">I&apos;m open to Full-Stack, Mobile (React Native / Expo), and Backend engineering roles—remote or hybrid from Nairobi.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold transition-colors">
            <Mail className="w-4 h-4" />
            <span>Email Me</span>
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-semibold transition-colors">
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-sm font-semibold transition-colors">
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        &copy; {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle}) &bull; Built with Next.js &amp; Tailwind CSS
      </footer>
    </>
  )
}
