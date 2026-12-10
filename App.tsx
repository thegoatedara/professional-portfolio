import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroScreen } from './components/IntroScreen';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/portfolioData';

type Theme = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function getDocumentOffsetTop(element: HTMLElement): number {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return top;
}

interface PortfolioMainProps {
  theme: Theme;
  onToggleTheme: () => void;
  initialTarget: string | null;
  onInitialTargetHandled: () => void;
}

function PortfolioMain({
  theme,
  onToggleTheme,
  initialTarget,
  onInitialTargetHandled,
}: PortfolioMainProps) {
  const [activeSection, setActiveSection] = useState<string>(initialTarget ?? 'home');
  const prefersReducedMotion = useReducedMotion();
  const hasPositionedInitialRef = useRef(false);

  useLayoutEffect(() => {
    if (!initialTarget || hasPositionedInitialRef.current) return;
    hasPositionedInitialRef.current = true;

    const positionToTarget = () => {
      const targetEl = document.getElementById(initialTarget);
      if (!targetEl) return;
      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 64;
      const targetY = Math.max(0, getDocumentOffsetTop(targetEl) - headerHeight);
      const htmlEl = document.documentElement;
      const previousScrollBehavior = htmlEl.style.scrollBehavior;
      htmlEl.style.scrollBehavior = 'auto';
      window.scrollTo(0, targetY);
      htmlEl.style.scrollBehavior = previousScrollBehavior;
    };

    positionToTarget();
    const rafId = requestAnimationFrame(() => {
      positionToTarget();
      onInitialTargetHandled();
    });

    return () => cancelAnimationFrame(rafId);
  }, [initialTarget, onInitialTargetHandled]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-[#0F172A] dark:bg-[#090A0D] dark:text-[#F3F4F6] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        activeSection={activeSection}
      />

      <motion.div
        key="portfolio-content-reveal"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'center top' }}
      >
        <main id="main-content">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Education />
          <Portfolio />
          <Contact />
        </main>

        <Footer />
      </motion.div>

      <BackToTop />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [initialTarget, setInitialTarget] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleEnterPortfolio = () => {
    setInitialTarget('about');
    setShowIntro(false);
  };

  return (
    <AnimatePresence mode="wait">
      {showIntro ? (
        <IntroScreen key="intro" onEnter={handleEnterPortfolio} />
      ) : (
        <PortfolioMain
          key="main"
          theme={theme}
          onToggleTheme={toggleTheme}
          initialTarget={initialTarget}
          onInitialTargetHandled={() => setInitialTarget(null)}
        />
      )}
    </AnimatePresence>
  );
}
