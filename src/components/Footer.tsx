import React from 'react';
import { BrandMark } from './BrandMark';
import { MaterialIcon } from './MaterialIcon';

const SITE_MAP_LINKS = [
  { href: '#hero', mobileLabel: 'Homepage', desktopLabel: 'Homepage', active: true },
  { href: '#about', mobileLabel: 'About Journey', desktopLabel: 'About My Journey', active: false },
  { href: '#highlights', mobileLabel: 'Highlights', desktopLabel: 'Skill Highlights', active: false },
  { href: '#projects', mobileLabel: 'Projects', desktopLabel: 'Creative Projects', active: false },
  { href: '#growth', mobileLabel: 'Growth', desktopLabel: 'Personal Growth', active: false },
  { href: '#skills', mobileLabel: 'My Skills', desktopLabel: 'My Skills', active: false },
  { href: '#certifications', mobileLabel: 'Certifications', desktopLabel: 'Certifications', active: false },
  { href: '#future', mobileLabel: 'Future', desktopLabel: 'Future Projects', active: false },
];

const CONNECT_LINKS = [
  {
    href: 'mailto:arifmurdiansyah514@gmail.com',
    mobileLabel: 'Email',
    desktopLabel: 'Email',
    external: false,
  },
  {
    href: 'tel:+6285176894439',
    mobileLabel: 'WhatsApp',
    desktopLabel: 'WhatsApp / Phone',
    external: false,
  },
  {
    href: 'https://www.kuroki.my.id',
    mobileLabel: 'kuroki.my.id',
    desktopLabel: 'www.kuroki.my.id',
    external: true,
  },
  {
    href: '#future',
    mobileLabel: 'GDG',
    desktopLabel: 'Google Developer Groups',
    external: false,
  },
  {
    href: '#about',
    mobileLabel: 'BNSP',
    desktopLabel: 'BNSP Certification',
    external: false,
  },
  {
    href: '#contact',
    mobileLabel: 'Contact',
    desktopLabel: 'Contact Me',
    external: false,
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-on-primary-container text-on-primary py-gutter-xl md:py-section border-t-4 border-secondary">
      {/* Subtle geometric background watermark (Desktop/Tablet) */}
      <svg
        className="hidden md:block absolute right-0 bottom-0 w-96 h-96 opacity-10 pointer-events-none"
        viewBox="0 0 400 400"
        aria-hidden="true"
      >
        <path
          d="M200 20 L370 360 L30 360 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M200 100 L310 360 L90 360 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <path
          d="M200 180 L250 360 L150 360 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        {/* Left Column: Brand + Bio + Socials + Back to Top */}
        <div className="md:col-span-5 flex flex-col gap-gutter-md md:gap-gutter-lg items-start">
          <a href="#hero" className="flex items-center gap-gutter-sm min-h-[44px]">
            <BrandMark className="w-8 h-8 md:w-9 md:h-9" />
            <span
              className="font-headline text-title-md tracking-wider uppercase text-on-primary"
              data-design-text-token="title-md"
            >
              ARIF MURDIANSYAH
            </span>
          </a>

          <p
            className="font-body text-body-md text-primary-container md:max-w-sm text-pretty"
            data-design-text-token="body-md"
          >
            Mahasiswa Sistem dan Teknologi Informasi UNJ yang berfokus pada pengembangan perangkat lunak, AI, cyber security, serta kreasi visual.
          </p>

          {/* Social Icons Row: GitHub, Email, LinkedIn (44x44px touch targets) */}
          <div className="flex items-center gap-gutter-xs">
            <a
              href="https://github.com/devkecelup"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Muhammad Arif Murdiansyah"
              className="w-11 h-11 -ml-2.5 inline-flex items-center justify-center text-on-primary hover:text-accent transition-colors duration-pill-press"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a
              href="mailto:arifujiansekolah@gmail.com"
              aria-label="Email Muhammad Arif Murdiansyah"
              className="w-11 h-11 inline-flex items-center justify-center text-on-primary hover:text-accent transition-colors duration-pill-press"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-arif-murdiansyah/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Muhammad Arif Murdiansyah"
              className="w-11 h-11 inline-flex items-center justify-center text-on-primary hover:text-accent transition-colors duration-pill-press"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
          </div>

          {/* Back to Top Outlined Button */}
          <a
            href="#hero"
            data-component-id="button-back-to-top"
            data-component-type="button"
            data-component-variant="tertiary"
            className="min-h-[44px] inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm border border-primary-container text-on-primary font-label text-label-sm tracking-wider uppercase hover:bg-primary hover:border-primary transition-colors duration-pill-press"
          >
            <MaterialIcon
              name="keyboard_double_arrow_up"
              className="text-label-lg"
            />
            <span data-design-text-token="label-sm">BACK TO TOP</span>
          </a>
        </div>

        {/* Right Columns: Site Map & Connect */}
        <div className="md:col-span-6 md:col-start-7 grid grid-cols-2 gap-gutter-lg md:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
            <h3
              className="font-title text-label-lg text-on-primary"
              data-design-text-token="label-lg"
            >
              Site Map
            </h3>
            <ul className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
              {SITE_MAP_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`min-h-[44px] md:min-h-0 inline-flex items-center font-body text-body-md transition-colors duration-pill-press ${
                      item.active
                        ? 'text-on-primary underline underline-offset-4 hover:text-accent'
                        : 'text-primary-container hover:text-on-primary'
                    }`}
                    data-design-text-token="body-md"
                  >
                    <span className="md:hidden">{item.mobileLabel}</span>
                    <span className="hidden md:inline">{item.desktopLabel}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm md:gap-gutter-md">
            <h3
              className="font-title text-label-lg text-on-primary"
              data-design-text-token="label-lg"
            >
              <span className="md:hidden">Connect</span>
              <span className="hidden md:inline">Connect &amp; Links</span>
            </h3>
            <ul className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
              {CONNECT_LINKS.map((item) => (
                <li key={item.desktopLabel}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="min-h-[44px] md:min-h-0 inline-flex items-center font-body text-body-md text-primary-container hover:text-on-primary transition-colors duration-pill-press"
                    data-design-text-token="body-md"
                  >
                    <span className="md:hidden">{item.mobileLabel}</span>
                    <span className="hidden md:inline">{item.desktopLabel}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
