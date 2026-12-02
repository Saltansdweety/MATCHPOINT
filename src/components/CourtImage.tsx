import { useState } from 'react';
import { Trophy } from 'lucide-react';

interface CourtImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function CourtImage({ src, alt, className = '', fallbackLabel }: CourtImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container to-light-surface-container-highest text-light-primary border border-light-outline-variant ${className}`}
      >
        <Trophy className="w-7 h-7 opacity-80" aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-headline text-sm uppercase tracking-wider text-light-on-surface-variant px-2 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
