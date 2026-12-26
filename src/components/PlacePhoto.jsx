import { useState } from 'react';
import { Compass } from 'lucide-react';

export default function PlacePhoto({ src, alt, accent = '#1F5A52', className = '' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center text-white/90 ${className}`}
        style={{
          background: `linear-gradient(135deg, ${accent} 0%, #17211E 100%)`,
        }}
      >
        <Compass className="h-7 w-7 opacity-65 mb-1" />
        <span className="text-[11px] font-medium tracking-wide uppercase opacity-80 px-2 text-center line-clamp-1">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
