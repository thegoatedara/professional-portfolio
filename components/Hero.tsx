import { ArrowDownRight, Download, FolderKanban, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-[#1E222D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-15%,rgba(37,99,235,0.12),transparent)] dark:bg-[radial-gradient(ellipse_80%_55%_at_50%_-15%,rgba(59,130,246,0.14),transparent)] transition-opacity duration-500"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] text-balance">
            {PROFILE.name}
          </h1>

          <ul
            aria-label="Specialties"
            className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 border-y border-slate-200/90 dark:border-[#232734] py-5 text-base sm:text-[17px] font-medium text-slate-700 dark:text-slate-200"
          >
            {PROFILE.specialties.map((specialty) => (
              <li key={specialty} className="leading-snug">
                {specialty}
              </li>
            ))}
          </ul>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {PROFILE.introduction}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#portfolio"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 motion-reduce:hover:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
              <span>View My Portfolio</span>
            </a>

            <a
              href="#experience"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-[#2A3040] bg-white dark:bg-[#12141A] px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:-translate-y-0.5 hover:bg-slate-100 dark:hover:bg-[#1A1E28] motion-reduce:hover:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <ArrowDownRight className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span>Explore My Experience</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-[#2A3040] bg-white dark:bg-[#12141A] px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:-translate-y-0.5 hover:bg-slate-100 dark:hover:bg-[#1A1E28] motion-reduce:hover:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <Mail className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span>Contact Me</span>
            </a>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-[#2A3040] bg-transparent px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:-translate-y-0.5 hover:bg-slate-100 dark:hover:bg-[#171B24] motion-reduce:hover:translate-y-0 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <Download className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
