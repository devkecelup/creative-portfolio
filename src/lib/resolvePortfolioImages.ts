import fs from 'node:fs';
import path from 'node:path';
import {
  PORTFOLIO_IMAGE_SPECS,
  type PortfolioImageSlot,
  type ResolvedPortfolioImages,
} from './portfolioImages';

const SUPPORTED_EXTENSIONS = new Set([
  '.webp',
  '.png',
  '.jpg',
  '.jpeg',
  '.avif',
  '.gif',
  '.svg',
]);

/**
 * Server-only helper that scans each numbered slot folder under public/images/
 * and automatically picks the first supported image file with ANY filename.
 */
export function resolvePortfolioImages(): ResolvedPortfolioImages {
  const imagesRoot = path.join(process.cwd(), 'public', 'images');
  const resolved: ResolvedPortfolioImages = {};

  (Object.keys(PORTFOLIO_IMAGE_SPECS) as PortfolioImageSlot[]).forEach(
    (slot) => {
      const { folder } = PORTFOLIO_IMAGE_SPECS[slot];
      const folderPath = path.join(imagesRoot, folder);

      if (!fs.existsSync(folderPath)) return;

      const entries = fs
        .readdirSync(folderPath, { withFileTypes: true })
        .filter((entry) => {
          if (!entry.isFile()) return false;
          const ext = path.extname(entry.name).toLowerCase();
          return SUPPORTED_EXTENSIONS.has(ext);
        })
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b));

      if (entries.length > 0) {
        resolved[slot] = `/images/${folder}/${encodeURIComponent(entries[0])}`;
      }
    }
  );

  return resolved;
}
