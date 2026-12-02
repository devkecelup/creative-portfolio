'use client';

import React, { useState } from 'react';
import {
  PORTFOLIO_IMAGE_SPECS,
  type PortfolioImageSlot,
} from '@/lib/portfolioImages';

interface PortfolioImageProps {
  slot: PortfolioImageSlot;
  src?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
  className?: string;
  fallback: React.ReactNode;
}

/**
 * Renders the user's real image from its dedicated public/images/ slot folder
 * and automatically scales/fits it to follow the Polaroid or card frame.
 */
export function PortfolioImage({
  slot,
  src,
  priority = false,
  fit = 'cover',
  className = '',
  fallback,
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);
  const spec = PORTFOLIO_IMAGE_SPECS[slot];

  if (!src || failed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={spec.alt}
      width={spec.width}
      height={spec.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={`block w-full h-full object-center ${
        fit === 'contain'
          ? 'object-contain bg-light-surface-container'
          : 'object-cover'
      } ${className}`.trim()}
    />
  );
}
