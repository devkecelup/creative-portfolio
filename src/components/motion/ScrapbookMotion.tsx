'use client';

import React, { createContext, useContext, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';

type SectionMode = 'hero' | 'section' | 'closing';

interface SectionScrollContextValue {
  progress: MotionValue<number>;
  mode: SectionMode;
}

const SectionScrollContext = createContext<SectionScrollContextValue | null>(
  null
);

function useSectionScroll() {
  const ctx = useContext(SectionScrollContext);
  if (!ctx) {
    throw new Error(
      'Scrapbook motion primitives must be rendered inside <ScrollSection>'
    );
  }
  return ctx;
}

interface ScrollSectionProps {
  id?: string;
  mode?: SectionMode;
  className?: string;
  children: React.ReactNode;
}

/**
 * Provides a smoothed scrollYProgress timeline for all scrapbook elements
 * inside a full-stage section, waiting until the user scrolls into the section
 * before revealing it and gracefully animating it out as they leave.
 */
export function ScrollSection({
  id,
  mode = 'section',
  className = '',
  children,
}: ScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const offset: ['start start' | 'start end', 'end start' | 'end end'] =
    mode === 'hero'
      ? ['start start', 'end start']
      : mode === 'closing'
        ? ['start end', 'end end']
        : ['start end', 'end start'];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 28,
    mass: 0.35,
  });

  return (
    <SectionScrollContext.Provider value={{ progress: smoothProgress, mode }}>
      <section ref={sectionRef} id={id} className={className}>
        {children}
      </section>
    </SectionScrollContext.Provider>
  );
}

interface LockerBackdropParallaxProps {
  className?: string;
}

/**
 * Dual-resolution SVG locker doors with vertical scroll parallax depth.
 */
export function LockerBackdropParallax({
  className = '',
}: LockerBackdropParallaxProps) {
  const { progress } = useSectionScroll();
  const prefersReduced = useReducedMotion();
  const y = useTransform(progress, [0, 1], ['-2.5%', '2.5%']);

  return (
    <motion.div
      aria-hidden="true"
      style={prefersReduced ? undefined : { y }}
      className={`absolute inset-0 pointer-events-none scale-[1.06] will-change-transform ${className}`.trim()}
    >
      <svg
        className="md:hidden w-full h-full object-cover"
        viewBox="0 0 480 640"
        preserveAspectRatio="xMidYMid slice"
      >
        <use href="#locker-backdrop-mobile" />
      </svg>
      <svg
        className="hidden md:block w-full h-full object-cover"
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
      >
        <use href="#locker-backdrop-desktop" />
      </svg>
    </motion.div>
  );
}

interface StickerRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

/**
 * Die-cut sticker headline choreography: stays hidden while below viewport,
 * presses onto the page as the user scrolls into the section, holds crisp in
 * the reading zone, and lifts/peels away when scrolling to the next section.
 */
export function StickerReveal({
  children,
  className = '',
  stagger = 0,
}: StickerRevealProps) {
  const { progress, mode } = useSectionScroll();
  const prefersReduced = useReducedMotion();

  const inStart = Math.min(0.28, 0.14 + stagger);
  const inEnd = Math.min(0.46, 0.35 + stagger);

  const sectionOpacity = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.18, 0.78]
      : mode === 'closing'
        ? [inStart, inEnd + 0.18, 1]
        : [inStart, inEnd, 0.65, 0.88],
    mode === 'hero'
      ? [1, 1, 0]
      : mode === 'closing'
        ? [0, 1, 1]
        : [0, 1, 1, 0]
  );

  const sectionY = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.18, 0.78]
      : mode === 'closing'
        ? [inStart, inEnd + 0.18, 1]
        : [inStart, inEnd, 0.65, 0.88],
    mode === 'hero'
      ? [0, 0, -52]
      : mode === 'closing'
        ? [42, 0, 0]
        : [42, 0, 0, -40]
  );

  const sectionScale = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.18, 0.78]
      : mode === 'closing'
        ? [inStart, inEnd + 0.18, 1]
        : [inStart, inEnd, 0.65, 0.88],
    mode === 'hero'
      ? [1, 1, 0.92]
      : mode === 'closing'
        ? [0.9, 1, 1]
        : [0.9, 1, 1, 0.94]
  );

  const sectionRotate = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.18, 0.78]
      : mode === 'closing'
        ? [inStart, inEnd + 0.18, 1]
        : [inStart, inEnd, 0.65, 0.88],
    mode === 'hero'
      ? [0, 0, 1.8]
      : mode === 'closing'
        ? [-2.2, 0, 0]
        : [-2, 0, 0, 1.5]
  );

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={
        mode === 'hero' ? { opacity: 0.92, scale: 0.96, y: 12 } : undefined
      }
      animate={mode === 'hero' ? { opacity: 1, scale: 1, y: 0 } : undefined}
      transition={
        mode === 'hero'
          ? { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }
          : undefined
      }
      style={{
        opacity: sectionOpacity,
        y: sectionY,
        scale: sectionScale,
        rotate: sectionRotate,
      }}
      className={`will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface PolaroidRevealProps {
  children: React.ReactNode;
  baseRotate?: number;
  stagger?: number;
  heroDrift?: 'left' | 'right' | 'none';
  className?: string;
}

/**
 * Physical Polaroid / framed card motion: enters cleanly when scrolled into
 * view, stays rock-steady in the reading zone, and drifts out on scroll-out.
 */
export function PolaroidReveal({
  children,
  baseRotate = 0,
  stagger = 0,
  heroDrift = 'none',
  className = '',
}: PolaroidRevealProps) {
  const { progress, mode } = useSectionScroll();
  const prefersReduced = useReducedMotion();

  const inStart = Math.min(0.32, 0.16 + stagger);
  const inEnd = Math.min(0.5, 0.38 + stagger);

  const xDrift = heroDrift === 'left' ? -42 : heroDrift === 'right' ? 42 : 0;
  const rDrift = heroDrift === 'left' ? -6 : heroDrift === 'right' ? 6 : 3.5;

  const opacity = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.14, 0.74]
      : mode === 'closing'
        ? [inStart, inEnd + 0.16, 1]
        : [inStart, inEnd, 0.64, 0.87],
    mode === 'hero'
      ? [1, 1, 0]
      : mode === 'closing'
        ? [0, 1, 1]
        : [0, 1, 1, 0]
  );

  const y = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.14, 0.74]
      : mode === 'closing'
        ? [inStart, inEnd + 0.16, 1]
        : [inStart, inEnd, 0.64, 0.87],
    mode === 'hero'
      ? [0, 0, -60]
      : mode === 'closing'
        ? [48, 0, 0]
        : [52, 0, 0, -48]
  );

  const x = useTransform(
    progress,
    mode === 'hero' ? [0, 0.14, 0.74] : [0, 1],
    mode === 'hero' ? [0, 0, xDrift] : [0, 0]
  );

  const scale = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.14, 0.74]
      : mode === 'closing'
        ? [inStart, inEnd + 0.16, 1]
        : [inStart, inEnd, 0.64, 0.87],
    mode === 'hero'
      ? [1, 1, 0.91]
      : mode === 'closing'
        ? [0.92, 1, 1]
        : [0.92, 1, 1, 0.94]
  );

  const rotate = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.14, 0.74]
      : mode === 'closing'
        ? [inStart, inEnd + 0.16, 1]
        : [inStart, inEnd, 0.64, 0.87],
    mode === 'hero'
      ? [baseRotate, baseRotate, baseRotate + rDrift]
      : mode === 'closing'
        ? [baseRotate - 4.5, baseRotate, baseRotate]
        : [baseRotate - 4.5, baseRotate, baseRotate, baseRotate + 3.5]
  );

  if (prefersReduced) {
    return (
      <div
        style={baseRotate ? { transform: `rotate(${baseRotate}deg)` } : undefined}
        className={className}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={
        mode === 'hero'
          ? { opacity: 0, y: 20, rotate: baseRotate - 3 }
          : undefined
      }
      animate={
        mode === 'hero' ? { opacity: 1, y: 0, rotate: baseRotate } : undefined
      }
      transition={
        mode === 'hero'
          ? {
              duration: 0.5,
              delay: 0.08 + stagger * 0.6,
              ease: [0.2, 0.8, 0.2, 1],
            }
          : undefined
      }
      style={{ opacity, x, y, scale, rotate }}
      className={`will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface PaperBackingParallaxProps {
  className?: string;
}

/**
 * Torn notebook grid-paper sheet moving at a slower parallax plane behind
 * foreground cards to emphasize layered Z-depth during scroll.
 */
export function PaperBackingParallax({
  className = '',
}: PaperBackingParallaxProps) {
  const { progress, mode } = useSectionScroll();
  const prefersReduced = useReducedMotion();

  const y = useTransform(
    progress,
    mode === 'closing' ? [0.14, 0.52, 1] : [0.14, 0.5, 0.88],
    mode === 'closing' ? [30, 0, 0] : [30, 0, -26]
  );

  const rotate = useTransform(
    progress,
    mode === 'closing' ? [0.14, 0.52, 1] : [0.14, 0.5, 0.88],
    mode === 'closing' ? [-2.5, 0, 0] : [-2.5, 0, 1.8]
  );

  const opacity = useTransform(
    progress,
    mode === 'closing' ? [0.14, 0.42, 1] : [0.14, 0.34, 0.66, 0.88],
    mode === 'closing' ? [0, 1, 1] : [0, 1, 1, 0]
  );

  if (prefersReduced) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ y, rotate, opacity }}
      className={`will-change-transform ${className}`.trim()}
    />
  );
}

interface TapeSlapProps {
  children: React.ReactNode;
  baseRotate?: number;
  stagger?: number;
  className?: string;
}

/**
 * Masking tape strips (Fragile, PERSONAL) and die-cut star ornaments that
 * slap down slightly after their parent card and peel away cleanly on exit.
 */
export function TapeSlap({
  children,
  baseRotate = 0,
  stagger = 0,
  className = '',
}: TapeSlapProps) {
  const { progress, mode } = useSectionScroll();
  const prefersReduced = useReducedMotion();

  const inStart = Math.min(0.35, 0.2 + stagger);
  const inEnd = Math.min(0.52, 0.4 + stagger);

  const opacity = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.12, 0.7]
      : mode === 'closing'
        ? [inStart, inEnd + 0.14, 1]
        : [inStart, inEnd, 0.62, 0.84],
    mode === 'hero'
      ? [1, 1, 0]
      : mode === 'closing'
        ? [0, 1, 1]
        : [0, 1, 1, 0]
  );

  const scale = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.12, 0.7]
      : mode === 'closing'
        ? [inStart, inEnd + 0.14, 1]
        : [inStart, inEnd, 0.62, 0.84],
    mode === 'hero'
      ? [1, 1, 0.84]
      : mode === 'closing'
        ? [1.16, 1, 1]
        : [1.16, 1, 1, 0.86]
  );

  const rotate = useTransform(
    progress,
    mode === 'hero'
      ? [0, 0.12, 0.7]
      : mode === 'closing'
        ? [inStart, inEnd + 0.14, 1]
        : [inStart, inEnd, 0.62, 0.84],
    mode === 'hero'
      ? [baseRotate, baseRotate, baseRotate + 10]
      : mode === 'closing'
        ? [baseRotate + 8, baseRotate, baseRotate]
        : [baseRotate + 8, baseRotate, baseRotate, baseRotate - 7]
  );

  if (prefersReduced) {
    return (
      <div
        style={baseRotate ? { transform: `rotate(${baseRotate}deg)` } : undefined}
        className={className}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={
        mode === 'hero'
          ? { opacity: 0, scale: 1.15, rotate: baseRotate + 8 }
          : undefined
      }
      animate={
        mode === 'hero'
          ? { opacity: 1, scale: 1, rotate: baseRotate }
          : undefined
      }
      transition={
        mode === 'hero'
          ? {
              duration: 0.42,
              delay: 0.14 + stagger * 0.5,
              ease: [0.2, 0.8, 0.2, 1],
            }
          : undefined
      }
      style={{ opacity, scale, rotate }}
      className={`will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface EditorialCopyRevealProps {
  children: React.ReactNode;
  stagger?: number;
  className?: string;
}

/**
 * Restrained scroll-in/out motion for body paragraphs and numbered goals,
 * keeping focal dominance on the scrapbook stickers and Polaroids.
 */
export function EditorialCopyReveal({
  children,
  stagger = 0,
  className = '',
}: EditorialCopyRevealProps) {
  const { progress, mode } = useSectionScroll();
  const prefersReduced = useReducedMotion();

  const inStart = Math.min(0.34, 0.18 + stagger);
  const inEnd = Math.min(0.5, 0.37 + stagger);

  const opacity = useTransform(
    progress,
    mode === 'closing'
      ? [inStart, inEnd + 0.16, 1]
      : [inStart, inEnd, 0.65, 0.87],
    mode === 'closing' ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const y = useTransform(
    progress,
    mode === 'closing'
      ? [inStart, inEnd + 0.16, 1]
      : [inStart, inEnd, 0.65, 0.87],
    mode === 'closing' ? [26, 0, 0] : [26, 0, 0, -24]
  );

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      style={{ opacity, y }}
      className={`will-change-transform ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}

interface LoopyArrowDrawProps {
  className?: string;
  viewBox: string;
  d: string;
  arrowPoints: string;
}

/**
 * Hand-drawn yellow loopy arrow that draws on scroll-in and retracts softly on scroll-out.
 */
export function LoopyArrowDraw({
  className = '',
  viewBox,
  d,
  arrowPoints,
}: LoopyArrowDrawProps) {
  const { progress } = useSectionScroll();
  const prefersReduced = useReducedMotion();

  const pathLength = useTransform(
    progress,
    [0.16, 0.4, 0.64, 0.86],
    [0.05, 1, 1, 0.1]
  );
  const opacity = useTransform(
    progress,
    [0.14, 0.32, 0.66, 0.88],
    [0, 1, 1, 0]
  );

  return (
    <motion.svg
      className={className}
      viewBox={viewBox}
      aria-hidden="true"
      style={prefersReduced ? undefined : { opacity }}
    >
      <motion.path
        d={d}
        fill="none"
        stroke="#F5C518"
        strokeWidth="4"
        strokeLinecap="round"
        style={prefersReduced ? undefined : { pathLength }}
      />
      <polygon points={arrowPoints} fill="#F5C518" />
    </motion.svg>
  );
}
