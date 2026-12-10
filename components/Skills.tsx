import {
  Check,
  FileSpreadsheet,
  FolderOpen,
  Gamepad2,
  MessageSquare,
  Monitor,
} from 'lucide-react';
import {
  CORE_COMPETENCIES,
  TECHNICAL_PROFICIENCY,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

function getTechIcon(id: string) {
  switch (id) {
    case 'communication':
      return MessageSquare;
    case 'gaming':
      return Gamepad2;
    case 'microsoft':
      return FileSpreadsheet;
    case 'google':
      return FolderOpen;
    case 'os':
    default:
      return Monitor;
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 dark:border-[#1E222D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Core Competencies
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Organized skills across game testing, community assistance, ticket support, and office administration.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_COMPETENCIES.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.05}>
              <div className="h-full rounded-xl border border-slate-200 dark:border-[#232734] bg-white dark:bg-[#12141A] p-6 sm:p-7 shadow-xs transition-colors duration-200 hover:border-slate-300 dark:hover:border-[#32384B]">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 border-t border-slate-200/80 dark:border-[#1E222D] pt-14">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Technical Proficiency
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
                Platforms, productivity suites, and operating systems used in daily workflows.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TECHNICAL_PROFICIENCY.map((group) => {
                const Icon = getTechIcon(group.id);
                return (
                  <div
                    key={group.id}
                    className="rounded-xl border border-slate-200 dark:border-[#232734] bg-white dark:bg-[#12141A] p-6 shadow-xs transition-colors duration-200 hover:border-slate-300 dark:hover:border-[#32384B]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-[#2A3040] bg-slate-50 dark:bg-[#171A23] text-blue-600 dark:text-blue-400 shrink-0">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {group.category}
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 dark:border-[#1E222D] pt-4 text-sm text-slate-700 dark:text-slate-300">
                      {group.items.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
