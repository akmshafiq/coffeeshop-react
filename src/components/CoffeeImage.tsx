import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface CoffeeImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Resilient product image component.
 * Falls back to a clean coffeehouse emblem surface if an image asset fails to load.
 */
export function CoffeeImage({ src, alt, className = '' }: CoffeeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE6D8] to-[#DFD0BC] dark:from-[#2C2019] dark:to-[#1E1510] text-[#7A5C48] dark:text-[#C5AE9B] p-6 text-center ${className}`}
      >
        <Coffee className="w-10 h-10 mb-2 opacity-75" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
