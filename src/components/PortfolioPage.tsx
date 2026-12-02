'use client';

import React, { useRef, useState } from 'react';
import type {
  PortfolioImageSlot,
  ResolvedPortfolioImages,
} from '@/lib/portfolioImages';
import { Footer } from './Footer';
import { Header } from './Header';
import { MaterialIcon, type MaterialIconName } from './MaterialIcon';
import { PortfolioImage } from './PortfolioImage';
import { PreviewModal, type PreviewKey } from './PreviewModal';
import { SvgDefs } from './SvgDefs';
import {
  EditorialCopyReveal,
  LockerBackdropParallax,
  LoopyArrowDraw,
  PaperBackingParallax,
  PolaroidReveal,
  ScrollSection,
  StickerReveal,
  TapeSlap,
} from './motion/ScrapbookMotion';

const SKILL_CARDS: {
  title: string;
  slot: PortfolioImageSlot;
  mobileLabel: string;
  desktopLabel: string;
  icon: MaterialIconName;
  tiltClass: string;
  stagger: number;
  hasLeftStar?: boolean;
  hasRightStar?: boolean;
  hasFragileTape?: boolean;
}[] = [
  {
    title: 'Programing',
    slot: 'skillProgramming',
    mobileLabel: 'Code',
    desktopLabel: 'Placeholder Code',
    icon: 'code',
    tiltClass: 'md:-rotate-2 md:hover:rotate-0',
    stagger: 0.02,
    hasLeftStar: true,
  },
  {
    title: 'Editing',
    slot: 'skillEditing',
    mobileLabel: 'Editing',
    desktopLabel: 'Placeholder Editing',
    icon: 'movie',
    tiltClass: 'md:rotate-1 md:hover:rotate-0',
    stagger: 0.04,
  },
  {
    title: 'Testing',
    slot: 'skillTesting',
    mobileLabel: 'Testing',
    desktopLabel: 'Placeholder Testing',
    icon: 'bug_report',
    tiltClass: 'md:-rotate-1 md:hover:rotate-0',
    stagger: 0.06,
    hasFragileTape: true,
  },
  {
    title: 'Design',
    slot: 'skillDesign',
    mobileLabel: 'Design',
    desktopLabel: 'Placeholder Design',
    icon: 'palette',
    tiltClass: 'md:rotate-2 md:hover:rotate-0',
    stagger: 0.08,
    hasRightStar: true,
  },
];

const FUTURE_GOALS = [
  {
    num: '01',
    title: 'Learn new skills',
    mobileDesc:
      'Mempelajari teknik editing dan desain yang lebih variatif, termasuk eksplorasi tools dan gaya visual baru.',
    desktopDesc:
      'Mempelajari teknik editing dan desain yang lebih variatif, termasuk eksplorasi tools dan gaya visual baru.',
    stagger: 0.02,
  },
  {
    num: '02',
    title: 'Expand portfolio',
    mobileDesc:
      'Memperbanyak karya video editing dan desain untuk membangun portofolio konten yang lebih beragam.',
    desktopDesc:
      'Memperbanyak karya video editing dan desain untuk membangun portofolio konten yang lebih beragam.',
    stagger: 0.05,
  },
  {
    num: '03',
    title: 'Build strong network',
    mobileDesc:
      'Terlibat aktif dalam komunitas seperti Google Developer Groups untuk belajar bersama dan memperluas relasi.',
    desktopDesc:
      'Terlibat aktif dalam komunitas seperti Google Developer Groups untuk belajar bersama dan memperluas relasi, khususnya di bidang konten kreatif.',
    stagger: 0.08,
  },
];

interface PortfolioPageProps {
  images: ResolvedPortfolioImages;
}

export function PortfolioPage({ images }: PortfolioPageProps) {
  const [activePreview, setActivePreview] = useState<PreviewKey | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  function openPreview(
    key: PreviewKey,
    e: React.MouseEvent<HTMLButtonElement>
  ) {
    lastTriggerRef.current = e.currentTarget;
    setActivePreview(key);
  }

  function closePreview() {
    setActivePreview(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }

  return (
    <>
      <SvgDefs />
      <Header />

      <main className="overflow-x-clip">
        {/* PAGE 1: HERO ("creative portfolio") */}
        <ScrollSection
          id="hero"
          mode="hero"
          className="relative overflow-hidden bg-locker-slate py-20 md:py-28 min-h-[100svh] md:min-h-[92svh] flex flex-col justify-center"
        >
          <LockerBackdropParallax />

          <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-lg w-full flex flex-col items-center justify-center md:py-gutter-xl gap-gutter-lg md:gap-0 text-center">
            <div className="relative inline-block text-center select-none px-gutter-md pt-gutter-md md:px-44 lg:px-60 xl:px-64 md:pt-0">
              {/* Red Star Left */}
              <TapeSlap
                stagger={0.02}
                className="absolute left-0 top-2 md:left-28 lg:left-44 md:top-4 z-30 pointer-events-none"
              >
                <svg
                  className="w-9 h-9 md:w-14 md:h-14 lg:w-20 lg:h-20"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <use href="#star-4-red" />
                </svg>
              </TapeSlap>

              {/* Red Star Right */}
              <TapeSlap
                stagger={0.05}
                className="absolute right-0 bottom-0 md:right-28 lg:right-44 md:bottom-2 z-30 pointer-events-none"
              >
                <svg
                  className="w-9 h-9 md:w-14 md:h-14 lg:w-20 lg:h-20"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <use href="#star-4-red" />
                </svg>
              </TapeSlap>

              {/* White Lens-Flare Glint (Desktop/Tablet) */}
              <TapeSlap
                stagger={0.07}
                className="hidden md:block absolute left-36 lg:left-56 -top-8 z-30 pointer-events-none"
              >
                <svg
                  className="w-10 h-10 lg:w-12 lg:h-12"
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                >
                  <path
                    d="M20 0 L22 18 L40 20 L22 22 L20 40 L18 22 L0 20 L18 18 Z"
                    fill="#FFFFFF"
                    opacity="0.9"
                  />
                </svg>
              </TapeSlap>

              {/* Yellow Paperclip Accessory */}
              <TapeSlap
                baseRotate={12}
                stagger={0.09}
                className="absolute right-6 -top-2 md:right-36 lg:right-56 md:-top-6 z-30 pointer-events-none"
              >
                <svg
                  className="w-6 h-6 md:w-9 md:h-9 lg:w-10 lg:h-10"
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                >
                  <path
                    d="M12 4 C6 4 6 12 6 16 L6 28 C6 34 16 34 16 28 L16 14 C16 10 10 10 10 14 L10 26"
                    fill="none"
                    stroke="#F5C518"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </TapeSlap>

              {/* Desktop Left Polaroid: Maskot */}
              <PolaroidReveal
                stagger={0.04}
                heroDrift="left"
                className="hidden md:block absolute left-0 -bottom-12 z-10 w-40 lg:w-56 xl:w-60"
              >
                <div className="bg-light-surface p-gutter-sm pb-gutter-lg shadow-2xl -rotate-6 hover:rotate-0 transition-transform duration-sticker-hover ease-sticker-hover">
                  <svg
                    className="w-12 h-6 lg:w-14 lg:h-7 mx-auto -mt-6 lg:-mt-7 mb-1"
                    viewBox="0 0 72 34"
                    aria-hidden="true"
                  >
                    <use href="#metal-clip" />
                  </svg>
                  <div className="w-full aspect-square overflow-hidden">
                    <PortfolioImage
                      slot="heroMaskot"
                      src={images.heroMaskot}
                      priority
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs p-gutter-sm text-center">
                          <MaterialIcon
                            name="image"
                            className="text-primary text-headline-md lg:text-headline-lg"
                          />
                          <span
                            className="font-label text-label-sm lg:text-label-lg text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Placeholder Maskot
                          </span>
                        </div>
                      }
                    />
                  </div>
                </div>
              </PolaroidReveal>

              {/* Desktop Right Polaroid: Foto Profil */}
              <PolaroidReveal
                stagger={0.08}
                heroDrift="right"
                className="hidden md:block absolute right-0 -top-12 z-10 w-40 lg:w-56 xl:w-60"
              >
                <div className="bg-light-surface p-gutter-sm pb-gutter-lg shadow-2xl rotate-6 hover:rotate-0 transition-transform duration-sticker-hover ease-sticker-hover">
                  <svg
                    className="w-12 h-6 lg:w-14 lg:h-7 mx-auto -mt-6 lg:-mt-7 mb-1"
                    viewBox="0 0 72 34"
                    aria-hidden="true"
                  >
                    <use href="#metal-clip" />
                  </svg>
                  <div className="w-full aspect-square overflow-hidden">
                    <PortfolioImage
                      slot="heroProfile"
                      src={images.heroProfile}
                      priority
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs p-gutter-sm text-center">
                          <MaterialIcon
                            name="person"
                            className="text-primary text-headline-md lg:text-headline-lg"
                          />
                          <span
                            className="font-label text-label-sm lg:text-label-lg text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Placeholder Foto Profil
                          </span>
                        </div>
                      }
                    />
                  </div>
                </div>
              </PolaroidReveal>

              <StickerReveal>
                <h1
                  className="relative z-20 font-display text-display-lg md:text-display-xl lg:text-[96px] lg:leading-[0.98] xl:text-[112px] text-primary sticker-white leading-none tracking-tight"
                  data-design-text-token="display-xl"
                >
                  creative
                  <br />
                  portfolio
                </h1>
              </StickerReveal>
            </div>

            {/* Mobile 2 Tilted Polaroid Placeholders (Exact Mobile HTML) */}
            <div className="grid md:hidden grid-cols-2 gap-gutter-md w-full max-w-xs pt-gutter-sm">
              <PolaroidReveal stagger={0.04} heroDrift="left">
                <div className="bg-light-surface p-gutter-xs pb-gutter-md shadow-xl -rotate-3 hover:rotate-0 transition-transform duration-sticker-hover ease-sticker-hover">
                  <svg
                    className="w-9 h-4 mx-auto -mt-4 mb-1"
                    viewBox="0 0 72 34"
                    aria-hidden="true"
                  >
                    <use href="#metal-clip" />
                  </svg>
                  <div className="w-full aspect-square overflow-hidden">
                    <PortfolioImage
                      slot="heroMaskot"
                      src={images.heroMaskot}
                      priority
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs p-gutter-xs text-center">
                          <MaterialIcon
                            name="image"
                            className="text-primary text-title-md"
                          />
                          <span
                            className="font-label text-label-sm text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Maskot
                          </span>
                        </div>
                      }
                    />
                  </div>
                </div>
              </PolaroidReveal>

              <PolaroidReveal stagger={0.08} heroDrift="right">
                <div className="bg-light-surface p-gutter-xs pb-gutter-md shadow-xl rotate-3 hover:rotate-0 transition-transform duration-sticker-hover ease-sticker-hover">
                  <svg
                    className="w-9 h-4 mx-auto -mt-4 mb-1"
                    viewBox="0 0 72 34"
                    aria-hidden="true"
                  >
                    <use href="#metal-clip" />
                  </svg>
                  <div className="w-full aspect-square overflow-hidden">
                    <PortfolioImage
                      slot="heroProfile"
                      src={images.heroProfile}
                      priority
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs p-gutter-xs text-center">
                          <MaterialIcon
                            name="person"
                            className="text-primary text-title-md"
                          />
                          <span
                            className="font-label text-label-sm text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Foto Profil
                          </span>
                        </div>
                      }
                    />
                  </div>
                </div>
              </PolaroidReveal>
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 2: ABOUT MY JOURNEY */}
        <ScrollSection
          id="about"
          className="relative py-20 md:py-28 bg-light-surface overflow-hidden min-h-[100svh] md:min-h-[92svh] scroll-mt-16 flex flex-col justify-center"
        >
          {/* Subtle Desktop Scrapbook Accents */}
          <PaperBackingParallax className="hidden md:block absolute -right-10 bottom-10 w-52 h-40 grid-paper-pattern border border-light-outline/80 rotate-3 opacity-70 pointer-events-none" />
          <TapeSlap
            baseRotate={-18}
            stagger={0.08}
            className="hidden md:block absolute right-14 top-16 pointer-events-none"
          >
            <svg className="w-10 h-10" viewBox="0 0 40 40" aria-hidden="true">
              <path
                d="M12 4 C6 4 6 12 6 16 L6 28 C6 34 16 34 16 28 L16 14 C16 10 10 10 10 14 L10 26"
                fill="none"
                stroke="#F5C518"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </TapeSlap>
          <TapeSlap
            baseRotate={14}
            stagger={0.1}
            className="hidden md:block absolute right-24 bottom-44 w-24 h-6 bg-tape-grey/80 shadow-sm pointer-events-none"
          >
            <span className="sr-only" />
          </TapeSlap>

          <div className="relative z-10 max-w-6xl mx-auto w-full px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 md:grid-rows-[auto_1fr] gap-gutter-lg md:gap-x-gutter-xl md:gap-y-gutter-lg md:items-center">
            {/* Heading (First on mobile, top-right on desktop) */}
            <div className="order-1 md:order-none md:col-start-6 md:col-span-7 md:row-start-1 md:self-end pb-2 md:pb-0">
              <StickerReveal>
                <h2
                  className="font-display font-extrabold tracking-[-1.2px] text-[44px] leading-[1.18] md:text-display-lg lg:text-[72px] lg:leading-[1.06] text-on-primary sticker-blue md:leading-tight"
                  data-design-text-token="display-lg"
                >
                  about my
                  <br />
                  journey
                </h2>
              </StickerReveal>
            </div>

            {/* Framed Cobalt Card (Second on mobile, left span on desktop) */}
            <div className="order-2 md:order-none md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-2 md:self-center relative flex justify-center">
              <div className="relative mx-auto w-56 md:w-full md:max-w-sm">
                <PaperBackingParallax className="absolute -left-2 -top-2 md:-left-5 md:-top-5 w-full h-full md:w-80 md:h-96 grid-paper-pattern border border-light-outline shadow-sm -z-0" />

                <PolaroidReveal stagger={0.04} className="relative z-10 w-full">
                  <div className="relative bg-primary p-gutter-xs md:p-gutter-md shadow-xl">
                    {/* Fragile Tape Sticker */}
                    <TapeSlap
                      baseRotate={12}
                      stagger={0.06}
                      className="absolute -top-3 -right-2 md:-top-4 md:-right-6 z-20"
                    >
                      <span
                        data-component-id="badge-status"
                        data-component-type="badge"
                        data-component-variant="status"
                        role="status"
                        className="inline-block px-gutter-sm md:px-gutter-md py-gutter-xs bg-tape-blue text-on-primary font-label text-label-sm md:text-label-lg shadow-md rounded-sm"
                      >
                        <span data-design-text-token="label-lg">Fragile</span>
                      </span>
                    </TapeSlap>

                    {/* Red Sparkle Stars */}
                    <TapeSlap
                      stagger={0.04}
                      className="absolute -left-3 top-4 md:-left-6 md:top-8 z-20 pointer-events-none"
                    >
                      <svg
                        className="w-7 h-7 md:w-12 md:h-12"
                        viewBox="0 0 64 64"
                        aria-hidden="true"
                      >
                        <use href="#star-4-red" />
                      </svg>
                    </TapeSlap>
                    <TapeSlap
                      stagger={0.08}
                      className="absolute -right-3 bottom-4 md:-right-6 md:bottom-6 z-20 pointer-events-none"
                    >
                      <svg
                        className="w-7 h-7 md:w-12 md:h-12"
                        viewBox="0 0 64 64"
                        aria-hidden="true"
                      >
                        <use href="#star-4-red" />
                      </svg>
                    </TapeSlap>

                    {/* White Inner Photo */}
                    <div className="bg-light-surface p-gutter-xs md:p-gutter-md flex items-center justify-center h-40 md:h-auto md:aspect-square overflow-hidden">
                      <PortfolioImage
                        slot="aboutPhoto"
                        src={images.aboutPhoto}
                        fallback={
                          <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:gap-gutter-sm p-gutter-sm md:p-gutter-md text-center">
                            <MaterialIcon
                              name="image"
                              className="text-primary text-headline-md md:text-headline-lg"
                            />
                            <span
                              className="md:hidden font-label text-label-sm text-light-on-surface-variant"
                              data-design-text-token="label-sm"
                            >
                              Foto / Maskot
                            </span>
                            <span
                              className="hidden md:inline font-label text-label-lg text-light-on-surface-variant"
                              data-design-text-token="label-lg"
                            >
                              Placeholder Foto / Maskot
                            </span>
                          </div>
                        }
                      />
                    </div>

                    <div className="pt-gutter-xs md:pt-gutter-md md:pb-gutter-xs text-center">
                      <p
                        className="font-headline text-title-md md:text-headline-md text-on-primary"
                        data-design-text-token="headline-md"
                      >
                        Arif Murdiansyah
                      </p>
                    </div>
                  </div>
                </PolaroidReveal>
              </div>
            </div>

            {/* Bio Copy (Third on mobile, bottom-right on desktop) */}
            <div className="order-3 md:order-none md:col-start-6 md:col-span-7 md:row-start-2 md:self-start flex flex-col gap-gutter-sm md:gap-gutter-md max-w-prose">
              <EditorialCopyReveal stagger={0.04}>
                <p
                  className="font-body text-body-md md:text-body-lg lg:text-[19px] lg:leading-[32px] text-light-on-surface text-pretty"
                  data-design-text-token="body-lg"
                >
                  Saya mahasiswa Sistem dan Teknologi Informasi Universitas Negeri Jakarta yang fokus di pengembangan perangkat lunak, dengan ketertarikan pada AI dan cyber security. Saya punya pengalaman sebagai frontend developer dan bersertifikasi BNSP Asisten Pemrogram Junior.
                </p>
              </EditorialCopyReveal>
              <EditorialCopyReveal stagger={0.07}>
                <p
                  className="font-body text-body-md md:text-body-lg lg:text-[19px] lg:leading-[32px] text-light-on-surface text-pretty"
                  data-design-text-token="body-lg"
                >
                  Di luar coding, saya juga suka berkreasi di bidang visual lewat video editing dan desain menggunakan CapCut dan Canva, serta terus belajar mengembangkan kedua sisi ini bersama komunitas.
                </p>
              </EditorialCopyReveal>
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 3: MY SKILL HIGHLIGHTS */}
        <ScrollSection
          id="highlights"
          className="relative overflow-hidden py-20 md:py-28 bg-light-surface border-t border-light-surface-container min-h-[100svh] md:min-h-[92svh] scroll-mt-16 flex flex-col justify-center"
        >
          {/* Subtle Desktop Scrapbook Accents */}
          <TapeSlap
            baseRotate={-10}
            stagger={0.06}
            className="hidden md:block absolute left-10 bottom-14 w-24 h-6 bg-tape-grey/80 shadow-sm pointer-events-none"
          >
            <span className="sr-only" />
          </TapeSlap>
          <TapeSlap
            stagger={0.08}
            className="hidden md:block absolute left-12 top-14 pointer-events-none opacity-80"
          >
            <svg className="w-24 h-10" viewBox="0 0 120 48" aria-hidden="true">
              <path
                d="M6 34 Q 36 8, 68 26 T 114 14"
                fill="none"
                stroke="#F5C518"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </TapeSlap>

          <div className="relative z-10 max-w-6xl mx-auto w-full px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
            {/* Left: Headline + 2 Skill Columns */}
            <div className="md:col-span-6 flex flex-col gap-gutter-lg md:gap-gutter-xl">
              <StickerReveal className="pb-2 md:pb-0">
                <h2
                  className="font-display font-extrabold tracking-[-1.2px] text-[44px] leading-[1.18] md:text-display-lg lg:text-[72px] lg:leading-[1.06] text-on-primary sticker-red md:leading-tight"
                  data-design-text-token="display-lg"
                >
                  my skill
                  <br />
                  highlights
                </h2>
              </StickerReveal>

              <div className="grid grid-cols-2 gap-gutter-sm md:gap-gutter-lg items-start">
                <EditorialCopyReveal stagger={0.04}>
                  <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                    <h3
                      className="font-title text-label-lg md:text-title-md lg:text-[22px] lg:leading-[30px] text-secondary"
                      data-design-text-token="title-md"
                    >
                      Graphic Design
                    </h3>
                    <p
                      className="font-body text-body-md lg:text-[16px] lg:leading-[27px] text-light-on-surface text-pretty"
                      data-design-text-token="body-md"
                    >
                      Membuat desain visual sederhana menggunakan Canva, seperti poster dan template. Masih dalam tahap belajar dan terus mengembangkan kemampuan.
                    </p>
                  </div>
                </EditorialCopyReveal>

                <EditorialCopyReveal stagger={0.07}>
                  <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                    <h3
                      className="font-title text-label-lg md:text-title-md lg:text-[22px] lg:leading-[30px] text-secondary"
                      data-design-text-token="title-md"
                    >
                      Social Media Design
                    </h3>
                    <p
                      className="font-body text-body-md lg:text-[16px] lg:leading-[27px] text-light-on-surface text-pretty"
                      data-design-text-token="body-md"
                    >
                      Memiliki keterampilan video editing menggunakan CapCut, dengan fokus pada penyampaian pesan yang menarik dan mudah dipahami melalui visual yang sederhana namun efektif.
                    </p>
                  </div>
                </EditorialCopyReveal>
              </div>
            </div>

            {/* Right: Cobalt Framed Web Development Card */}
            <div className="md:col-span-6 relative flex justify-center">
              <PaperBackingParallax className="hidden md:block absolute -right-4 -bottom-5 w-80 h-72 grid-paper-pattern border border-light-outline -z-0" />

              <div className="relative w-full md:max-w-lg">
                <TapeSlap
                  stagger={0.06}
                  className="absolute -left-3 top-4 md:-left-4 md:top-8 z-20 pointer-events-none"
                >
                  <svg
                    className="w-8 h-8 md:w-12 md:h-12"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                  >
                    <use href="#star-4-red" />
                  </svg>
                </TapeSlap>

                <TapeSlap
                  stagger={0.09}
                  className="hidden md:block absolute -right-4 bottom-24 z-20 pointer-events-none"
                >
                  <svg className="w-12 h-12" viewBox="0 0 64 64" aria-hidden="true">
                    <use href="#star-4-red" />
                  </svg>
                </TapeSlap>

                <PolaroidReveal stagger={0.04} className="relative z-10">
                  <article
                    data-component-id="card-filled"
                    data-component-type="card"
                    data-component-variant="filled"
                    className="bg-primary text-on-primary p-gutter-md shadow-xl w-full flex flex-col gap-gutter-sm md:gap-gutter-md"
                  >
                    <div className="bg-light-surface p-gutter-xs md:p-gutter-md flex items-center justify-center h-32 md:h-72 overflow-hidden">
                      <PortfolioImage
                        slot="highlightsWebdev"
                        src={images.highlightsWebdev}
                        fallback={
                          <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:gap-gutter-sm p-gutter-sm md:p-gutter-md text-center">
                            <MaterialIcon
                              name="code"
                              className="text-primary text-headline-md md:text-headline-lg"
                            />
                            <span
                              className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant"
                              data-design-text-token="label-lg"
                            >
                              Placeholder Ilustrasi Web Dev
                            </span>
                          </div>
                        }
                      />
                    </div>
                    <div className="md:p-gutter-sm flex flex-col gap-gutter-xs">
                      <h3
                        className="font-title text-title-md lg:text-[22px] text-on-primary"
                        data-design-text-token="title-md"
                      >
                        Web Development
                      </h3>
                      <p
                        className="font-body text-body-md lg:text-[16px] lg:leading-[26px] text-on-primary text-pretty"
                        data-design-text-token="body-md"
                      >
                        Membangun antarmuka web dengan Next.js dan Tailwind CSS, serta terbiasa memanfaatkan AI sebagai alat bantu dalam proses coding.
                      </p>
                    </div>
                  </article>
                </PolaroidReveal>
              </div>
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 4: QUOTE BANNER ("creativity starts with curiosity") */}
        <ScrollSection className="relative overflow-hidden bg-locker-slate py-gutter-xl md:py-28 min-h-[100svh] md:min-h-[92svh] flex flex-col items-center justify-center">
          <LockerBackdropParallax />

          {/* Yellow Loopy Arrows SVG (Desktop/Tablet) */}
          <LoopyArrowDraw
            className="hidden md:block absolute left-0 top-6 w-52 h-44 lg:w-64 lg:h-52 pointer-events-none z-10"
            viewBox="0 0 220 180"
            d="M10 10 C 40 90, 120 90, 110 45 C 100 10, 45 45, 70 105 C 90 150, 160 150, 195 130"
            arrowPoints="195,130 180,124 185,142"
          />
          <LoopyArrowDraw
            className="hidden md:block absolute right-4 bottom-4 w-56 h-44 lg:w-68 lg:h-52 pointer-events-none z-10"
            viewBox="0 0 220 180"
            d="M210 170 C 170 90, 90 100, 110 140 C 125 165, 170 130, 130 70 C 95 20, 40 30, 15 45"
            arrowPoints="15,45 30,38 26,56"
          />

          <div className="relative z-10 max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-sm md:gap-gutter-md">
            <h2 className="sr-only">Filosofi Kreatif</h2>

            <TapeSlap baseRotate={3} stagger={0.02}>
              <span
                data-component-id="badge-personal"
                data-component-type="badge"
                data-component-variant="status"
                role="status"
                className="inline-block px-gutter-md py-gutter-xs bg-tape-grey text-primary font-label text-label-sm md:text-label-lg shadow-md rounded-sm tracking-wider"
              >
                <span data-design-text-token="label-lg">PERSONAL</span>
              </span>
            </TapeSlap>

            <div className="relative inline-block">
              <TapeSlap
                stagger={0.06}
                className="absolute -right-4 top-2 md:-right-12 md:top-6 z-20 pointer-events-none"
              >
                <svg
                  className="w-8 h-8 md:w-14 md:h-14 lg:w-18 lg:h-18"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <use href="#star-4-blue" />
                </svg>
              </TapeSlap>

              <TapeSlap
                stagger={0.08}
                className="absolute -left-4 bottom-0 md:-left-12 md:bottom-2 z-20 pointer-events-none"
              >
                <svg
                  className="w-9 h-9 md:w-16 md:h-16 lg:w-20 lg:h-20"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <use href="#star-4-yellow" />
                </svg>
              </TapeSlap>

              <StickerReveal stagger={0.03}>
                <blockquote
                  className="font-display text-display-lg md:text-display-xl lg:text-[84px] lg:leading-[1.06] xl:text-[96px] text-secondary sticker-white leading-tight"
                  data-design-text-token="display-xl"
                >
                  &ldquo;creativity
                  <br />
                  starts with
                  <br />
                  curiosity&rdquo;
                </blockquote>
              </StickerReveal>

              {/* Yellow Mouse Cursor Click Accessory */}
              <TapeSlap
                stagger={0.1}
                className="absolute left-1/2 -translate-x-2 md:-translate-x-4 top-1/2 md:translate-y-2 z-30 pointer-events-none"
              >
                <svg
                  className="w-7 h-7 md:w-10 md:h-10 lg:w-12 lg:h-12"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    d="M12 6 L34 22 L23 25 L28 36 L22 39 L17 28 L10 34 Z"
                    fill="#F5C518"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <line
                    className="hidden md:block"
                    x1="6"
                    y1="6"
                    x2="10"
                    y2="10"
                    stroke="#F5C518"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    className="hidden md:block"
                    x1="12"
                    y1="2"
                    x2="12"
                    y2="6"
                    stroke="#F5C518"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <line
                    className="hidden md:block"
                    x1="2"
                    y1="12"
                    x2="6"
                    y2="12"
                    stroke="#F5C518"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </TapeSlap>
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 5: CREATIVE PROJECTS */}
        <ScrollSection
          id="projects"
          className="relative overflow-hidden py-20 md:py-28 bg-light-surface min-h-[100svh] md:min-h-[92svh] scroll-mt-16 flex flex-col justify-center"
        >
          {/* Subtle Desktop Scrapbook Accents (Filmstrip timeline ticks & torn grid corner) */}
          <PaperBackingParallax className="hidden md:block absolute -left-8 bottom-12 w-44 h-36 grid-paper-pattern border border-light-outline/80 -rotate-3 opacity-75 pointer-events-none" />
          <TapeSlap
            stagger={0.07}
            className="hidden md:block absolute right-10 top-12 pointer-events-none opacity-75"
          >
            <svg className="w-36 h-10" viewBox="0 0 180 44" aria-hidden="true">
              <rect
                x="2"
                y="2"
                width="176"
                height="40"
                rx="4"
                fill="none"
                stroke="#D9E2FF"
                strokeWidth="2"
              />
              <line
                x1="20"
                y1="2"
                x2="20"
                y2="14"
                stroke="#004AAD"
                strokeOpacity="0.25"
                strokeWidth="2"
              />
              <line
                x1="45"
                y1="2"
                x2="45"
                y2="20"
                stroke="#004AAD"
                strokeOpacity="0.35"
                strokeWidth="2"
              />
              <line
                x1="70"
                y1="2"
                x2="70"
                y2="14"
                stroke="#004AAD"
                strokeOpacity="0.25"
                strokeWidth="2"
              />
              <line
                x1="95"
                y1="2"
                x2="95"
                y2="24"
                stroke="#B82124"
                strokeOpacity="0.45"
                strokeWidth="2.5"
              />
              <line
                x1="120"
                y1="2"
                x2="120"
                y2="14"
                stroke="#004AAD"
                strokeOpacity="0.25"
                strokeWidth="2"
              />
              <line
                x1="145"
                y1="2"
                x2="145"
                y2="20"
                stroke="#004AAD"
                strokeOpacity="0.35"
                strokeWidth="2"
              />
              <rect x="26" y="26" width="54" height="8" rx="2" fill="#D9E2FF" />
              <rect x="88" y="26" width="72" height="8" rx="2" fill="#FFDAD6" />
            </svg>
          </TapeSlap>

          <div className="relative z-10 max-w-6xl mx-auto w-full px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
            {/* Top row: Title + 2 Descriptions */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
              <div className="md:col-span-5 pb-2 md:pb-0">
                <StickerReveal>
                  <h2
                    className="font-display font-extrabold tracking-[-1.2px] text-[44px] leading-[1.18] md:text-display-lg lg:text-[72px] lg:leading-[1.06] text-on-primary sticker-blue md:leading-tight"
                    data-design-text-token="display-lg"
                  >
                    creative
                    <br />
                    projects
                  </h2>
                </StickerReveal>
              </div>

              <div className="md:col-span-7 grid grid-cols-2 gap-gutter-md md:gap-gutter-lg items-start">
                <EditorialCopyReveal stagger={0.04}>
                  <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                    <h3
                      className="font-title text-title-md lg:text-[22px] text-secondary"
                      data-design-text-token="title-md"
                    >
                      Video Editing
                    </h3>
                    <p
                      className="font-body text-body-md lg:text-[16px] lg:leading-[27px] text-light-on-surface text-pretty"
                      data-design-text-token="body-md"
                    >
                      Mengedit video menggunakan CapCut, mulai dari pemotongan klip hingga penyusunan timeline menjadi konten yang siap ditonton
                    </p>
                  </div>
                </EditorialCopyReveal>

                <EditorialCopyReveal stagger={0.07}>
                  <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                    <h3
                      className="font-title text-title-md lg:text-[22px] text-secondary"
                      data-design-text-token="title-md"
                    >
                      Graphic Design
                    </h3>
                    <p
                      className="font-body text-body-md lg:text-[16px] lg:leading-[27px] text-light-on-surface text-pretty"
                      data-design-text-token="body-md"
                    >
                      Membuat desain grafis untuk kebutuhan konten, seperti banner &ldquo;The Lab PK Broadcast&rdquo;, dengan tata letak dan visual yang menarik
                    </p>
                  </div>
                </EditorialCopyReveal>
              </div>
            </div>

            {/* Bottom row: 2 Interactive Visual Project Cards + Fragile Tape */}
            <div className="relative grid grid-cols-2 gap-gutter-sm md:gap-gutter-lg items-stretch">
              <PolaroidReveal stagger={0.04} className="h-full">
                <button
                  type="button"
                  data-project-trigger="video"
                  aria-label="Perbesar preview Video Editing"
                  onClick={(e) => openPreview('video', e)}
                  className="relative w-full h-full bg-primary p-gutter-xs md:p-gutter-md shadow-lg md:shadow-xl flex flex-col text-left hover:-translate-y-1 active:scale-95 md:active:scale-[0.98] transition-transform duration-sticker-hover ease-sticker-hover"
                >
                  <TapeSlap
                    stagger={0.07}
                    className="absolute -left-3 bottom-3 md:-left-6 md:bottom-12 z-20 pointer-events-none"
                  >
                    <svg
                      className="w-7 h-7 md:w-12 md:h-12"
                      viewBox="0 0 64 64"
                      aria-hidden="true"
                    >
                      <use href="#star-4-red" />
                    </svg>
                  </TapeSlap>

                  <div className="w-full h-28 sm:h-40 md:h-72 bg-light-surface p-gutter-xs md:p-gutter-sm overflow-hidden flex items-center justify-center">
                    <PortfolioImage
                      slot="projectVideo"
                      src={images.projectVideo}
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:gap-gutter-sm p-gutter-xs md:p-gutter-md text-center">
                          <MaterialIcon
                            name="movie"
                            className="text-primary text-title-md md:text-headline-lg"
                          />
                          <span
                            className="md:hidden font-label text-label-sm text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Video Editing
                          </span>
                          <span
                            className="hidden md:inline font-label text-label-lg text-light-on-surface-variant"
                            data-design-text-token="label-lg"
                          >
                            Placeholder Video Editing (CapCut)
                          </span>
                        </div>
                      }
                    />
                  </div>
                </button>
              </PolaroidReveal>

              {/* Center Fragile Tape */}
              <TapeSlap
                baseRotate={12}
                stagger={0.09}
                className="absolute left-1/2 -translate-x-1/2 -bottom-2 md:bottom-4 z-30 pointer-events-none"
              >
                <span
                  data-component-id="badge-status-projects"
                  data-component-type="badge"
                  data-component-variant="status"
                  role="status"
                  className="inline-block px-gutter-sm md:px-gutter-md py-gutter-xs bg-tape-blue text-on-primary font-label text-label-sm md:text-label-lg shadow-lg rounded-sm"
                >
                  <span data-design-text-token="label-lg">Fragile</span>
                </span>
              </TapeSlap>

              <PolaroidReveal stagger={0.07} className="h-full">
                <button
                  type="button"
                  data-project-trigger="design"
                  aria-label="Perbesar preview Graphic Design"
                  onClick={(e) => openPreview('design', e)}
                  className="relative w-full h-full bg-locker-slate p-gutter-xs md:p-gutter-md shadow-lg md:shadow-xl flex flex-col text-left hover:-translate-y-1 active:scale-95 md:active:scale-[0.98] transition-transform duration-sticker-hover ease-sticker-hover"
                >
                  <TapeSlap
                    stagger={0.1}
                    className="absolute -right-3 top-2 md:-right-6 md:top-6 z-20 pointer-events-none"
                  >
                    <svg
                      className="w-7 h-7 md:w-12 md:h-12"
                      viewBox="0 0 64 64"
                      aria-hidden="true"
                    >
                      <use href="#star-4-red" />
                    </svg>
                  </TapeSlap>

                  <div className="w-full h-28 sm:h-40 md:h-72 bg-light-surface p-gutter-xs md:p-gutter-sm overflow-hidden flex items-center justify-center">
                    <PortfolioImage
                      slot="projectBanner"
                      src={images.projectBanner}
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:gap-gutter-sm p-gutter-xs md:p-gutter-md text-center">
                          <MaterialIcon
                            name="palette"
                            className="text-primary text-title-md md:text-headline-lg"
                          />
                          <span
                            className="md:hidden font-label text-label-sm text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Banner Broadcast
                          </span>
                          <span
                            className="hidden md:inline font-label text-label-lg text-light-on-surface-variant"
                            data-design-text-token="label-lg"
                          >
                            Placeholder Banner &ldquo;The Lab PK Broadcast&rdquo;
                          </span>
                        </div>
                      }
                    />
                  </div>
                </button>
              </PolaroidReveal>
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 6: PERSONAL GROWTH */}
        <ScrollSection
          id="growth"
          className="relative py-20 md:py-28 bg-light-surface border-t border-light-surface-container overflow-hidden min-h-[100svh] md:min-h-[92svh] scroll-mt-16 flex flex-col justify-center"
        >
          {/* Subtle Desktop Notebook Margin Holes + Yellow Star Accent */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col items-center justify-center gap-16 absolute left-5 inset-y-12 pointer-events-none opacity-60"
          >
            <span className="w-4 h-4 rounded-full bg-light-surface-container border border-light-outline" />
            <span className="w-4 h-4 rounded-full bg-light-surface-container border border-light-outline" />
            <span className="w-4 h-4 rounded-full bg-light-surface-container border border-light-outline" />
            <span className="w-4 h-4 rounded-full bg-light-surface-container border border-light-outline" />
          </div>
          <TapeSlap
            stagger={0.08}
            className="hidden md:block absolute right-12 top-14 pointer-events-none"
          >
            <svg
              className="w-9 h-9 opacity-85"
              viewBox="0 0 64 64"
              aria-hidden="true"
            >
              <use href="#star-4-yellow" />
            </svg>
          </TapeSlap>

          <div className="relative z-10 max-w-6xl mx-auto w-full px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 md:grid-rows-[auto_1fr] gap-gutter-lg md:gap-x-gutter-xl md:gap-y-gutter-lg md:items-center">
            {/* Heading (First on mobile, top-right on desktop) */}
            <div className="order-1 md:order-none md:col-start-7 md:col-span-6 md:row-start-1 md:self-end pb-2 md:pb-0">
              <StickerReveal>
                <h2
                  className="font-display font-extrabold tracking-[-1.2px] text-[44px] leading-[1.18] md:text-display-lg lg:text-[72px] lg:leading-[1.06] text-on-primary sticker-blue md:leading-tight"
                  data-design-text-token="display-lg"
                >
                  personal
                  <br />
                  growth
                </h2>
              </StickerReveal>
            </div>

            {/* 2 Cobalt Framed Cards (Second on mobile, left span on desktop) */}
            <div className="order-2 md:order-none md:col-start-1 md:col-span-6 md:row-start-1 md:row-span-2 md:self-center relative grid grid-cols-2 gap-gutter-sm md:gap-gutter-md">
              <PaperBackingParallax className="hidden md:block absolute -left-4 -bottom-4 w-72 h-64 grid-paper-pattern border border-light-outline -z-0" />

              <TapeSlap
                stagger={0.06}
                className="hidden md:block absolute -left-6 top-10 z-20 pointer-events-none"
              >
                <svg className="w-12 h-12" viewBox="0 0 64 64" aria-hidden="true">
                  <use href="#star-4-red" />
                </svg>
              </TapeSlap>

              {/* Card 1: Foto Kampus */}
              <PolaroidReveal stagger={0.04} className="relative z-10">
                <div className="bg-primary p-gutter-xs md:p-gutter-sm shadow-lg md:shadow-xl">
                  <div className="w-full h-36 sm:h-48 md:h-80 lg:h-96 bg-light-surface p-gutter-xs md:p-gutter-sm overflow-hidden">
                    <PortfolioImage
                      slot="growthCampus"
                      src={images.growthCampus}
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:gap-gutter-sm p-gutter-xs md:p-gutter-md text-center">
                          <MaterialIcon
                            name="photo_camera"
                            className="text-primary text-title-md md:text-headline-lg"
                          />
                          <span
                            className="font-label text-label-sm md:text-label-lg text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Foto Kampus
                          </span>
                        </div>
                      }
                    />
                  </div>
                </div>
              </PolaroidReveal>

              {/* Card 2: Ilustrasi Personal */}
              <PolaroidReveal stagger={0.07} className="relative z-10">
                <div className="relative bg-primary p-gutter-xs md:p-gutter-sm shadow-lg md:shadow-xl">
                  <TapeSlap
                    baseRotate={6}
                    stagger={0.09}
                    className="absolute -top-3 -right-1 md:-top-4 md:-right-4 z-20"
                  >
                    <span
                      data-component-id="badge-personal-growth"
                      data-component-type="badge"
                      data-component-variant="status"
                      role="status"
                      className="inline-block px-gutter-sm md:px-gutter-md py-gutter-xs bg-tape-grey text-secondary font-label text-label-sm md:text-label-lg shadow-md rounded-sm"
                    >
                      <span data-design-text-token="label-lg">PERSONAL</span>
                    </span>
                  </TapeSlap>

                  <TapeSlap
                    stagger={0.1}
                    className="hidden md:block absolute -right-5 bottom-8 z-20 pointer-events-none"
                  >
                    <svg className="w-12 h-12" viewBox="0 0 64 64" aria-hidden="true">
                      <use href="#star-4-red" />
                    </svg>
                  </TapeSlap>

                  <div className="w-full h-36 sm:h-48 md:h-80 lg:h-96 bg-light-surface flex items-center justify-center p-gutter-xs md:p-gutter-sm overflow-hidden">
                    <PortfolioImage
                      slot="growthPersonal"
                      src={images.growthPersonal}
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:gap-gutter-sm p-gutter-xs md:p-gutter-md text-center">
                          <MaterialIcon
                            name="image"
                            className="text-primary text-title-md md:text-headline-lg"
                          />
                          <span
                            className="md:hidden font-label text-label-sm text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Ilustrasi
                          </span>
                          <span
                            className="hidden md:inline font-label text-label-lg text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Ilustrasi Personal
                          </span>
                        </div>
                      }
                    />
                  </div>
                </div>
              </PolaroidReveal>
            </div>

            {/* Growth Copy + Lanyard SVG (Third on mobile, bottom-right on desktop) */}
            <div className="order-3 md:order-none md:col-start-7 md:col-span-6 md:row-start-2 md:self-start flex flex-col gap-gutter-lg">
              <EditorialCopyReveal stagger={0.04}>
                <p
                  className="font-body text-body-md md:text-body-lg lg:text-[19px] lg:leading-[32px] text-light-on-surface max-w-prose text-pretty"
                  data-design-text-token="body-lg"
                >
                  Seiring waktu, saya terus mengembangkan kemampuan di bidang coding dan desain visual, serta belajar lebih terbuka terhadap hal-hal baru seperti AI dan cyber security. Proses ini mengajarkan saya untuk lebih percaya diri bereksplorasi, meski masih dalam tahap belajar di banyak bidang
                </p>
              </EditorialCopyReveal>

              {/* Blue Lanyard + Blank Badge SVG (Desktop/Tablet) */}
              <PolaroidReveal
                stagger={0.08}
                className="hidden md:flex justify-end pt-gutter-md"
              >
                <svg viewBox="0 0 220 90" className="w-56 h-24" aria-hidden="true">
                  <rect
                    x="10"
                    y="18"
                    width="110"
                    height="62"
                    rx="6"
                    transform="rotate(-10 65 49)"
                    fill="#E2E4E9"
                    stroke="#C5C6CE"
                    strokeWidth="2"
                  />
                  <path d="M122 44 L220 18" stroke="#1D4E9E" strokeWidth="14" />
                  <path d="M150 86 L220 52" stroke="#1D4E9E" strokeWidth="14" />
                  <circle cx="122" cy="44" r="6" fill="#8F9098" />
                </svg>
              </PolaroidReveal>
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 7: MY SKILLS (4 Polaroid Cards on Locker) */}
        <ScrollSection
          id="skills"
          className="relative overflow-hidden bg-locker-slate py-20 md:py-28 min-h-[100svh] md:min-h-[92svh] scroll-mt-16 flex flex-col justify-center"
        >
          <LockerBackdropParallax />

          <div className="relative z-10 max-w-6xl mx-auto w-full px-gutter-md md:px-gutter-lg flex flex-col items-center gap-gutter-lg md:gap-gutter-xl">
            <StickerReveal>
              <h2
                className="font-display text-display-lg lg:text-[76px] lg:leading-[1.05] text-primary sticker-white text-center leading-none md:leading-tight"
                data-design-text-token="display-lg"
              >
                My skills
              </h2>
            </StickerReveal>

            <div className="relative w-full grid grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
              {SKILL_CARDS.map((card) => (
                <PolaroidReveal
                  key={card.title}
                  stagger={card.stagger}
                  className="h-full"
                >
                  <div
                    className={`${card.tiltClass} transition-transform duration-sticker-hover ease-sticker-hover h-full`}
                  >
                    <article
                      data-component-id="card-elevated"
                      data-component-type="card"
                      data-component-variant="elevated"
                      className="relative h-full bg-light-surface p-gutter-sm md:p-gutter-md pb-gutter-md md:pb-gutter-lg shadow-xl md:shadow-2xl flex flex-col gap-gutter-sm md:gap-gutter-md"
                    >
                      {card.hasLeftStar && (
                        <TapeSlap
                          stagger={0.06}
                          className="hidden md:block absolute -left-5 top-10 z-20 pointer-events-none"
                        >
                          <svg
                            className="w-10 h-10"
                            viewBox="0 0 64 64"
                            aria-hidden="true"
                          >
                            <use href="#star-4-red" />
                          </svg>
                        </TapeSlap>
                      )}

                      {card.hasFragileTape && (
                        <TapeSlap
                          baseRotate={6}
                          stagger={0.09}
                          className="hidden lg:inline-block absolute -top-4 -left-10 z-20"
                        >
                          <span
                            data-component-id="badge-status-skills"
                            data-component-type="badge"
                            data-component-variant="status"
                            role="status"
                            className="inline-block px-gutter-md py-gutter-xs bg-tape-blue text-on-primary font-label text-label-lg shadow-md rounded-sm"
                          >
                            <span data-design-text-token="label-lg">
                              Fragile
                            </span>
                          </span>
                        </TapeSlap>
                      )}

                      {card.hasRightStar && (
                        <TapeSlap
                          stagger={0.1}
                          className="hidden md:block absolute -right-5 bottom-8 z-20 pointer-events-none"
                        >
                          <svg
                            className="w-10 h-10"
                            viewBox="0 0 64 64"
                            aria-hidden="true"
                          >
                            <use href="#star-4-red" />
                          </svg>
                        </TapeSlap>
                      )}

                      <div className="w-full h-24 sm:h-36 md:h-52 overflow-hidden">
                        <PortfolioImage
                          slot={card.slot}
                          src={images[card.slot]}
                          fallback={
                            <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs p-gutter-xs md:p-gutter-sm text-center">
                              <MaterialIcon
                                name={card.icon}
                                className="text-primary text-title-md md:text-headline-lg"
                              />
                              <span
                                className="md:hidden font-label text-label-sm text-light-on-surface-variant"
                                data-design-text-token="label-sm"
                              >
                                {card.mobileLabel}
                              </span>
                              <span
                                className="hidden md:inline font-label text-label-sm lg:text-label-lg text-light-on-surface-variant"
                                data-design-text-token="label-sm"
                              >
                                {card.desktopLabel}
                              </span>
                            </div>
                          }
                        />
                      </div>

                      <header className="text-center mt-auto">
                        <h3
                          className="font-title text-label-lg md:text-title-md lg:text-[22px] text-primary"
                          data-design-text-token="title-md"
                        >
                          {card.title}
                        </h3>
                      </header>
                    </article>
                  </div>
                </PolaroidReveal>
              ))}
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 8: MY CERTIFICATIONS */}
        <ScrollSection
          id="certifications"
          className="relative overflow-hidden py-20 md:py-28 bg-light-surface min-h-[100svh] md:min-h-[92svh] scroll-mt-16 flex flex-col justify-center"
        >
          {/* Subtle Desktop Scrapbook Accents (Stamped ribbon corner + cobalt tape strip) */}
          <TapeSlap
            stagger={0.07}
            className="hidden md:block absolute right-12 top-12 pointer-events-none opacity-65"
          >
            <svg
              className="w-14 h-14 text-primary-container"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              aria-hidden="true"
            >
              <circle cx="32" cy="24" r="16" />
              <path
                d="M23 38 L18 58 L32 51 L46 58 L41 38"
                strokeLinejoin="round"
              />
            </svg>
          </TapeSlap>
          <TapeSlap
            baseRotate={-14}
            stagger={0.09}
            className="hidden md:block absolute left-10 bottom-12 w-24 h-6 bg-tape-blue/15 rounded-sm pointer-events-none"
          >
            <span className="sr-only" />
          </TapeSlap>

          <div className="relative z-10 max-w-6xl mx-auto w-full px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 md:grid-rows-[auto_auto] gap-gutter-lg md:gap-x-gutter-xl md:gap-y-gutter-xl md:items-center">
            {/* Heading (First on mobile, top-right on desktop) */}
            <div className="order-1 md:order-none md:col-start-7 md:col-span-6 md:row-start-1 md:self-end flex flex-col gap-gutter-xs pb-2 md:pb-0">
              <StickerReveal>
                <h2
                  className="font-display text-display-lg lg:text-[72px] text-on-primary sticker-blue leading-none"
                  data-design-text-token="display-lg"
                >
                  My
                </h2>
                <p
                  className="font-display text-headline-lg lg:text-[48px] text-on-primary sticker-red leading-none mt-2"
                  data-design-text-token="headline-lg"
                >
                  Certifications
                </p>
              </StickerReveal>
            </div>

            {/* Certificate 1: Juara 1 Content Creator (Second on mobile, top-left on desktop) */}
            <div className="order-2 md:order-none md:col-start-1 md:col-span-6 md:row-start-1 md:self-center relative">
              <PaperBackingParallax className="hidden md:block absolute -left-4 -bottom-4 w-72 h-56 grid-paper-pattern border border-light-outline -z-0" />

              <TapeSlap
                stagger={0.06}
                className="hidden md:block absolute -left-6 top-8 z-20 pointer-events-none"
              >
                <svg className="w-12 h-12" viewBox="0 0 64 64" aria-hidden="true">
                  <use href="#star-4-red" />
                </svg>
              </TapeSlap>

              <TapeSlap
                baseRotate={-6}
                stagger={0.08}
                className="hidden md:block absolute -bottom-3 -right-4 z-20"
              >
                <span
                  data-component-id="badge-personal-cert"
                  data-component-type="badge"
                  data-component-variant="status"
                  role="status"
                  className="inline-block px-gutter-md py-gutter-xs bg-tape-grey text-secondary font-label text-label-lg shadow-md rounded-sm"
                >
                  <span data-design-text-token="label-lg">PERSONAL</span>
                </span>
              </TapeSlap>

              <PolaroidReveal stagger={0.04} className="relative z-10">
                <button
                  type="button"
                  data-component-id="card-interactive"
                  data-component-type="card"
                  data-component-variant="interactive"
                  aria-label="Lihat detail Sertifikat Juara 1 Content Creator"
                  onClick={(e) => openPreview('cert-creator', e)}
                  className="w-full block bg-light-surface border-4 md:border-8 border-primary shadow-lg md:shadow-xl p-gutter-xs md:p-gutter-md text-left hover:-translate-y-1 active:scale-[0.99] transition-transform duration-sticker-hover ease-sticker-hover"
                >
                  <div className="w-full h-28 sm:h-40 md:h-60 overflow-hidden">
                    <PortfolioImage
                      slot="certCreator"
                      src={images.certCreator}
                      fit="contain"
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:gap-gutter-sm p-gutter-sm md:p-gutter-md text-center">
                          <MaterialIcon
                            name="workspace_premium"
                            className="text-primary text-headline-md md:text-headline-lg"
                          />
                          <span
                            className="md:hidden font-label text-label-lg text-light-on-surface"
                            data-design-text-token="label-lg"
                          >
                            Sertifikat Juara 1 Content Creator
                          </span>
                          <span
                            className="hidden md:inline font-title text-title-md lg:text-[20px] text-light-on-surface"
                            data-design-text-token="title-md"
                          >
                            Placeholder Sertifikat Juara 1 Content Creator
                          </span>
                          <span
                            className="md:hidden font-body text-label-sm text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Festival Pelajar Berintegritas · Des 2024
                          </span>
                          <span
                            className="hidden md:inline font-body text-body-md lg:text-[16px] text-light-on-surface-variant"
                            data-design-text-token="body-md"
                          >
                            Festival Pelajar Berintegritas · Desember 2024
                          </span>
                        </div>
                      }
                    />
                  </div>
                </button>
              </PolaroidReveal>
            </div>

            {/* Certificate 2: AI Hackathon (Third on mobile, bottom-right on desktop) */}
            <div className="order-3 md:order-none md:col-start-7 md:col-span-6 md:row-start-2 md:self-start relative">
              <TapeSlap
                stagger={0.08}
                className="hidden md:block absolute -right-6 bottom-8 z-20 pointer-events-none"
              >
                <svg className="w-12 h-12" viewBox="0 0 64 64" aria-hidden="true">
                  <use href="#star-4-red" />
                </svg>
              </TapeSlap>

              <PolaroidReveal stagger={0.07} className="relative z-10">
                <button
                  type="button"
                  data-component-id="card-interactive-2"
                  data-component-type="card"
                  data-component-variant="interactive"
                  aria-label="Lihat detail Sertifikat AI Hackathon"
                  onClick={(e) => openPreview('cert-hackathon', e)}
                  className="w-full block bg-light-surface border-4 md:border-8 border-secondary shadow-lg md:shadow-xl p-gutter-xs md:p-gutter-md text-left hover:-translate-y-1 active:scale-[0.99] transition-transform duration-sticker-hover ease-sticker-hover"
                >
                  <div className="w-full h-28 sm:h-40 md:h-60 overflow-hidden">
                    <PortfolioImage
                      slot="certHackathon"
                      src={images.certHackathon}
                      fit="contain"
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:gap-gutter-sm p-gutter-sm md:p-gutter-md text-center">
                          <MaterialIcon
                            name="workspace_premium"
                            className="text-secondary text-headline-md md:text-headline-lg"
                          />
                          <span
                            className="md:hidden font-label text-label-lg text-light-on-surface"
                            data-design-text-token="label-lg"
                          >
                            Sertifikat AI Hackathon
                          </span>
                          <span
                            className="hidden md:inline font-title text-title-md lg:text-[20px] text-light-on-surface"
                            data-design-text-token="title-md"
                          >
                            Placeholder Sertifikat AI Hackathon
                          </span>
                          <span
                            className="md:hidden font-body text-label-sm text-light-on-surface-variant"
                            data-design-text-token="label-sm"
                          >
                            Juara Terbaik Software Dev · Technofest 2025
                          </span>
                          <span
                            className="hidden md:inline font-body text-body-md lg:text-[16px] text-light-on-surface-variant"
                            data-design-text-token="body-md"
                          >
                            Juara Terbaik Software Development · Technofest 2025
                          </span>
                        </div>
                      }
                    />
                  </div>
                </button>
              </PolaroidReveal>
            </div>

            {/* Certified Achievements Text (Fourth on mobile, bottom-left on desktop) */}
            <div className="order-4 md:order-none md:col-start-1 md:col-span-6 md:row-start-2 md:self-start">
              <EditorialCopyReveal stagger={0.05}>
                <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                  <MaterialIcon
                    name="workspace_premium"
                    className="hidden md:inline-block text-secondary text-headline-lg"
                  />
                  <h3
                    className="font-title text-title-md lg:text-[22px] text-secondary"
                    data-design-text-token="title-md"
                  >
                    Certified Achievements
                  </h3>
                  <p
                    className="font-body text-body-md lg:text-[17px] lg:leading-[29px] text-light-on-surface max-w-prose text-pretty"
                    data-design-text-token="body-md"
                  >
                    Beberapa sertifikasi yang telah saya peroleh sebagai bukti kompetensi di bidang pemrograman dan editing, di antaranya sertifikat Juara Terbaik Kategori Software Development dan sertifikat Juara 1 Lomba Content Creator.
                  </p>
                </div>
              </EditorialCopyReveal>
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 9: FUTURE PROJECTS */}
        <ScrollSection
          id="future"
          className="relative overflow-hidden py-20 md:py-28 bg-light-surface border-t border-light-surface-container min-h-[100svh] md:min-h-[92svh] scroll-mt-16 flex flex-col justify-center"
        >
          {/* Subtle Desktop Scrapbook Accents (Yellow curved directional arrow + corner scrap) */}
          <TapeSlap
            stagger={0.06}
            className="hidden md:block absolute left-10 top-12 pointer-events-none opacity-80"
          >
            <svg className="w-24 h-16" viewBox="0 0 110 72" aria-hidden="true">
              <path
                d="M12 10 C 30 48, 66 56, 94 36"
                fill="none"
                stroke="#F5C518"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <polygon points="96,35 84,33 90,46" fill="#F5C518" />
            </svg>
          </TapeSlap>
          <PaperBackingParallax className="hidden md:block absolute -left-8 bottom-8 w-40 h-28 grid-paper-pattern border border-light-outline/80 rotate-2 opacity-70 pointer-events-none" />
          <TapeSlap
            stagger={0.1}
            className="hidden md:block absolute right-10 bottom-12 pointer-events-none"
          >
            <svg
              className="w-8 h-8 opacity-85"
              viewBox="0 0 64 64"
              aria-hidden="true"
            >
              <use href="#star-4-blue" />
            </svg>
          </TapeSlap>

          <div className="relative z-10 max-w-6xl mx-auto w-full px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
            {/* Top row: Title + Intro + 2 Visual Frames */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
              <div className="md:col-span-5 flex flex-col gap-gutter-lg md:gap-gutter-md">
                <StickerReveal className="pb-2 md:pb-0">
                  <h2
                    className="font-display font-extrabold tracking-[-1.2px] text-[44px] leading-[1.18] md:text-display-lg lg:text-[72px] lg:leading-[1.06] text-on-primary sticker-blue md:leading-tight"
                    data-design-text-token="display-lg"
                  >
                    future
                    <br />
                    projects
                  </h2>
                </StickerReveal>

                <EditorialCopyReveal stagger={0.04}>
                  <p
                    className="font-body text-body-md md:text-body-lg lg:text-[18px] lg:leading-[30px] text-light-on-surface text-pretty"
                    data-design-text-token="body-lg"
                  >
                    Kedepannya, saya ingin terus mengembangkan kemampuan di bidang desain dan konten visual, agar bisa menghasilkan karya yang semakin kreatif dan berkualitas.
                  </p>
                </EditorialCopyReveal>
              </div>

              <div className="md:col-span-7 relative grid grid-cols-2 gap-gutter-sm md:gap-gutter-md">
                <PaperBackingParallax className="hidden md:block absolute -right-4 -bottom-4 w-56 h-56 grid-paper-pattern border border-light-outline -z-0" />

                <TapeSlap
                  baseRotate={12}
                  stagger={0.08}
                  className="hidden md:block absolute left-1/2 -translate-x-1/2 -top-4 z-20"
                >
                  <span
                    data-component-id="badge-status-future"
                    data-component-type="badge"
                    data-component-variant="status"
                    role="status"
                    className="inline-block px-gutter-md py-gutter-xs bg-tape-blue text-on-primary font-label text-label-lg shadow-md rounded-sm"
                  >
                    <span data-design-text-token="label-lg">Fragile</span>
                  </span>
                </TapeSlap>

                <TapeSlap
                  stagger={0.06}
                  className="hidden md:block absolute -left-5 bottom-4 z-20 pointer-events-none"
                >
                  <svg className="w-12 h-12" viewBox="0 0 64 64" aria-hidden="true">
                    <use href="#star-4-red" />
                  </svg>
                </TapeSlap>

                <TapeSlap
                  stagger={0.09}
                  className="hidden md:block absolute -right-4 top-6 z-20 pointer-events-none"
                >
                  <svg className="w-12 h-12" viewBox="0 0 64 64" aria-hidden="true">
                    <use href="#star-4-red" />
                  </svg>
                </TapeSlap>

                <PolaroidReveal stagger={0.04} className="relative z-10">
                  <div className="bg-primary p-gutter-xs md:p-gutter-sm shadow-md md:shadow-lg">
                    <div className="bg-light-surface h-24 sm:h-40 md:h-auto md:aspect-square flex items-center justify-center p-gutter-xs md:p-gutter-sm overflow-hidden">
                      <PortfolioImage
                        slot="futureKarya1"
                        src={images.futureKarya1}
                        fallback={
                          <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:p-gutter-sm text-center">
                            <MaterialIcon
                              name="image"
                              className="text-primary text-title-md md:text-headline-lg"
                            />
                            <span
                              className="md:hidden font-label text-label-sm text-light-on-surface-variant"
                              data-design-text-token="label-sm"
                            >
                              Karya 1
                            </span>
                            <span
                              className="hidden md:inline font-label text-label-sm lg:text-label-lg text-light-on-surface-variant"
                              data-design-text-token="label-sm"
                            >
                              Placeholder Karya 1
                            </span>
                          </div>
                        }
                      />
                    </div>
                  </div>
                </PolaroidReveal>

                <PolaroidReveal stagger={0.07} className="relative z-10">
                  <div className="bg-primary p-gutter-xs md:p-gutter-sm shadow-md md:shadow-lg">
                    <div className="bg-light-surface h-24 sm:h-40 md:h-auto md:aspect-square flex items-center justify-center p-gutter-xs md:p-gutter-sm overflow-hidden">
                      <PortfolioImage
                        slot="futureKarya2"
                        src={images.futureKarya2}
                        fallback={
                          <div className="w-full h-full bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-xs md:p-gutter-sm text-center">
                            <MaterialIcon
                              name="image"
                              className="text-primary text-title-md md:text-headline-lg"
                            />
                            <span
                              className="md:hidden font-label text-label-sm text-light-on-surface-variant"
                              data-design-text-token="label-sm"
                            >
                              Karya 2
                            </span>
                            <span
                              className="hidden md:inline font-label text-label-sm lg:text-label-lg text-light-on-surface-variant"
                              data-design-text-token="label-sm"
                            >
                              Placeholder Karya 2
                            </span>
                          </div>
                        }
                      />
                    </div>
                  </div>
                </PolaroidReveal>
              </div>
            </div>

            {/* Bottom row: 01, 02, 03 Goals */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg pt-gutter-xs">
              {FUTURE_GOALS.map((goal) => (
                <EditorialCopyReveal key={goal.num} stagger={goal.stagger}>
                  <article className="flex flex-row items-start md:flex-col gap-gutter-sm">
                    <span
                      data-component-id="badge-numeric"
                      data-component-type="badge"
                      data-component-variant="numeric"
                      role="status"
                      className="shrink-0 inline-flex items-center justify-center w-9 h-7 md:w-14 md:h-11 rounded-md bg-secondary text-on-secondary font-headline text-label-lg md:text-headline-md shadow-sm"
                    >
                      <span data-design-text-token="headline-md">
                        {goal.num}
                      </span>
                    </span>
                    <div className="flex flex-col md:gap-gutter-xs">
                      <h3
                        className="font-title text-title-md lg:text-[22px] text-secondary"
                        data-design-text-token="title-md"
                      >
                        {goal.title}
                      </h3>
                      <p
                        className="md:hidden font-body text-body-md text-light-on-surface text-pretty"
                        data-design-text-token="body-md"
                      >
                        {goal.mobileDesc}
                      </p>
                      <p
                        className="hidden md:block font-body text-body-md lg:text-[16px] lg:leading-[27px] text-light-on-surface text-pretty"
                        data-design-text-token="body-md"
                      >
                        {goal.desktopDesc}
                      </p>
                    </div>
                  </article>
                </EditorialCopyReveal>
              ))}
            </div>
          </div>
        </ScrollSection>

        {/* PAGE 10: CLOSING ("thanks!") */}
        <ScrollSection
          id="contact"
          mode="closing"
          className="relative overflow-hidden bg-locker-slate py-gutter-xl md:py-28 min-h-[100svh] md:min-h-[88svh] flex flex-col justify-center scroll-mt-14 md:scroll-mt-16"
        >
          <LockerBackdropParallax />

          <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-lg w-full flex flex-col items-center gap-gutter-lg md:gap-gutter-xl text-center">
            <div className="relative inline-block md:px-44 lg:px-56">
              <TapeSlap
                stagger={0.04}
                className="absolute -left-6 -top-2 md:left-36 lg:left-48 md:-top-2 z-30 pointer-events-none"
              >
                <svg
                  className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <use href="#star-4-red" />
                </svg>
              </TapeSlap>

              <TapeSlap
                stagger={0.07}
                className="absolute -right-6 -bottom-2 md:right-36 lg:right-48 md:-bottom-2 z-30 pointer-events-none"
              >
                <svg
                  className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <use href="#star-4-red" />
                </svg>
              </TapeSlap>

              {/* Left Mini Polaroid (Desktop/Tablet) */}
              <PolaroidReveal
                stagger={0.05}
                className="hidden md:block absolute left-0 top-0 z-10 w-32 lg:w-40"
              >
                <div className="bg-light-surface p-gutter-xs pb-gutter-md shadow-xl -rotate-6 hover:rotate-0 transition-transform duration-sticker-hover ease-sticker-hover">
                  <svg
                    className="w-8 h-4 lg:w-10 lg:h-5 mx-auto -mt-4 mb-1"
                    viewBox="0 0 72 34"
                    aria-hidden="true"
                  >
                    <use href="#metal-clip" />
                  </svg>
                  <div className="w-full aspect-square overflow-hidden">
                    <PortfolioImage
                      slot="thanksLeft"
                      src={images.thanksLeft}
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border border-dashed border-light-outline flex items-center justify-center">
                          <MaterialIcon
                            name="image"
                            className="text-primary text-title-md lg:text-headline-md"
                          />
                        </div>
                      }
                    />
                  </div>
                </div>
              </PolaroidReveal>

              {/* Right Mini Polaroid (Desktop/Tablet) */}
              <PolaroidReveal
                stagger={0.09}
                className="hidden md:block absolute right-0 -top-4 z-10 w-32 lg:w-40"
              >
                <div className="bg-light-surface p-gutter-xs pb-gutter-md shadow-xl rotate-6 hover:rotate-0 transition-transform duration-sticker-hover ease-sticker-hover">
                  <svg
                    className="w-8 h-4 lg:w-10 lg:h-5 mx-auto -mt-4 mb-1"
                    viewBox="0 0 72 34"
                    aria-hidden="true"
                  >
                    <use href="#metal-clip" />
                  </svg>
                  <div className="w-full aspect-square overflow-hidden">
                    <PortfolioImage
                      slot="thanksRight"
                      src={images.thanksRight}
                      fallback={
                        <div className="w-full h-full bg-light-surface-container border border-dashed border-light-outline flex items-center justify-center">
                          <MaterialIcon
                            name="image"
                            className="text-primary text-title-md lg:text-headline-md"
                          />
                        </div>
                      }
                    />
                  </div>
                </div>
              </PolaroidReveal>

              <StickerReveal>
                <h2
                  className="relative z-20 font-display text-display-lg md:text-display-xl lg:text-[96px] xl:text-[112px] text-primary sticker-white leading-none"
                  data-design-text-token="display-xl"
                >
                  thanks!
                </h2>
              </StickerReveal>
            </div>

            {/* 2 Action Buttons: Contact Me & GitHub */}
            <div className="w-full max-w-md md:max-w-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm md:gap-gutter-md">
              <PolaroidReveal stagger={0.04}>
                <a
                  href="mailto:arifmurdiansyah514@gmail.com"
                  data-component-id="button-contact-me"
                  data-component-type="button"
                  data-component-variant="secondary"
                  className="min-h-[48px] lg:min-h-[56px] w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-surface text-secondary font-label text-label-lg lg:text-[16px] shadow-lg md:shadow-xl hover:scale-105 transition-transform duration-sticker-hover ease-sticker-hover"
                >
                  <svg
                    className="w-5 h-5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span data-design-text-token="label-lg">Contact Me</span>
                </a>
              </PolaroidReveal>

              <PolaroidReveal stagger={0.08}>
                <a
                  href="https://github.com/devkecelup"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-component-id="button-github"
                  data-component-type="button"
                  data-component-variant="secondary"
                  className="min-h-[48px] lg:min-h-[56px] w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg lg:text-[16px] shadow-lg md:shadow-xl hover:scale-105 transition-transform duration-sticker-hover ease-sticker-hover"
                >
                  <svg
                    className="w-5 h-5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span data-design-text-token="label-lg">GitHub</span>
                </a>
              </PolaroidReveal>
            </div>
          </div>
        </ScrollSection>
      </main>

      <Footer />

      <PreviewModal
        activeKey={activePreview}
        images={images}
        onClose={closePreview}
      />
    </>
  );
}
