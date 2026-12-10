import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface IntroScreenProps {
  onEnter: () => void;
}

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function IntroScreen({ onEnter }: IntroScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isLeaving, setIsLeaving] = useState(false);

  const handleClick = () => {
    if (isLeaving) return;
    setIsLeaving(true);
    onEnter();
  };

  return (
    <motion.div
      key="intro-screen"
      initial={prefersReducedMotion ? false : { opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              scale: 0.965,
              filter: 'blur(6px)',
            }
      }
      transition={{ duration: 0.48, ease: CINEMATIC_EASE }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#F1F5F9] text-[#0F172A] dark:bg-[#040507] dark:text-[#F3F4F6] px-6 py-10 sm:py-14"
    >
      {/* 1. Background: Nearly black canvas fading smoothly into dark charcoal gradient */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.15, ease: CINEMATIC_EASE }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_40%,#FFFFFF_0%,#E2E8F0_100%)] dark:bg-[radial-gradient(ellipse_90%_80%_at_50%_40%,#11141D_0%,#090B10_55%,#050608_100%)]"
      />

      {/* Subtle architectural grid mask */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.15, ease: CINEMATIC_EASE }}
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_50%,black_25%,transparent_100%)]"
      />

      {/* Soft, slowly moving ambient light pools */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.55 }
            : {
                opacity: [0.4, 0.72, 0.4],
                scale: [1, 1.07, 1],
                x: [0, 22, 0],
                y: [0, -14, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
                x: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        className="pointer-events-none absolute -top-28 left-1/2 h-[36rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.13)_0%,rgba(59,130,246,0.04)_45%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.16)_0%,rgba(37,99,235,0.05)_45%,transparent_72%)] blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.45 }
            : {
                opacity: [0.3, 0.58, 0.3],
                scale: [1, 1.06, 1],
                x: [0, -18, 0],
                y: [0, 16, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
                x: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
              }
        }
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[30rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.1)_0%,rgba(59,130,246,0.03)_50%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(99,102,241,0.12)_0%,rgba(59,130,246,0.03)_50%,transparent_75%)] blur-3xl"
      />

      {/* 2. Name & 3. Subtitle */}
      <header className="relative z-10 text-center">
        <motion.p
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 12, filter: 'blur(8px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, delay: 0.22, ease: CINEMATIC_EASE }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl"
        >
          {PROFILE.name}
        </motion.p>

        <motion.p
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 6, letterSpacing: '0.16em' }
          }
          animate={{ opacity: 1, y: 0, letterSpacing: '0.26em' }}
          transition={{ duration: 0.75, delay: 0.48, ease: CINEMATIC_EASE }}
          className="mt-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs"
        >
          PROFESSIONAL PORTFOLIO
        </motion.p>
      </header>

      {/* 4. Main Headline, 5. Supporting Text, 6. Button */}
      <main className="relative z-10 flex max-w-3xl flex-col items-center text-center">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.15] text-balance">
          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 18, filter: 'blur(10px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.75, delay: 0.72, ease: CINEMATIC_EASE }}
            className="block"
          >
            Every{' '}
            <span className="intro-gradient-word bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 dark:from-blue-400 dark:via-sky-300 dark:to-indigo-400 bg-clip-text text-transparent">
              Detail
            </span>{' '}
            Matters.
          </motion.span>

          <motion.span
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 18, filter: 'blur(10px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.75, delay: 0.98, ease: CINEMATIC_EASE }}
            className="mt-1.5 block sm:mt-2"
          >
            Every{' '}
            <span className="intro-gradient-word bg-gradient-to-r from-indigo-600 via-blue-500 to-sky-500 dark:from-indigo-400 dark:via-blue-300 dark:to-sky-400 bg-clip-text text-transparent">
              Experience
            </span>{' '}
            Counts.
          </motion.span>
        </h1>

        <motion.p
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 10, filter: 'blur(4px)' }
          }
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, delay: 1.58, ease: CINEMATIC_EASE }}
          className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
        >
          A little look into my journey, skills, and the work I do.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.88, ease: CINEMATIC_EASE }}
          className="mt-10"
        >
          <motion.button
            type="button"
            onClick={handleClick}
            disabled={isLeaving}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-slate-300 dark:border-[#2A3040] bg-white/90 dark:bg-[#12141A]/90 px-7 py-3 text-xs font-semibold tracking-[0.16em] text-slate-900 dark:text-white shadow-xs backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-[0_0_28px_-4px_rgba(37,99,235,0.45)] dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white dark:hover:shadow-[0_0_28px_-4px_rgba(59,130,246,0.4)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:pointer-events-none sm:text-sm"
          >
            <span>EXPLORE MY PORTFOLIO</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>
      </main>

      <div aria-hidden="true" className="h-8 sm:h-10" />
    </motion.div>
  );
}
