import { useEffect, useState } from 'react';

interface ImageFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
}

export default function ImageFrame({ src, alt, aspectClass = 'aspect-[16/10]', className = '' }: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-navy/10 via-white to-royal/15 ${aspectClass} ${className}`.trim()}
    >
      {failed ? (
        <div role="img" aria-label={alt} className="absolute inset-0" />
      ) : (
        <img
          src={src}
          alt={alt}
          width={1000}
          height={625}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/15 via-transparent to-white/10" />
    </div>
  );
}
