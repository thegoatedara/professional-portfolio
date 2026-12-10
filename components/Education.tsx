import { GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-slate-200/80 dark:border-[#1E222D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Education &amp; Professional Development
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Academic background and technical coursework.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION_ITEMS.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 dark:border-[#232734] bg-white dark:bg-[#12141A] p-6 shadow-xs transition-colors duration-200 hover:border-slate-300 dark:hover:border-[#32384B]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-[#2A3040] bg-slate-50 dark:bg-[#171A23] text-blue-600 dark:text-blue-400 shrink-0">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.timeframe}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>

                {item.note && (
                  <p className="mt-4 border-t border-slate-100 dark:border-[#1E222D] pt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {item.note}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
