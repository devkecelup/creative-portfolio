import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-locker-slate flex items-center justify-center px-gutter-md py-section">
      <div className="bg-light-surface p-gutter-lg shadow-2xl max-w-md w-full border-4 border-primary flex flex-col gap-gutter-md text-center">
        <span className="inline-block self-center px-gutter-md py-gutter-xs bg-tape-blue text-on-primary font-label text-label-sm -rotate-2 rounded-sm shadow-sm">
          404
        </span>
        <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-primary">
          Halaman tidak ditemukan
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Halaman yang kamu cari tidak tersedia di portofolio ini. Kembali ke beranda untuk melihat seluruh karya.
        </p>
        <Link
          href="/"
          className="min-h-[44px] inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-secondary text-on-secondary font-label text-label-lg shadow-md hover:opacity-90 transition-opacity duration-pill-press"
        >
          Kembali ke Portofolio
        </Link>
      </div>
    </main>
  );
}
