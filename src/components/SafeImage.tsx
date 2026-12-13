import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '');
  const resolvedSrc =
    src && src.startsWith('/') && !src.startsWith('//')
      ? `${basePrefix}${src}`
      : src;

  if (hasError || !resolvedSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EBD3B8] via-[#F7EBDD] to-[#D8AE70]/40 text-[#70432D] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Coffee className="w-8 h-8 mb-2 text-[#C99752]" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#452514] line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
