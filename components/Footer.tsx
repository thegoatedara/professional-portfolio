import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-[#1E222D] bg-white dark:bg-[#0B0C10] py-10 transition-colors duration-200">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
          &copy; {new Date().getFullYear()} {PROFILE.brand} | Personal Portfolio
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap"
          >
            Download Resume
          </a>
        </nav>
      </div>
    </footer>
  );
}
