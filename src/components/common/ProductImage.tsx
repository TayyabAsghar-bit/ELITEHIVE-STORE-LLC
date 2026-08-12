import React, { useState, useEffect, useMemo } from 'react';
import { Package } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  aspectRatio?: '4/5' | '1/1' | '4/3' | '16/9' | 'auto';
  className?: string;
  containerClassName?: string;
  objectFit?: 'cover' | 'contain';
  loading?: 'lazy' | 'eager';
  fallbackSrc?: string;
  hoverSrc?: string;
  isHovered?: boolean;
  onClick?: (e: React.MouseEvent<HTMLImageElement | HTMLDivElement>) => void;
  showSkeleton?: boolean;
  targetWidth?: number;
}

// Helper to optimize Unsplash URLs dynamically for bandwidth efficiency
export const optimizeImageUrl = (url: string, width = 600, quality = 80): string => {
  if (!url) return url;
  if (url.includes('images.unsplash.com')) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('auto', 'format');
      parsed.searchParams.set('fit', 'crop');
      parsed.searchParams.set('w', width.toString());
      parsed.searchParams.set('q', quality.toString());
      return parsed.toString();
    } catch {
      return url;
    }
  }
  return url;
};

// Helper to generate responsive srcSet for Unsplash images
const generateSrcSet = (url: string): string | undefined => {
  if (!url || !url.includes('images.unsplash.com')) return undefined;
  return [
    `${optimizeImageUrl(url, 400, 75)} 400w`,
    `${optimizeImageUrl(url, 800, 80)} 800w`,
    `${optimizeImageUrl(url, 1200, 85)} 1200w`,
  ].join(', ');
};

// Ultra high quality realistic product image fallback
const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80';

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  aspectRatio = '4/5',
  className = '',
  containerClassName = '',
  objectFit = 'cover',
  loading = 'lazy',
  fallbackSrc = DEFAULT_FALLBACK_IMAGE,
  hoverSrc,
  isHovered = false,
  onClick,
  showSkeleton = true,
  targetWidth = 600,
}) => {
  const [imageSrc, setImageSrc] = useState<string>(src || fallbackSrc);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isHoverImageError, setIsHoverImageError] = useState<boolean>(false);

  // Sync src prop changes
  useEffect(() => {
    setImageSrc(src || fallbackSrc);
    setIsLoading(true);
    setHasError(false);
    setIsHoverImageError(false);
  }, [src, fallbackSrc]);

  // Determine current active source based on hover state
  const rawActiveSrc = isHovered && hoverSrc && !isHoverImageError ? hoverSrc : imageSrc;
  const activeSrc = useMemo(() => optimizeImageUrl(rawActiveSrc, targetWidth), [rawActiveSrc, targetWidth]);
  const activeSrcSet = useMemo(() => generateSrcSet(rawActiveSrc), [rawActiveSrc]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    if (isHovered && hoverSrc && rawActiveSrc === hoverSrc) {
      setIsHoverImageError(true);
    } else if (!hasError) {
      setHasError(true);
      setImageSrc(fallbackSrc);
    }
  };

  // Map ratio to tailwind aspect class
  const aspectClassMap: Record<string, string> = {
    '4/5': 'aspect-4/5',
    '1/1': 'aspect-square',
    '4/3': 'aspect-4/3',
    '16/9': 'aspect-video',
    'auto': '',
  };

  const aspectClass = aspectClassMap[aspectRatio] || 'aspect-4/5';

  return (
    <div
      className={`relative overflow-hidden bg-slate-100 ${aspectClass} ${containerClassName}`}
      onClick={onClick}
    >
      {/* SKELETON LOADING STATE */}
      {showSkeleton && isLoading && (
        <div className="absolute inset-0 z-10 bg-slate-200/80 animate-pulse flex flex-col items-center justify-center p-4">
          <div className="w-10 h-10 rounded-full bg-slate-300/80 flex items-center justify-center mb-2">
            <Package className="w-5 h-5 text-slate-400" />
          </div>
          <div className="w-2/3 h-2 bg-slate-300/80 rounded-full mb-1"></div>
          <div className="w-1/3 h-2 bg-slate-300/80 rounded-full"></div>
        </div>
      )}

      {/* RENDERED IMAGE */}
      <img
        src={activeSrc}
        srcSet={activeSrcSet}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        alt={alt || 'Product Image'}
        loading={loading}
        referrerPolicy="no-referrer"
        decoding="async"
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-full ${
          objectFit === 'cover' ? 'object-cover' : 'object-contain'
        } object-center transition-all duration-300 ${
          isLoading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        } ${className}`}
      />
    </div>
  );
};
