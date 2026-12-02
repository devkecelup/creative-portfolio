import { PortfolioPage } from '@/components/PortfolioPage';
import { resolvePortfolioImages } from '@/lib/resolvePortfolioImages';

export default function Home() {
  const images = resolvePortfolioImages();
  return <PortfolioPage images={images} />;
}
