import React, { useState } from 'react';
import { Film } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14120E] via-[#110F0B] to-[#0A0A0A] border border-white/10 text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Film className="w-8 h-8 text-[#D4AF37]/70 mb-3" />
        <span className="font-serif text-sm text-white/80">
          {fallbackTitle || alt}
        </span>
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
      loading="lazy"
    />
  );
};
