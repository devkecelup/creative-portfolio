'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandMark } from './BrandMark';
import { MaterialIcon } from './MaterialIcon';

const DESKTOP_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#highlights', label: 'Highlights' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
];

const MOBILE_DRAWER_LINKS = [
  { href: '#about', label: 'About My Journey' },
  { href: '#highlights', label: 'Skill Highlights' },
  { href: '#projects', label: 'Creative Projects' },
  { href: '#growth', label: 'Personal Growth' },
  { href: '#skills', label: 'My Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#future', label: 'Future Projects' },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!drawerOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-50 bg-light-surface border-b border-light-outline">
      {/* Desktop & Tablet Navigation */}
      <nav
        className="hidden md:flex max-w-6xl mx-auto px-gutter-lg py-gutter-sm flex-wrap items-center justify-between gap-gutter-md"
        aria-label="Primary navigation"
      >
        <a
          href="#hero"
          className="flex items-center gap-gutter-sm group min-h-[44px]"
        >
          <BrandMark className="w-8 h-8" />
          <span
            className="font-headline text-title-md text-primary group-hover:text-secondary transition-colors duration-pill-press"
            data-design-text-token="title-md"
          >
            Arif Murdiansyah
          </span>
        </a>

        <div className="flex flex-wrap items-center gap-gutter-md">
          {DESKTOP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="min-h-[44px] inline-flex items-center font-label text-label-lg text-light-on-surface hover:text-primary transition-colors duration-pill-press"
              data-design-text-token="label-lg"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav
        className="flex md:hidden px-gutter-md py-gutter-xs items-center justify-between gap-gutter-sm"
        aria-label="Mobile navigation"
      >
        <a
          href="#hero"
          className="flex items-center gap-gutter-xs min-h-[44px]"
          onClick={() => setDrawerOpen(false)}
        >
          <BrandMark className="w-8 h-8" />
          <span
            className="font-headline text-label-lg text-primary"
            data-design-text-token="label-lg"
          >
            Arif Murdiansyah
          </span>
        </a>

        <button
          ref={toggleBtnRef}
          type="button"
          id="mobile-menu-btn"
          aria-label={drawerOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={drawerOpen}
          aria-controls="mobile-drawer"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-light-surface-container text-primary hover:bg-primary-container transition-colors duration-pill-press"
        >
          <MaterialIcon
            name={drawerOpen ? 'close' : 'menu'}
            className="text-headline-md"
          />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {drawerOpen && (
          <motion.div
            id="mobile-drawer"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={prefersReduced ? undefined : { opacity: 1, height: 'auto' }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="md:hidden overflow-hidden border-t border-light-outline bg-light-surface"
          >
            <div className="px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs">
              {MOBILE_DRAWER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="min-h-[44px] flex items-center font-label text-label-lg text-light-on-surface hover:text-primary transition-colors duration-pill-press"
                  data-design-text-token="label-lg"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
