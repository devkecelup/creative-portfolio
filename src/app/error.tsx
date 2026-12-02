'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Portfolio page error:', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-locker-slate flex items-center justify-center px-gutter-md py-section">
      <div className="bg-light-surface p-gutter-lg shadow-2xl max-w-md w-full border-4 border-secondary flex flex-col gap-gutter-md text-center">
        <span className="inline-block self-center px-gutter-md py-gutter-xs bg-tape-grey text-secondary font-label text-label-sm rotate-2 rounded-sm shadow-sm">
          TERJADI KESALAHAN
        </span>
        <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary">
          Halaman gagal dimuat
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Terjadi kendala saat menampilkan portofolio. Silakan muat ulang halaman untuk mencoba kembali.
        </p>
        <button
          type="button"
          onClick={reset}
          className="min-h-[44px] px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-md hover:opacity-90 transition-opacity duration-pill-press"
        >
          Muat Ulang Halaman
        </button>
      </div>
    </main>
  );
}
