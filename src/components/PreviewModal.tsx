'use client';

import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type {
  PortfolioImageSlot,
  ResolvedPortfolioImages,
} from '@/lib/portfolioImages';
import { MaterialIcon, type MaterialIconName } from './MaterialIcon';
import { PortfolioImage } from './PortfolioImage';

export type PreviewKey = 'video' | 'design' | 'cert-creator' | 'cert-hackathon';

interface PreviewItem {
  title: string;
  frameClass: string;
  icon: MaterialIconName;
  iconColorClass: string;
  imageSlot: PortfolioImageSlot;
  placeholder: string;
  desc: string;
}

export const PREVIEW_ITEMS: Record<PreviewKey, PreviewItem> = {
  video: {
    title: 'Video Editing',
    frameClass: 'bg-primary p-gutter-sm shadow-lg',
    icon: 'movie',
    iconColorClass: 'text-primary',
    imageSlot: 'projectVideo',
    placeholder: 'Placeholder Video Editing (CapCut)',
    desc: 'Mengedit video menggunakan CapCut, mulai dari pemotongan klip hingga penyusunan timeline menjadi konten yang siap ditonton',
  },
  design: {
    title: 'Graphic Design',
    frameClass: 'bg-locker-slate p-gutter-sm shadow-lg',
    icon: 'palette',
    iconColorClass: 'text-primary',
    imageSlot: 'projectBanner',
    placeholder: 'Placeholder Banner "The Lab PK Broadcast"',
    desc: 'Membuat desain grafis untuk kebutuhan konten, seperti banner "The Lab PK Broadcast", dengan tata letak dan visual yang menarik',
  },
  'cert-creator': {
    title: 'Sertifikat Juara 1 Content Creator',
    frameClass: 'bg-primary p-gutter-sm shadow-lg',
    icon: 'workspace_premium',
    iconColorClass: 'text-primary',
    imageSlot: 'certCreator',
    placeholder: 'Placeholder Sertifikat Juara 1 Content Creator',
    desc: 'Festival Pelajar Berintegritas · Desember 2024. Sertifikat kompetensi di bidang pembuatan konten kreatif dan editing.',
  },
  'cert-hackathon': {
    title: 'Sertifikat AI Hackathon',
    frameClass: 'bg-secondary p-gutter-sm shadow-lg',
    icon: 'workspace_premium',
    iconColorClass: 'text-secondary',
    imageSlot: 'certHackathon',
    placeholder: 'Placeholder Sertifikat AI Hackathon',
    desc: 'Juara Terbaik Software Development · Technofest 2025. Sertifikat kompetensi di bidang pengembangan perangkat lunak.',
  },
};

interface PreviewModalProps {
  activeKey: PreviewKey | null;
  images: ResolvedPortfolioImages;
  onClose: () => void;
}

export function PreviewModal({
  activeKey,
  images,
  onClose,
}: PreviewModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!activeKey) return;

    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeKey, onClose]);

  const item = activeKey ? PREVIEW_ITEMS[activeKey] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          id="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={prefersReduced ? undefined : { opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-light-on-surface/80 p-gutter-md flex items-center justify-center"
        >
          <motion.div
            initial={
              prefersReduced
                ? false
                : { opacity: 0, scale: 0.94, y: 16, rotate: -1.5 }
            }
            animate={
              prefersReduced
                ? undefined
                : { opacity: 1, scale: 1, y: 0, rotate: 0 }
            }
            exit={
              prefersReduced
                ? undefined
                : { opacity: 0, scale: 0.95, y: 12, rotate: 1 }
            }
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative w-full max-w-lg bg-light-surface p-gutter-md shadow-2xl border-2 border-primary flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h3
                id="project-modal-title"
                className="font-title text-title-md text-secondary"
                data-design-text-token="title-md"
              >
                {item.title}
              </h3>
              <button
                ref={closeBtnRef}
                type="button"
                id="close-project-modal"
                aria-label="Tutup preview"
                onClick={onClose}
                className="w-11 h-11 flex items-center justify-center bg-light-surface-container text-light-on-surface hover:bg-primary-container hover:text-primary transition-colors duration-pill-press shrink-0"
              >
                <MaterialIcon name="close" className="text-title-md" />
              </button>
            </div>

            <div id="project-modal-frame" className={item.frameClass}>
              <div className="w-full h-64 sm:h-72 bg-light-surface p-gutter-sm overflow-hidden">
                <PortfolioImage
                  slot={item.imageSlot}
                  src={images[item.imageSlot]}
                  fit="contain"
                  fallback={
                    <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-sm p-gutter-md text-center">
                      <MaterialIcon
                        name={item.icon}
                        className={`${item.iconColorClass} text-headline-lg-mobile`}
                      />
                      <span
                        id="project-modal-placeholder"
                        className="font-label text-label-lg text-light-on-surface-variant"
                        data-design-text-token="label-lg"
                      >
                        {item.placeholder}
                      </span>
                    </div>
                  }
                />
              </div>
            </div>

            <p
              id="project-modal-desc"
              className="font-body text-body-md text-light-on-surface text-pretty"
              data-design-text-token="body-md"
            >
              {item.desc}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
