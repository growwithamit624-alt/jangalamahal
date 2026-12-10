import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Jangalmahal Digital Academy',
  loading = 'lazy',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#17191D] text-white/80 p-8 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center mb-3">
          <Monitor className="w-6 h-6 text-[#F59E0B]" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-white">{fallbackTitle}</p>
        <p className="text-xs text-white/55 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
