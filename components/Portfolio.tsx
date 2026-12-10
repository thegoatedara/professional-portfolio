import {
  ArrowUpRight,
  Bug,
  ClipboardList,
  Headset,
  Ticket,
  Users,
} from 'lucide-react';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

function getPortfolioIcon(iconKey: PortfolioItem['iconKey']) {
  switch (iconKey) {
    case 'qa':
      return Bug;
    case 'community':
      return Users;
    case 'tickets':
      return Ticket;
    case 'service':
      return Headset;
    case 'admin':
    default:
      return ClipboardList;
  }
}

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="border-b border-slate-200/80 dark:border-[#1E222D] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Selected Portfolios
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Organized repositories showcasing work samples and documentation across each specialty.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_ITEMS.map((item, index) => {
            const Icon = getPortfolioIcon(item.iconKey);
            return (
              <Reveal key={item.id} delay={index * 0.05}>
                <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 dark:border-[#232734] bg-white dark:bg-[#12141A] p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/50 dark:hover:border-blue-500/40 motion-reduce:hover:translate-y-0">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-[#2A3040] bg-slate-50 dark:bg-[#171A23] text-blue-600 dark:text-blue-400 transition-colors duration-200 group-hover:border-blue-500/40 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/30">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 dark:border-[#1E222D] pt-4">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded-sm"
                    >
                      <span>View Portfolio</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
