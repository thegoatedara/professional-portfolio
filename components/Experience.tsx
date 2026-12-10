import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 dark:border-[#1E222D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Professional Experience
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Practical experience in quality assurance, community &amp; ticket support, and daily shop administration.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12 space-y-8 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-slate-200 dark:before:bg-[#232734] sm:before:left-[19px]">
          {EXPERIENCES.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 0.06}>
              <article className="relative pl-10 sm:pl-12">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-[#232734] bg-white dark:bg-[#12141A] text-blue-600 dark:text-blue-400"
                >
                  <Briefcase className="h-4 w-4" />
                </span>

                <div className="rounded-xl border border-slate-200 dark:border-[#232734] bg-white dark:bg-[#12141A] p-6 sm:p-8 shadow-xs transition-colors duration-200 hover:border-slate-300 dark:hover:border-[#32384B]">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {exp.company}
                      </h3>
                      {exp.position && (
                        <p className="mt-1 text-base font-semibold text-blue-600 dark:text-blue-400">
                          {exp.position}
                        </p>
                      )}
                    </div>

                    {exp.period && (
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                        {exp.period}
                      </p>
                    )}
                  </div>

                  {exp.responsibilities && (
                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 dark:border-[#1E222D] pt-5 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                      {exp.responsibilities.map((task) => (
                        <li key={task} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0"
                          />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.roles && (
                    <div className="mt-6 space-y-6 border-t border-slate-100 dark:border-[#1E222D] pt-6">
                      {exp.roles.map((role, roleIdx) => (
                        <div
                          key={role.roleTitle}
                          className={
                            roleIdx > 0
                              ? 'border-t border-slate-100 dark:border-[#1E222D] pt-5'
                              : undefined
                          }
                        >
                          <h4 className="font-display text-base font-semibold text-blue-600 dark:text-blue-400">
                            {role.roleTitle}
                          </h4>
                          <ul className="mt-3 space-y-2 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                            {role.responsibilities.map((task) => (
                              <li key={task} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0"
                                />
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
