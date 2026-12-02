import { BrandMark } from '@/components/BrandMark';

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-locker-slate flex items-center justify-center px-gutter-md py-section"
    >
      <div className="bg-light-surface p-gutter-md pb-gutter-xl shadow-2xl max-w-xs w-full text-center -rotate-2">
        <div className="w-full aspect-square bg-light-surface-container border-2 border-dashed border-light-outline flex flex-col items-center justify-center gap-gutter-sm p-gutter-md">
          <BrandMark className="w-11 h-11" />
          <p className="font-label text-label-lg text-primary">
            Memuat portofolio...
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Menyiapkan halaman Muhammad Arif Murdiansyah.
          </p>
        </div>
      </div>
    </div>
  );
}
