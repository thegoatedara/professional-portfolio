import { ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 dark:border-[#1E222D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                About Me
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Hands-on experience across game testing, Discord community support, customer assistance, and day-to-day administrative operations.
              </p>

              <div className="mt-6 border-t border-slate-200 dark:border-[#232734] pt-5">
                <h3 className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                  Focus Areas
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {PROFILE.specialties.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-xl border border-slate-200 dark:border-[#232734] bg-white dark:bg-[#12141A] p-6 sm:p-8 shadow-xs transition-colors duration-200 hover:border-slate-300 dark:hover:border-[#32384B]">
                <dl className="mb-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-slate-100 dark:border-[#1E222D] pb-5 text-sm">
                  <div className="flex items-baseline gap-2">
                    <dt className="font-medium text-slate-500 dark:text-slate-400">
                      Name:
                    </dt>
                    <dd className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {PROFILE.name}
                    </dd>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <dt className="font-medium text-slate-500 dark:text-slate-400">
                      Preferred name:
                    </dt>
                    <dd className="font-semibold text-blue-600 dark:text-blue-400">
                      {PROFILE.preferredName}
                    </dd>
                  </div>
                </dl>

                <div className="space-y-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
